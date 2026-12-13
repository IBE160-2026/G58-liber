'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ROUTES } from './paths';
import styles from './order-button.module.css';

/** The height of the fixed top bar (--space-top-bar-height). A button under it is not seen. */
const TOP_BAR_PX = 68;

/** How much of the button must show before it counts: a sliver cannot be tapped. */
const ENOUGH = 0.5;

/**
 * «Bestill tjeneste» inside the page: in the picture at the top of the front page, and in
 * the band at the bottom. While at least half of it is on screen it carries
 * `data-in-view`, and CSS hides the fixed order button (order-button.module.css), so only
 * one filled button shows (FR-13).
 *
 * The one at the top (`atTop`) is on screen when the page opens. Until the browser has
 * measured, it carries `data-pending`: CSS then hides the fixed button too, so nothing
 * blinks, but only for a few seconds. If the JavaScript never arrives, it comes back.
 */
export function PageOrderButton({ label, atTop = false }: { label: string; atTop?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  /** `null` until measured. */
  const [inView, setInView] = useState<boolean | null>(atTop ? null : false);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].intersectionRatio >= ENOUGH),
      { rootMargin: `-${TOP_BAR_PX}px 0px 0px 0px`, threshold: ENOUGH },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      className={`button-primary ${styles.inPage}`}
      href={ROUTES.order}
      data-order-button=""
      data-page-order=""
      data-hero-order={atTop ? '' : undefined}
      data-pending={inView === null ? '' : undefined}
      data-in-view={inView ? '' : undefined}
    >
      {label}
    </Link>
  );
}
