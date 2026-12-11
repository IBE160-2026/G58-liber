import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { content } from '@/content';
import { ROUTES, serviceRoute } from './paths';
import { SectionHead } from './section-head';
import styles from './service-rows.module.css';

const HEADING_ID = 'forside-tjenester';

/**
 * The four services on the front page (Story 6.2). Each row is one link to the page of
 * the service, with picture, name, a few words and an arrow, but no price (FR-2).
 */
export function ServiceRows() {
  const { home, services } = content;

  return (
    <section className={styles.section} aria-labelledby={HEADING_ID}>
      <div className="wrap">
        <SectionHead
          id={HEADING_ID}
          number="01"
          eyebrow={home.services.eyebrow}
          heading={home.services.heading}
          text={home.services.about}
        />
        <ul className={styles.list}>
          {services.map((service) => {
            const image = service.images.at(0);
            return (
              <li key={service.slug}>
                <Link
                  className={image ? styles.row : `${styles.row} ${styles.noImage}`}
                  href={serviceRoute(service.slug)}
                >
                  {image && (
                    // Decoration here: the name beside it says what the row is.
                    <Image
                      className={styles.thumb}
                      src={image.src}
                      alt=""
                      width={160}
                      height={90}
                    />
                  )}
                  <div>
                    <h3 className={styles.name}>
                      {/* On narrow screens a name breaks after «/», not inside a word. */}
                      {service.name.split('/').map((part, index) => (
                        <Fragment key={part}>
                          {index > 0 && (
                            <>
                              /<wbr />
                            </>
                          )}
                          {part}
                        </Fragment>
                      ))}
                    </h3>
                    <p className={styles.summary}>{service.summary}</p>
                  </div>
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className={styles.more}>
          <Link className="text-link" href={ROUTES.services}>
            {home.services.pricesLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
