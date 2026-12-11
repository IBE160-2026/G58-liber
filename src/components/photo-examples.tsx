import Link from 'next/link';
import { getService, type Examples } from '@/content';
import { ROUTES } from './paths';
import { Photo } from './photo';
import { SectionHead } from './section-head';
import styles from './photo-examples.module.css';

/**
 * Four pictures on the front page, each with the service it is from (Story 6.2), laid out
 * as a mosaic (Story 6.3): one wide and two small on a phone, one big and three small
 * from 900 px. Also used on «Om oss» (Story 4.5), with other pictures.
 */
export function PhotoExamples({
  examples,
  id,
  number,
}: {
  examples: Examples;
  /** The id of the heading, for the section's `aria-labelledby`. */
  id: string;
  /** The number in front of the eyebrow, e.g. «02». */
  number: string;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className="wrap">
        <SectionHead
          id={id}
          number={number}
          eyebrow={examples.eyebrow}
          heading={examples.heading}
          text={examples.text}
        />
        <ul className={styles.list}>
          {examples.items.map((item, index) => (
            <li key={item.image.src} className={styles.item}>
              <figure className={styles.figure}>
                <Photo
                  className={styles.photo}
                  image={item.image}
                  // The pictures are cut to squarer shapes, so they need extra width.
                  sizes={
                    index === 0
                      ? '(min-width: 900px) 950px, 100vw'
                      : '(min-width: 900px) 600px, 90vw'
                  }
                />
                <figcaption className={styles.caption}>{getService(item.service).name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={styles.more}>
          <Link className="button-ghost" href={ROUTES.gallery}>
            {examples.galleryLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
