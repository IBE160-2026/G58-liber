import type { BigNumber } from '@/content';
import styles from './big-numbers.module.css';

/**
 * Three big figures: on the front page what the customer can count on (Story 6.3), on
 * «Om oss» what Andreas has (Story 4.5).
 */
export function BigNumbers({ items }: { items: ReadonlyArray<BigNumber> }) {
  return (
    <div className={styles.section}>
      <dl className={`wrap ${styles.list}`}>
        {items.map((number) => (
          <div key={number.value} className={styles.item}>
            <dt className={styles.value}>{number.value}</dt>
            <dd className={styles.text}>{number.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
