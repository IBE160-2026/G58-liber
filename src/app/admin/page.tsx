import type { Metadata } from 'next';
import { requireAdmin } from '@/server/auth';
import { getBookingCount } from '@/server/services/admin';
import { adminTexts } from '@/server/messages';

export const metadata: Metadata = {
  title: adminTexts.title,
  robots: { index: false, follow: false },
};

// Placeholder admin page (Epic 5 builds the real one). Proves that the database is
// read per request and that only a signed-in admin gets in.
export default async function AdminPage() {
  await requireAdmin();
  const bookingCount = await getBookingCount();

  return (
    <main>
      <h1>{adminTexts.title}</h1>
      <p>
        {adminTexts.bookingCount}: <span data-testid="booking-count">{bookingCount}</span>
      </p>
    </main>
  );
}
