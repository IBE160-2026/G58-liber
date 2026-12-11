import Link from 'next/link';
import { content, getService } from '@/content';
import { ROUTES } from './paths';
import { Photo } from './photo';
import { SectionHead } from './section-head';
import styles from './photo-examples.module.css';

const HEADING_ID = 'forside-bilder';

/** A few pictures on the front page, each with the service it is from (Story 6.2). */
export function PhotoExamples() {
  const { examples } = content.home;

  return (
    <section className={styles.section} aria-labelledby={HEADING_ID}>
      <div className="wrap">
        <SectionHead
          id={HEADING_ID}
          number="02"
          eyebrow={examples.eyebrow}
          heading={examples.heading}
          text={examples.text}
        />
        <ul className={styles.list}>
          {examples.items.map((item) => (
            <li key={item.image.src}>
              <figure className={styles.figure}>
                <Photo
                  image={item.image}
                  sizes="(min-width: 1220px) 380px, (min-width: 700px) 33vw, 100vw"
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
