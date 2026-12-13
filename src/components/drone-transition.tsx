'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { isAdminPath, transitionHref } from './drone-link';
import { DroneSymbol } from './drone-symbol';
import styles from './drone-transition.module.css';

/** From the click to the page change. */
const PUSH_AFTER_MS = 200;
/** The longest wait for the pictures at the top of the new page. */
const PICTURES_LIMIT_MS = 600;
/** The veil is never kept longer than this after the click. */
const COVER_LIMIT_MS = 4000;
/** The fade out in drone-transition.module.css: 0.2 s wait and 0.2 s fade. */
const ARRIVE_MS = 400;

/** idle: nothing. leave: the drone flies in. wait: the new page loads. arrive: fly out. */
type Phase = 'idle' | 'leave' | 'wait' | 'arrive';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function picturesAtTopReady(): Promise<unknown> {
  const visible = Array.from(document.images).filter((image) => {
    const box = image.getBoundingClientRect();
    return box.width > 0 && box.top < window.innerHeight && box.bottom > 0;
  });
  return Promise.race([
    Promise.all(visible.map((image) => image.decode().catch(() => {}))),
    new Promise((done) => setTimeout(done, PICTURES_LIMIT_MS)),
  ]);
}

/**
 * The drone that flies the customer between the public pages (FR-33, AD-16). A click on an
 * internal link covers the screen, the router changes page, and the drone flies on.
 * Without JavaScript and with reduced motion, links work as usual. Nothing is stored.
 */
export function DroneTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  /** Where the flight started, and the address as long as the page has not changed. */
  const flight = useRef<{ from: string; href: string | null }>({ from: '', href: null });
  /** The page on screen; after «back», the address bar is already ahead of it. */
  const shown = useRef(pathname);
  const covering = phase === 'leave' || phase === 'wait';

  const changePage = useCallback(() => {
    const { href } = flight.current;
    if (href === null) return;
    flight.current.href = null;
    router.push(href);
  }, [router]);

  useEffect(() => {
    shown.current = pathname;
  }, [pathname]);

  useEffect(() => {
    // Capture on window runs before React's own handlers, so <Link> sees
    // defaultPrevented and leaves the page change to us.
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || calm()) return;
      const anchor = event.target.closest('a');
      // A long press on the logo only spins it (logo-link.tsx).
      if (!anchor || anchor.hasAttribute('data-held')) return;
      const href = transitionHref(
        event,
        {
          href: anchor.href,
          target: anchor.target,
          download: anchor.hasAttribute('download'),
        },
        window.location,
      );
      if (href === null) return;
      event.preventDefault();
      flight.current = { from: window.location.pathname, href };
      setPhase('leave');
    };
    // Back and forward: only the end of the animation, with no wait.
    const onPopState = () => {
      // The browser has chosen the page: a page change not made yet is dropped.
      flight.current.href = null;
      const next = window.location.pathname;
      if (next === shown.current || isAdminPath(next) || isAdminPath(shown.current)) {
        setPhase('idle');
      } else if (!calm()) {
        setPhase('arrive');
      }
    };
    window.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'leave') return;
    const timer = setTimeout(() => {
      changePage();
      setPhase('wait');
    }, PUSH_AFTER_MS);
    return () => clearTimeout(timer);
  }, [phase, changePage]);

  // The new page is on screen: fly on when its pictures are ready.
  useEffect(() => {
    if (phase !== 'wait' || pathname === flight.current.from) return;
    let stopped = false;
    void picturesAtTopReady().then(() => {
      // Two frames, so the new page is painted before the veil starts to fade.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!stopped) setPhase('arrive');
        }),
      );
    });
    return () => {
      stopped = true;
    };
  }, [phase, pathname]);

  useEffect(() => {
    if (phase !== 'arrive') return;
    const timer = setTimeout(() => setPhase('idle'), ARRIVE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  // Never stuck: whatever happens to the new page, the veil is gone at the limit, also
  // when the fly out starts just before it.
  useEffect(() => {
    if (!covering) return;
    const timer = setTimeout(() => setPhase('idle'), COVER_LIMIT_MS - ARRIVE_MS);
    return () => clearTimeout(timer);
  }, [covering]);

  // <main> is replaced between some pages, so this runs again when the path changes.
  useEffect(() => {
    const main = document.querySelector('main');
    if (!covering || !main) return;
    main.inert = true;
    return () => {
      main.inert = false;
    };
  }, [covering, pathname]);

  // The first key press or focus move takes the veil away at once.
  useEffect(() => {
    if (phase === 'idle') return;
    const skip = () => {
      changePage();
      setPhase('idle');
    };
    document.addEventListener('keydown', skip);
    document.addEventListener('focusin', skip);
    return () => {
      document.removeEventListener('keydown', skip);
      document.removeEventListener('focusin', skip);
    };
  }, [phase, changePage]);

  if (phase === 'idle') return null;

  return (
    <div className={styles.veil} data-drone-veil={phase} aria-hidden="true">
      <DroneSymbol className={styles.drone} bladeClassName={styles.blade} />
    </div>
  );
}
