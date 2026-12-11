import Link from 'next/link';
import { getService, type Content } from '@/content';
import { serviceRoute } from './paths';
import { Photo } from './photo';
import styles from './gallery-grid.module.css';

/**
 * The pictures of the gallery (Story 4.1): one column on a phone, two from 600 px and
 * three from 1000 px. Under each picture: a short text, the service it is from and the
 * credit, never a price. The picture is a plain link to the image file, so it opens large
 * also without JavaScript.
 */
export function GalleryGrid({
  items,
  credit,
}: {
  items: Content['gallery']['items'];
  credit: string;
}) {
  return (
    <ul className={styles.grid}>
      {items.map((item, index) => (
        <li key={item.image.src}>
          <figure className={styles.figure}>
            <a href={item.image.src} className={styles.picture}>
              <Photo
                image={item.image}
                // The pictures are 16:9 cut to 4:3, so they need a third more width.
                sizes="(min-width: 1220px) 510px, (min-width: 1000px) 44vw, (min-width: 600px) 67vw, 133vw"
                eager={index === 0}
              />
            </a>
            <figcaption className={styles.caption}>
              <p>{item.text}</p>
              <Link href={serviceRoute(item.service)} className="text-link">
                {getService(item.service).name}
              </Link>
              <p className={styles.credit}>{credit}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
