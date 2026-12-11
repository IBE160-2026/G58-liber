import 'server-only';
import { eq, inArray } from 'drizzle-orm';
import { getService, type ServiceSlug } from '@/content';
import { booking } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { customerBookingEmail } from '@/server/messages';
import { followUpId } from './follow-up-id';
import { notifyOwner } from './notify';

/** A validated booking, as the Server Function hands it over. No price: that comes from content. */
export type NewBooking = {
  service: ServiceSlug;
  address: string;
  desiredDate: string;
  name: string;
  email: string;
  phone: string;
  /** Made in the browser, or by the server when JavaScript is off. */
  submissionId: string;
};

/**
 * - `sent`: the booking is stored and Andreas has the e-mail (now or earlier).
 * - `failed` / `busy` / `not-found`: the e-mail to Andreas is not sent (yet); the row
 *   is kept, and `npm run unsent` lists it.
 */
export type CreateBookingOutcome =
  | { status: 'sent'; id: string; sentAt: Date }
  | { status: 'failed' | 'busy' | 'not-found'; id: string };

/**
 * Save-then-send (AD-4): stores the booking as `pending` with the price looked up from
 * content.json, asks `notifyOwner` to send it to Andreas, and on the first successful
 * send e-mails the customer a confirmation. A repeated `submissionId` stores no new
 * row but retries the send for the stored one (updated with the new values while it
 * is `pending`/`failed`), so the customer gets at most one confirmation.
 *
 * If the stored row is already sent but the booking is now different, the new version
 * is stored and sent as a booking of its own (see `followUpId`).
 */
export async function createBooking(
  deps: Deps,
  input: NewBooking,
  now: () => Date = () => new Date(),
): Promise<CreateBookingOutcome> {
  const service = getService(input.service);

  const fields = {
    serviceSlug: service.slug,
    priceNok: service.priceNok,
    address: input.address,
    desiredDate: input.desiredDate,
    name: input.name,
    email: input.email,
    phone: input.phone,
  };

  // A retry after a failed send may carry corrections: update the stored row, but only
  // while it is not being sent or already sent (then it is left as it is).
  const [upserted] = await deps.db
    .insert(booking)
    .values({ submissionId: input.submissionId, ...fields, emailStatus: 'pending' })
    .onConflictDoUpdate({
      target: booking.submissionId,
      set: fields,
      setWhere: inArray(booking.emailStatus, ['pending', 'failed']),
    })
    .returning();

  const row =
    upserted ??
    (await deps.db.select().from(booking).where(eq(booking.submissionId, input.submissionId)))[0];
  if (!row) throw new Error('Booking not found after insert');

  const outcome = await notifyOwner(deps, 'booking', row.id);
  if (outcome === 'already-sent') {
    // What the customer typed. The price is not compared: it comes from content.json.
    const unchanged =
      row.serviceSlug === input.service &&
      row.address === input.address &&
      row.desiredDate === input.desiredDate &&
      row.name === input.name &&
      row.email === input.email &&
      row.phone === input.phone;
    if (unchanged) return { status: 'sent', id: row.id, sentAt: now() };
    const submissionId = followUpId(input.submissionId, [
      input.service,
      input.address,
      input.desiredDate,
      input.name,
      input.email,
      input.phone,
    ]);
    return createBooking(deps, { ...input, submissionId }, now);
  }
  if (outcome !== 'sent') return { status: outcome, id: row.id };

  const sentAt = now();
  try {
    // The stored row: after a retry it holds the corrected values.
    await deps.email.send({
      to: row.email,
      replyTo: deps.ownerEmail,
      ...customerBookingEmail({
        serviceName: getService(row.serviceSlug as ServiceSlug).name,
        priceNok: row.priceNok,
        address: row.address,
        desiredDate: row.desiredDate,
      }),
    });
  } catch {
    // Short code and id only, no personal data (AD-10). The booking is still confirmed.
    console.error('CUSTOMER_EMAIL_FAILED', row.id);
  }
  return { status: 'sent', id: row.id, sentAt };
}
