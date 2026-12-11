import { content } from '@/content';
import { PageOrderButton } from './page-order-button';
import styles from './closing-band.module.css';

const HEADING_ID = 'forside-avslutning';

/** The last thing on the front page: a short question and the order button (Story 6.3). */
export function ClosingBand() {
  const { home, frame } = content;

  return (
    <section className={styles.band} aria-labelledby={HEADING_ID}>
      <div className="wrap">
        <h2 id={HEADING_ID}>{home.closing.heading}</h2>
        <p className={styles.text}>{home.closing.text}</p>
        <PageOrderButton label={frame.orderButton} />
      </div>
    </section>
  );
}
