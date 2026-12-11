'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ROUTES } from './paths';
import styles from './hero.module.css';

/** The height of the fixed top bar (--space-top-bar-height). A button under it is not seen. */
const TOP_BAR_PX = 68;

/**
 * «Bestill tjeneste» in the picture on the front page. While it is on screen it carries
 * `data-in-view`, and CSS hides the other order button (order-button.module.css), so only
 * one filled button shows (FR-13). The server renders it as in view, which is true when
 * the page opens at the top, so nothing blinks.
 */
export function HeroOrderButton({ label }: { label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { rootMargin: `-${TOP_BAR_PX}px 0px 0px 0px` },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      className={`button-primary ${styles.order}`}
      href={ROUTES.order}
      data-hero-order=""
      data-in-view={inView ? '' : undefined}
    >
      {label}
    </Link>
  );
}
