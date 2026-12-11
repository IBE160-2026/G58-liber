import type { Metadata } from 'next';
import { BookingForm } from '@/components/booking-form';
import { ROUTES } from '@/components/routes';
import { content, resolveServiceSlug } from '@/content';
import { getPublicContact } from '@/server/config';
import { todayInOslo } from '@/server/messages';
import { toBookingServices } from './booking-services';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: content.booking.title,
  description: content.booking.description,
};

/**
 * The booking page (Story 1.3). Rendered per request because it reads `?service=`;
 * a missing or unknown value preselects Boligfoto (AD-15). The form sends with the
 * `submitBooking` Server Function (Story 1.4); errors are shown at the fields or, with
 * contact links, in the alert region (Story 1.5).
 */
export default async function BookingPage({ searchParams }: PageProps<'/bestill'>) {
  const { service } = await searchParams;
  const { booking } = content;

  return (
    <>
      <div className={styles.head}>
        <div className="wrap">
          <p className="eyebrow">{booking.eyebrow}</p>
          <h1 className={styles.title}>{booking.title}</h1>
          <p className={`lead ${styles.intro}`}>{booking.intro}</p>
        </div>
      </div>
      <div className={`wrap ${styles.body}`}>
        <BookingForm
          services={toBookingServices(content.services)}
          initialService={resolveServiceSlug(service)}
          texts={booking}
          minDate={todayInOslo()}
          privacyHref={ROUTES.privacy}
          newBookingHref={ROUTES.order}
          // A new id per request, so posts without JavaScript (double submit, reload)
          // are recognised as the same booking (AD-4).
          submissionId={crypto.randomUUID()}
          // Phone and e-mail links after a send error (Story 1.5, AD-7).
          contact={getPublicContact()}
        />
      </div>
    </>
  );
}
