import 'server-only';
import { count } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth';
import { booking } from '@/server/db/schema';
import { getDeps, type Deps } from '@/server/deps';

// Readers for the admin page. Each public reader calls requireAdmin() first (AD-9).

export async function countBookings(deps: Pick<Deps, 'db'>): Promise<number> {
  const [row] = await deps.db.select({ value: count() }).from(booking);
  return row?.value ?? 0;
}

/** Number of stored bookings. Only for a signed-in admin. */
export async function getBookingCount(): Promise<number> {
  await requireAdmin();
  return countBookings(getDeps());
}
