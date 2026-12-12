import { content } from '@/content';
import { HouseFilm } from './house-film';
import { PageOrderButton } from './page-order-button';
import styles from './hero.module.css';

/**
 * The top of the front page (Story 6.1): a picture of a house, loaded first, with the
 * heading, lead, order button and the trust line over it. After loading, the picture turns
 * into the house film (Story 7.1); the page works fully without it.
 */
export function Hero() {
  const { home, frame } = content;

  return (
    <section className={styles.hero} data-hero="">
      <HouseFilm first={home.image} rest={home.film.images} pauseLabel={home.film.pauseLabel} />
      <div className={`wrap ${styles.copy}`}>
        <div className={styles.block}>
          <p className="eyebrow">{home.eyebrow}</p>
          <h1 className={styles.title}>{home.title}</h1>
          <p className={`lead ${styles.lead}`}>{home.lead}</p>
          <div className={styles.buttons}>
            <PageOrderButton label={frame.orderButton} atTop />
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
