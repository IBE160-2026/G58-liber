'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './landing-lights.module.css';

/** How long the lights are seen while the drone flies. */
const LIT_MS = 400;
/** They are never left on longer than this, also when the page never changes. */
const LIMIT_MS = 4000;
/** From the edge of the button to the lights. */
const OUT_PX = 8;
/** About this far apart along the top and the bottom. */
const GAP_PX = 36;

type Press = {
  left: number;
  top: number;
  width: number;
  height: number;
  /** The path the button was pressed on. */
  from: string;
  at: number;
};

/** Evenly spread along the top and the bottom, and one at each end. In per cent. */
function positions(width: number): [number, number][] {
  const count = Math.max(4, Math.round(width / GAP_PX) + 1);
  const row = Array.from({ length: count }, (_, i) => (i / (count - 1)) * 100);
  return [
    ...row.map((x): [number, number] => [x, 0]),
    [100, 50],
    ...row.map((x): [number, number] => [x, 100]),
    [0, 50],
  ];
}

/**
 * Small lights around a pressed «Bestill tjeneste» (FR-37). One fixed layer in the root
 * layout, above the veil of the drone transition, placed from the button's box: the page,
 * the mobile panel and the button itself may all be gone while the lights are still on.
 * The buttons carry `data-order-button`. Nothing is stored, and nothing waits for this.
 */
export function LandingLights() {
  const pathname = usePathname();
  const [press, setPress] = useState<Press | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.altKey || event.ctrlKey) return;
      if (event.metaKey || event.shiftKey || !(event.target instanceof Element)) return;
      const button = event.target.closest('[data-order-button]');
      if (!button) return;
      const box = button.getBoundingClientRect();
      setPress({
        left: box.left - OUT_PX,
        top: box.top - OUT_PX,
        width: box.width + 2 * OUT_PX,
        height: box.height + 2 * OUT_PX,
        from: window.location.pathname,
        at: performance.now(),
      });
    };
    const off = () => setPress(null);
    // `pageshow` also comes after the first load: only a restored page counts.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) off();
    };
    // Capture on window: before the panel with the button closes.
    window.addEventListener('click', onClick, true);
    window.addEventListener('popstate', off);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', off);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  useEffect(() => {
    if (!press) return;
    const timer = setTimeout(() => setPress(null), LIMIT_MS);
    return () => clearTimeout(timer);
  }, [press]);

  // The page has changed: off at once, or after LIT_MS while the veil still covers it.
  useEffect(() => {
    if (!press || pathname === press.from) return;
    const veil = document.querySelector('[data-drone-veil]');
    const left = veil ? Math.max(0, press.at + LIT_MS - performance.now()) : 0;
    const timer = setTimeout(() => setPress(null), left);
    return () => clearTimeout(timer);
  }, [press, pathname]);

  if (!press) return null;

  const { left, top, width, height } = press;
  return (
    <div
      className={styles.lights}
      style={{ left, top, width, height }}
      data-landing-lights=""
      aria-hidden="true"
    >
      {positions(width).map(([x, y]) => (
        <span key={`${x}-${y}`} className={styles.light} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
    </div>
  );
}
