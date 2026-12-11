import { content } from '@/content';
import { SectionHead } from './section-head';
import styles from './order-steps.module.css';

const HEADING_ID = 'forside-bestilling';

/** «Slik bestiller du»: three numbered steps from order to pictures (Story 6.3). */
export function OrderSteps() {
  const { steps } = content.home;

  return (
    <section className={styles.section} aria-labelledby={HEADING_ID}>
      <div className="wrap">
        <SectionHead
          id={HEADING_ID}
          number="03"
          eyebrow={steps.eyebrow}
          heading={steps.heading}
          text={steps.text}
        />
        <ol className={styles.list}>
          {steps.items.map((step, index) => (
            <li key={step.title} className={styles.card}>
              {/* The list already counts for screen readers. */}
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
