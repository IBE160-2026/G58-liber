'use client';

import { useEffect, useRef } from 'react';

/** How much of the scrolled distance the top picture lags behind the page. */
const LAG = 0.2;

/**
 * True from «back» or «forward» to the next click. The customer has then seen the page
 * before, and the browser scrolls softly down to where they were, past the sections.
 */
let returned = false;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => (returned = true));
  window.addEventListener('click', () => (returned = false), true);
}

/**
 * The scroll effects of the front page (Story 7.4, FR-35): the picture at the top moves a
 * little slower than the page, and each section further down slides up and fades in the
 * first time it is seen.
 *
 * It only sets a CSS variable and `data-reveal` on its siblings. The CSS that moves and
 * hides them (globals.css, house-film.module.css) applies only without «reduce motion». Without
 * JavaScript nothing is set, so everything is visible.
 */
export function ScrollEffects() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const parts = [...(ref.current?.parentElement?.children ?? [])].filter(
      (part): part is HTMLElement => part instanceof HTMLElement && part !== ref.current,
    );
    const hero = parts.find((part) => part.hasAttribute('data-hero'));
    const pictures = hero?.querySelector<HTMLElement>('[data-film]');

    let frame = 0;
    const move = () => {
      frame = 0;
      if (!hero || !pictures) return;
      // Counted from when the top of the hero leaves the screen, so no gap ever shows
      // above the pictures.
      const passed = Math.min(Math.max(-hero.getBoundingClientRect().top, 0), hero.offsetHeight);
      pictures.style.setProperty('--scroll-lag', `${passed * LAG}px`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(move);
    };
    move();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections =
      !returned && 'IntersectionObserver' in window ? parts.filter((part) => part !== hero) : [];
    // The first report for a section says where it is. Only what is then below the screen
    // is hidden: what the customer already sees, or has scrolled past, must not blink away.
    const observer = sections.length
      ? new IntersectionObserver(
          (entries) => {
            for (const { target, isIntersecting, boundingClientRect } of entries) {
              const waiting = target.getAttribute('data-reveal') === 'waiting';
              if (isIntersecting) {
                observer?.unobserve(target);
                if (waiting) target.setAttribute('data-reveal', 'shown');
              } else if (!waiting) {
                if (boundingClientRect.top >= innerHeight) {
                  target.setAttribute('data-reveal', 'waiting');
                } else {
                  observer?.unobserve(target);
                }
              }
            }
          },
          { rootMargin: '0px 0px -10% 0px' },
        )
      : null;

    // Focus in a section that is not shown yet: show it at once, without the fade.
    const onFocus = (event: FocusEvent) => {
      const part = event.currentTarget as HTMLElement;
      observer?.unobserve(part);
      part.removeAttribute('data-reveal');
    };
    for (const part of sections) {
      part.addEventListener('focusin', onFocus);
      observer?.observe(part);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
      pictures?.style.removeProperty('--scroll-lag');
      for (const part of sections) {
        part.removeAttribute('data-reveal');
        part.removeEventListener('focusin', onFocus);
      }
    };
  }, []);

  return <span ref={ref} hidden />;
}
