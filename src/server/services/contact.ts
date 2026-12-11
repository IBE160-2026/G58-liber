import 'server-only';
import { createHash } from 'node:crypto';
import { eq, inArray } from 'drizzle-orm';
import { contactMessage } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { customerContactEmail } from '@/server/messages';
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
 * The id of a message that was changed after its first version was already sent. Made
 * from the old id and the new text, so retrying the same change gives the same row.
 */
function followUpId(input: NewContactMessage): string {
  const hex = createHash('sha256')
    .update(JSON.stringify([input.submissionId, input.name, input.email, input.message]))
    .digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/**
 * Save-then-send (AD-4), the same path as a booking: stores the message as `pending`,
 * asks `notifyOwner` to send it to Andreas, and on the first successful send e-mails
 * the customer a short receipt. A repeated `submissionId` stores no new row but retries
 * the send for the stored one (updated with the new values while it is
 * `pending`/`failed`), so the customer gets at most one receipt.
 *
 * If the stored row is already sent but the text is now different (the answer never
 * reached the browser, and the customer added something before trying again), the new
 * text is stored and sent as a message of its own, so it is not lost.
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
    return createContactMessage(deps, { ...input, submissionId: followUpId(input) }, now);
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
