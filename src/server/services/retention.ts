import 'server-only';
import { and, inArray, isNull, lt, or } from 'drizzle-orm';
import type { Db } from '@/server/db/client';
import { booking, contactMessage } from '@/server/db/schema';

/**
 * The privacy page promises deletion at the latest 12 months after the job or enquiry is
 * closed. Rows are removed after 11, so running `delete-old:confirm` once a month keeps
 * the promise. The closing time is not stored, so the count starts when the row came in,
 * or on the confirmed date of the job if that is later. Neither is after the closing.
 */
export const KEEP_MONTHS = 11;

/** Deliberately without name, e-mail, phone, address or message (AD-10). */
export type ExpiredRow = { type: 'booking' | 'contact'; id: string; createdAt: Date };

function conditions(now: Date) {
  const cutoff = new Date(now);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - KEEP_MONTHS);
  const cutoffDay = cutoff.toISOString().slice(0, 10);

  return {
    booking: and(
      lt(booking.createdAt, cutoff),
      or(isNull(booking.confirmedDate), lt(booking.confirmedDate, cutoffDay)),
    ),
    contact: lt(contactMessage.createdAt, cutoff),
  };
}

function toRows(
  bookings: Omit<ExpiredRow, 'type'>[],
  messages: Omit<ExpiredRow, 'type'>[],
): ExpiredRow[] {
  return [
    ...bookings.map((row) => ({ type: 'booking' as const, ...row })),
    ...messages.map((row) => ({ type: 'contact' as const, ...row })),
  ].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

/** What `deleteExpired` would remove now, oldest first. Changes nothing. */
export async function listExpired(db: Db, now: Date): Promise<ExpiredRow[]> {
  const where = conditions(now);
  const [bookings, messages] = await Promise.all([
    db.select({ id: booking.id, createdAt: booking.createdAt }).from(booking).where(where.booking),
    db
      .select({ id: contactMessage.id, createdAt: contactMessage.createdAt })
      .from(contactMessage)
      .where(where.contact),
  ]);
  return toRows(bookings, messages);
}

/** Deletes the expired bookings and messages for good, and returns what was deleted. */
export async function deleteExpired(db: Db, now: Date): Promise<ExpiredRow[]> {
  const rows = await listExpired(db, now);
  const ids = (type: ExpiredRow['type']) =>
    rows.filter((row) => row.type === type).map((row) => row.id);

  await db.delete(booking).where(inArray(booking.id, ids('booking')));
  await db.delete(contactMessage).where(inArray(contactMessage.id, ids('contact')));
  return rows;
}
