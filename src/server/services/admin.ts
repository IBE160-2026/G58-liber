import 'server-only';
import { desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { getDeps, type Deps } from '@/server/deps';
import { isUnsent } from './unsent';

// Readers for the admin page. Each public reader calls requireAdmin() first (AD-9).
// The lists have every field Andreas needs, so they hold personal data (AD-10): never log them.

export type AdminBooking = {
  id: string;
  createdAt: Date;
  serviceSlug: string;
  priceNok: number;
  address: string;
  /** YYYY-MM-DD. */
  desiredDate: string;
  name: string;
  email: string;
  phone: string;
  emailStatus: EmailStatus;
  /** The e-mail to Andreas has not been sent (the rule of `npm run unsent`). */
  unsent: boolean;
};

export type AdminMessage = {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
  message: string;
  emailStatus: EmailStatus;
  unsent: boolean;
};

/** Bookings, newest first. */
export async function listBookings(
  deps: Pick<Deps, 'db'>,
  now: Date = new Date(),
): Promise<AdminBooking[]> {
  const rows = await deps.db
    .select()
    .from(booking)
    .orderBy(desc(booking.createdAt), desc(booking.id));
  return rows.map((row) => ({
    id: row.id,
    createdAt: row.createdAt,
    serviceSlug: row.serviceSlug,
    priceNok: row.priceNok,
    address: row.address,
    desiredDate: row.desiredDate,
    name: row.name,
    email: row.email,
    phone: row.phone,
    emailStatus: row.emailStatus,
    unsent: isUnsent(row, now),
  }));
}

/** Contact messages, newest first. */
export async function listMessages(
  deps: Pick<Deps, 'db'>,
  now: Date = new Date(),
): Promise<AdminMessage[]> {
  const rows = await deps.db
    .select()
    .from(contactMessage)
    .orderBy(desc(contactMessage.createdAt), desc(contactMessage.id));
  return rows.map((row) => ({
    id: row.id,
    createdAt: row.createdAt,
    name: row.name,
    email: row.email,
    message: row.message,
    emailStatus: row.emailStatus,
    unsent: isUnsent(row, now),
  }));
}

/** All bookings, newest first. Only for a signed-in admin. */
export async function getBookings(): Promise<AdminBooking[]> {
  await requireAdmin();
  return listBookings(getDeps());
}

/** All contact messages, newest first. Only for a signed-in admin. */
export async function getMessages(): Promise<AdminMessage[]> {
  await requireAdmin();
  return listMessages(getDeps());
}
