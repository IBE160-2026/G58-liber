import 'server-only';
import { and, eq, inArray, isNull } from 'drizzle-orm';
import { getService, type ServiceSlug } from '@/content';
import { booking } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { bookingConfirmedEmail, todayInOslo } from '@/server/messages';

export type ConfirmOutcome =
  'confirmed' | 'already-confirmed' | 'not-found' | 'invalid-date' | 'send-failed';

/**
 * Andreas confirms a booking to the customer with an agreed date (Story 5.6). The row is
 * claimed first (`confirmedAt` is set only where it is still empty), so two presses at the
 * same time send one e-mail. If the e-mail cannot be sent, the claim is released, so the
 * booking is not marked «Bekreftet» without the customer having been told. Logs only a
 * short code and the id (AD-10).
 */
export async function confirmBooking(
  deps: Deps,
  id: string,
  date: string,
  now: Date = new Date(),
): Promise<ConfirmOutcome> {
  if (date < todayInOslo(now)) return 'invalid-date';

  const [claimed] = await deps.db
    .update(booking)
    .set({ confirmedAt: now, confirmedDate: date })
    .where(and(eq(booking.id, id), isNull(booking.confirmedAt)))
    .returning();
  if (!claimed) {
    const [existing] = await deps.db
      .select({ id: booking.id })
      .from(booking)
      .where(eq(booking.id, id));
    return existing ? 'already-confirmed' : 'not-found';
  }

  try {
    await deps.email.send({
      to: claimed.email,
      replyTo: deps.ownerEmail,
      ...bookingConfirmedEmail({
        serviceName: getService(claimed.serviceSlug as ServiceSlug).name,
        priceNok: claimed.priceNok,
        address: claimed.address,
        date,
      }),
    });
  } catch {
    console.error('BOOKING_CONFIRM_FAILED', id);
    await deps.db
      .update(booking)
      .set({ confirmedAt: null, confirmedDate: null })
      .where(eq(booking.id, id));
    return 'send-failed';
  }

  // The e-mail is sent, so this stays outside the `try`: a booking that is confirmed is
  // «Avtalt», unless Andreas has already moved it on (or declined it).
  await deps.db
    .update(booking)
    .set({ caseStatus: 'agreed' })
    .where(and(eq(booking.id, id), inArray(booking.caseStatus, ['new', 'contacted'])));
  return 'confirmed';
}
