import 'server-only';
import { eq, inArray } from 'drizzle-orm';
import { contactMessage } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { customerContactEmail } from '@/server/messages';
import { followUpId } from './follow-up-id';
import { notifyOwner } from './notify';

/** A validated message from the contact form, as the Server Function hands it over. */
export type NewContactMessage = {
  name: string;
  email: string;
  message: string;
  /** Made in the browser, or by the server when JavaScript is off. */
  submissionId: string;
};

/**
 * - `sent`: the message is stored and Andreas has the e-mail (now or earlier).
 * - `failed` / `busy` / `not-found`: the e-mail to Andreas is not sent (yet); the row
 *   is kept, and `npm run unsent` lists it.
 */
export type CreateContactMessageOutcome =
  | { status: 'sent'; id: string; sentAt: Date }
  | { status: 'failed' | 'busy' | 'not-found'; id: string };

/**
 * Save-then-send (AD-4), the same path as a booking: stores the message as `pending`,
 * asks `notifyOwner` to send it to Andreas, and on the first successful send e-mails
 * the customer a short receipt. A repeated `submissionId` stores no new row but retries
 * the send for the stored one (updated with the new values while it is
 * `pending`/`failed`), so the customer gets at most one receipt.
 *
 * If the stored row is already sent but the text is now different, the new text is
 * stored and sent as a message of its own (see `followUpId`).
 */
export async function createContactMessage(
  deps: Deps,
  input: NewContactMessage,
  now: () => Date = () => new Date(),
): Promise<CreateContactMessageOutcome> {
  const fields = { name: input.name, email: input.email, message: input.message };

  const [upserted] = await deps.db
    .insert(contactMessage)
    .values({ submissionId: input.submissionId, ...fields, emailStatus: 'pending' })
    .onConflictDoUpdate({
      target: contactMessage.submissionId,
      set: fields,
      setWhere: inArray(contactMessage.emailStatus, ['pending', 'failed']),
    })
    .returning();

  const row =
    upserted ??
    (
      await deps.db
        .select()
        .from(contactMessage)
        .where(eq(contactMessage.submissionId, input.submissionId))
    )[0];
  if (!row) throw new Error('Message not found after insert');

  const outcome = await notifyOwner(deps, 'contact', row.id);
  if (outcome === 'already-sent') {
    const unchanged =
      row.name === input.name && row.email === input.email && row.message === input.message;
    if (unchanged) return { status: 'sent', id: row.id, sentAt: now() };
    const submissionId = followUpId(input.submissionId, [input.name, input.email, input.message]);
    return createContactMessage(deps, { ...input, submissionId }, now);
  }
  if (outcome !== 'sent') return { status: outcome, id: row.id };

  const sentAt = now();
  try {
    await deps.email.send({ to: row.email, replyTo: deps.ownerEmail, ...customerContactEmail() });
  } catch {
    // Short code and id only, no personal data (AD-10). Andreas still has the message.
    console.error('CUSTOMER_EMAIL_FAILED', row.id);
  }
  return { status: 'sent', id: row.id, sentAt };
}
