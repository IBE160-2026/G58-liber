import Link from 'next/link';
import { content } from '@/content';
import { ROUTES } from './routes';
import styles from './order-button.module.css';

export const ORDER_BUTTON_ID = 'bestill-tjeneste';

/**
 * «Bestill tjeneste», always reachable (FR-13). Placed in the DOM between </main> and
 * <footer>. From 900 px it is fixed over the right end of the top bar; below 900 px it is
 * a full-width dock at the bottom of the screen. Not rendered on /bestill or under /admin.
 */
export function OrderButton() {
  return (
    <div className={styles.order} data-order-dock="">
      <Link id={ORDER_BUTTON_ID} href={ROUTES.order} className={`button-primary ${styles.link}`}>
        {content.frame.orderButton}
      </Link>
    </div>
  );
}
