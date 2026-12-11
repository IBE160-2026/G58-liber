import type { AboutTexts } from '@/content';
import { SpecList } from './spec-list';
import styles from './about-facts.module.css';

const HEADING_ID = 'om-fakta';

/** Experience and equipment as a fact list (Story 4.5, UX-DR26). */
export function AboutFacts({ facts }: { facts: AboutTexts['facts'] }) {
  return (
    <section className={styles.section} aria-labelledby={HEADING_ID}>
      <div className="wrap">
        <p className="eyebrow">{facts.eyebrow}</p>
        <h2 id={HEADING_ID} className={styles.heading}>
          {facts.heading}
        </h2>
        <SpecList rows={facts.items} />
      </div>
    </section>
  );
}
