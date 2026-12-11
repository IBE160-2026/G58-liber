import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { ROUTES } from '@/components/routes';
import { content } from '@/content';
import { formatPriceNok } from '@/content/format';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: content.servicesPage.title,
  description: content.servicesPage.description,
};

/**
 * The services page, so far a price list: each service with its price from content.json
 * and a link to the booking with the service chosen. Story 3.2 adds what is included.
 */
export default function ServicesPage() {
  const { servicesPage, services, booking } = content;

  return (
    <>
      <PageHeader
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        lead={servicesPage.lead}
      />
      <ul className={`wrap ${styles.list}`}>
        {services.map((service) => (
          <li key={service.slug} className={styles.row}>
            <h2 className={styles.name}>{service.name}</h2>
            <p className={styles.price}>
              {formatPriceNok(service.priceNok)}
              {' '}
              {booking.currency}
            </p>
            <Link
              href={`${ROUTES.order}?service=${service.slug}`}
              className={`text-link ${styles.order}`}
            >
              {servicesPage.orderLink} {service.name.toLowerCase()}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
