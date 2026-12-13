'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { NavLinks } from './nav-links';
import { OrderLink } from './order-link';
import type { NavItem } from './routes';
import styles from './site-header.module.css';

/**
 * The «Meny» button and the push-down panel below 900 px.
 * The server renders the panel closed, so nothing jumps when the page loads. Without
 * JavaScript, the <noscript> styles in PublicFrame show the panel instead (NO_JS_STYLES).
 * Esc or a new press closes it and puts focus back on the button. It also closes when
 * the path changes (a link in the panel, back or forward).
 */
export function MobileMenu({
  items,
  menuLabel,
  panelLabel,
  orderLabel,
}: {
  items: ReadonlyArray<NavItem>;
  menuLabel: string;
  panelLabel: string;
  /** Leave out on pages without the order button (/bestill). */
  orderLabel?: string;
}) {
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // The path the menu was opened on. The menu counts as open only on that path.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenOn(null);
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={menuLabel}
        data-menu-toggle=""
        // Lets CSS hide the order dock while the panel (with its own order button) is open.
        data-menu-open={open ? '' : undefined}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <svg
          className={styles.iconOpen}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          aria-hidden="true"
        >
          <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <svg
          className={styles.iconClose}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          aria-hidden="true"
        >
          <path
            d="M5 5l12 12M17 5L5 17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <nav
        id={panelId}
        className={styles.panel}
        aria-label={panelLabel}
        data-mobile-panel=""
        hidden={!open}
      >
        <NavLinks items={items} linkClassName={styles.panelLink} withArrow onLinkClick={close} />
        {orderLabel && (
          <OrderLink
            className={`button-primary ${styles.panelOrder}`}
            data-order-button=""
            onClick={close}
          >
            {orderLabel}
          </OrderLink>
        )}
      </nav>
    </>
  );
}
