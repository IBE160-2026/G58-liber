import Link from 'next/link';
import { content, type Service } from '@/content';
import { formatPriceNok } from '@/content/format';
import { Photo } from './photo';
import { ROUTES } from './routes';
import styles from './service-section.module.css';

/**
 * One service (UX-DR24): main picture, name, lead text, checked list and price box with
 * «Bestill <tjeneste>». From 900 px picture and text stand side by side, and the picture
 * changes side for every other section.
 */
export function ServiceSection({ service, eager }: { service: Service; eager?: boolean }) {
  const { servicesPage, facts, booking } = content;
  const [image] = service.images;
  const headingId = `h-${service.slug}`;

  return (
    <section
      id={service.slug}
      aria-labelledby={headingId}
      className={image ? `${styles.service} ${styles.withImage}` : styles.service}
    >
      {image && (
        <div className={styles.media}>
          <Photo image={image} sizes="(min-width: 900px) 50vw, 100vw" eager={eager} />
        </div>
      )}
      <div className={styles.body}>
        <h2 id={headingId} className={styles.name}>
          {service.name}
        </h2>
        <p className={`lead ${styles.lead}`}>{service.lead}</p>
        <ul className={styles.checks}>
          <li>{service.amount}</li>
          <li>{facts.priceText}</li>
        </ul>
        <div className={styles.priceBox}>
          <p>
            <strong className={styles.price}>
              {formatPriceNok(service.priceNok)}
              {' '}
              {booking.currency}
            </strong>
            <span className={styles.priceNote}>{servicesPage.priceNote}</span>
          </p>
          <Link href={`${ROUTES.order}?service=${service.slug}`} className="button-ghost">
            {servicesPage.orderLink} {service.name.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  );
}
