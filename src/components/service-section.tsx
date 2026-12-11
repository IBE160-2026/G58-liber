import Link from 'next/link';
import { content, type Service } from '@/content';
import { formatPriceNok } from '@/content/format';
import { orderServiceRoute, serviceRoute } from './paths';
import { Photo } from './photo';
import styles from './service-section.module.css';

/**
 * One service (UX-DR24): main picture, name, lead text, checked list and price box with
 * «Bestill <tjeneste>». From 900 px picture and text stand side by side, and on
 * «Tjenester» the picture changes side for every other section.
 *
 * On the service's own page (`ownPage`) the page header already has the name and lead
 * text, so they are left out here, and so is «Les mer».
 */
export function ServiceSection({
  service,
  ownPage = false,
  eager = false,
}: {
  service: Service;
  ownPage?: boolean;
  eager?: boolean;
}) {
  const { servicesPage, servicePage, facts, booking } = content;
  const [image] = service.images;
  const headingId = `h-${service.slug}`;

  return (
    <section
      id={service.slug}
      aria-label={ownPage ? service.name : undefined}
      aria-labelledby={ownPage ? undefined : headingId}
      className={image ? `${styles.service} ${styles.withImage}` : styles.service}
    >
      {image && (
        <div className={styles.media}>
          {/* A 16:9 picture cropped to 4:3 is drawn 4/3 as wide as its frame. */}
          <Photo
            image={image}
            sizes="(min-width: 1220px) 740px, (min-width: 900px) 67vw, 133vw"
            eager={eager}
          />
        </div>
      )}
      <div className={styles.body}>
        {!ownPage && (
          <>
            <h2 id={headingId} className={styles.name}>
              {service.name}
            </h2>
            <p className={`lead ${styles.lead}`}>{service.lead}</p>
          </>
        )}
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
          <Link href={orderServiceRoute(service.slug)} className="button-ghost">
            {servicesPage.orderLink} {service.name.toLowerCase()}
          </Link>
        </div>
        {!ownPage && (
          <Link href={serviceRoute(service.slug)} className={`text-link ${styles.readMore}`}>
            {servicePage.readMore}
            {/* Four «Les mer» on one page: screen readers also hear which service. */}
            <span className={styles.visuallyHidden}>
              {' '}
              {servicePage.readMoreAbout} {service.name.toLowerCase()}
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
