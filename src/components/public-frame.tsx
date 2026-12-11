import { content } from '@/content';
import type { PublicContact } from './action-form';
import { ORDER_BUTTON_ID, OrderButton } from './order-button';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import styles from './public-frame.module.css';

export const MAIN_ID = 'innhold';

/**
 * Only without JavaScript (inside <noscript>). Below 900 px: the mobile panel is shown
 * and the «Meny» button hidden (it cannot work), the header scrolls with the page so the
 * open panel does not cover the screen, and the dock is hidden so only the panel's
 * order button shows. Data attributes, because CSS Module class names are hashed.
 */
const NO_JS_STYLES =
  '@media (max-width: 899.98px) {' +
  ' [data-mobile-panel] { display: block !important; }' +
  ' [data-menu-toggle] { display: none !important; }' +
  ' [data-site-header] { position: static !important; }' +
  ' [data-order-dock] { display: none !important; }' +
  ' }' +
  // The front page: nothing can hide the button after scrolling without JavaScript, so it
  // is always shown there, together with the one in the picture (FR-13 goes first). Those
  // two are enough, so the one in the open menu panel is left out.
  ' body:has([data-hero]) [data-order-dock]' +
  ' { display: block !important; opacity: 1 !important; pointer-events: auto !important; }' +
  ' body:has([data-hero]) [data-mobile-panel] .button-primary { display: none !important; }';

/**
 * The shared frame of every public page (Story 1.2): skip links first in the tab order,
 * header, main, the order button (except on /bestill) and the footer.
 * /admin does not use this frame.
 */
export function PublicFrame({
  children,
  contact,
  showOrderButton = true,
}: {
  children: React.ReactNode;
  /** From getPublicContact() in the layout or page (AD-7). */
  contact: PublicContact;
  showOrderButton?: boolean;
}) {
  const { frame } = content;

  return (
    <>
      <noscript>
        <style>{NO_JS_STYLES}</style>
      </noscript>
      <a className={styles.skip} href={`#${MAIN_ID}`}>
        {frame.skipToContent}
      </a>
      {showOrderButton && (
        <a className={styles.skip} href={`#${ORDER_BUTTON_ID}`}>
          {frame.skipToOrder}
        </a>
      )}
      <SiteHeader withOrderButton={showOrderButton} />
      <main id={MAIN_ID} tabIndex={-1} className={styles.main}>
        {children}
      </main>
      {showOrderButton && <OrderButton />}
      <SiteFooter contact={contact} />
    </>
  );
}
