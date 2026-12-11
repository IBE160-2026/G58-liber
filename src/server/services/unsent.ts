import 'server-only';
import { and, asc, eq, inArray, isNotNull, isNull, lt, or } from 'drizzle-orm';
import type { Db } from '@/server/db/client';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { STALE_SENDING_MS } from './notify';

/**
 * A booking or message whose e-mail to Andreas has not been sent (Story 1.5, FR-36).
 * Deliberately without name, e-mail, phone, address or message (AD-10).
 */
export type UnsentRow = {
  type: 'booking' | 'contact';
  id: string;
  createdAt: Date;
  /** The booking's service; `null` for messages. */
  serviceSlug: string | null;
  emailStatus: EmailStatus;
};

/**
 * The same rule as `listUnsent` below, for one row: `pending` or `failed`, or `sending`
 * for more than 10 minutes (by `sendingSince`, or `createdAt` if it is missing). The admin
 * page uses it to mark a row «Ikke sendt»; a test keeps the two in step.
 */
export function isUnsent(
  row: { emailStatus: EmailStatus; sendingSince: Date | null; createdAt: Date },
  now: Date,
): boolean {
  if (row.emailStatus === 'pending' || row.emailStatus === 'failed') return true;
  if (row.emailStatus !== 'sending') return false;
  const staleBefore = now.getTime() - STALE_SENDING_MS;
  return (row.sendingSince ?? row.createdAt).getTime() < staleBefore;
}

/**
 * Bookings and messages with `pending` or `failed`, or `sending` that is older than
 * 10 minutes (by `sending_since`, or `created_at` if it is missing), oldest first.
 * Used by `npm run unsent`.
 */
export async function listUnsent(db: Db, now: Date): Promise<UnsentRow[]> {
  const staleBefore = new Date(now.getTime() - STALE_SENDING_MS);

  function waiting(table: typeof booking | typeof contactMessage) {
    return or(
      inArray(table.emailStatus, ['pending', 'failed']),
      and(
        eq(table.emailStatus, 'sending'),
        or(
          and(isNotNull(table.sendingSince), lt(table.sendingSince, staleBefore)),
          and(isNull(table.sendingSince), lt(table.createdAt, staleBefore)),
        ),
      ),
    );
  }

  const [bookings, messages] = await Promise.all([
    db
      .select({
        id: booking.id,
        createdAt: booking.createdAt,
        serviceSlug: booking.serviceSlug,
        emailStatus: booking.emailStatus,
      })
      .from(booking)
      .where(waiting(booking))
      .orderBy(asc(booking.createdAt)),
    db
      .select({
        id: contactMessage.id,
        createdAt: contactMessage.createdAt,
        emailStatus: contactMessage.emailStatus,
      })
      .from(contactMessage)
      .where(waiting(contactMessage))
      .orderBy(asc(contactMessage.createdAt)),
  ]);

  return [
    ...bookings.map((row) => ({ type: 'booking' as const, ...row })),
    ...messages.map((row) => ({ type: 'contact' as const, serviceSlug: null, ...row })),
  ].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}
