import Link from 'next/link';
import type { FaqTexts } from '@/content';
import styles from './faq.module.css';
import { ROUTES } from './routes';

/**
 * Questions and answers (Story 2.3): one `<details>` each, so they open and close with
 * the keyboard and without JavaScript, and several can be open at once. No price is
 * written here: the answer about price links to the services page.
 */
export function Faq({ items }: { items: FaqTexts['items'] }) {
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
            {item.servicesLink && (
              <Link href={ROUTES.services} className="text-link">
                {item.servicesLink}
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
