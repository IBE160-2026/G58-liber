import Image from 'next/image';
import Link from 'next/link';
import { content } from '@/content';
import { PageOrderButton } from './page-order-button';
import { ROUTES } from './paths';
import styles from './hero.module.css';

/**
 * The top of the front page (Story 6.1): one picture of a house, loaded first, with the
 * heading, lead, two buttons and the trust line over it. Epic 7 turns the picture into
 * the house film; the page works fully without it.
 */
export function Hero() {
  const { home, frame } = content;

  return (
    <section className={styles.hero} data-hero="">
      <Image
        className={styles.image}
        src={home.image.src}
        alt={home.image.alt}
        fill
        // Below 900 px the box is taller than the picture's 16:9, so the sides are cut off
        // and the picture is shown wider than the screen.
        sizes="(max-width: 899px) 250vw, 100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className={`wrap ${styles.copy}`}>
        <div className={styles.block}>
          <p className="eyebrow">{home.eyebrow}</p>
          <h1 className={styles.title}>{home.title}</h1>
          <p className={`lead ${styles.lead}`}>{home.lead}</p>
          <div className={styles.buttons}>
            <PageOrderButton label={frame.orderButton} atTop />
            <Link className="button-ghost" href={ROUTES.services}>
              {home.servicesButton}
            </Link>
          </div>
          <ul className={styles.trust}>
            {home.trust.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
