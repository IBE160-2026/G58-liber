import type { FaqTexts, Service } from '@/content';
import { formatPriceNok } from '@/content/format';
import styles from './faq.module.css';

/**
 * Questions and answers (Story 2.3): one `<details>` each, so they open and close with
 * the keyboard and without JavaScript, and several can be open at once. Prices are
 * listed from `services`, never written in the answer.
 */
export function Faq({
  items,
  services,
  currency,
}: {
  items: FaqTexts['items'];
  services: ReadonlyArray<Service>;
  /** Shown after a price, e.g. «kr». */
  currency: string;
}) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.question}>
            {item.question}
            {/* «+», turned into «×» when open (faq.module.css). */}
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <div className={styles.answer}>
            <p>{item.answer}</p>
            {item.showPrices && (
              <ul className={styles.prices}>
                {services.map((service) => (
                  <li key={service.slug} className={styles.price}>
                    <span>{service.name}</span>{' '}
                    <span className={styles.amount}>
                      {formatPriceNok(service.priceNok)}
                      {' '}
                      {currency}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
