import { content } from '@/content';
import styles from './big-numbers.module.css';

/** Three big figures under the services: what the customer can count on (Story 6.3). */
export function BigNumbers() {
  return (
    <div className={styles.section}>
      <dl className={`wrap ${styles.list}`}>
        {content.home.numbers.map((number) => (
          <div key={number.value} className={styles.item}>
            <dt className={styles.value}>{number.value}</dt>
            <dd className={styles.text}>{number.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
