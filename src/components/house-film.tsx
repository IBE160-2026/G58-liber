'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ContentImage } from '@/content';
import styles from './house-film.module.css';

/** How long each picture is shown. */
const SHOW_MS = 6000;
/** From the page has loaded until the other pictures are added. */
const ADD_AFTER_MS = 1500;

/** The picture on screen, and the one it fades in over. */
type Frame = { current: number; previous: number | null };
const FIRST: Frame = { current: 0, previous: null };

/**
 * The next picture to show: a broken one is passed over, and `null` (stay) while the one in
 * turn has not arrived yet.
 */
function nextPicture(current: number, pictures: (HTMLImageElement | null)[]): number | null {
  for (let step = 1; step < pictures.length; step++) {
    const index = (current + step) % pictures.length;
    const picture = pictures[index];
    if (!picture) continue;
    if (!picture.complete) return null;
    if (picture.naturalWidth > 0) return index;
  }
  return null;
}

/**
 * The house film (Story 7.1, FR-32): stills of one house that fade into each other with a
 * slow zoom. Only the first picture is in the server HTML. The others, the zoom and the
 * pause button come after the page has loaded, and never with «reduce motion» or without
 * JavaScript.
 */
export function HouseFilm({
  first,
  rest,
  pauseLabel,
}: {
  first: ContentImage;
  rest: ContentImage[];
  pauseLabel: string;
}) {
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [frame, setFrame] = useState<Frame>(FIRST);
  const pictures = useRef<(HTMLImageElement | null)[]>([]);
  const playing = on && !paused && !hidden;

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setOn(true), ADD_AFTER_MS);
    };
    const wait = () => {
      if (calm.matches) return;
      if (document.readyState === 'complete') start();
      else window.addEventListener('load', start, { once: true });
    };
    const cancel = () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
    };
    // «Reduce motion» switched on or off while the page is open: back to the first picture.
    const onCalmChange = () => {
      cancel();
      setOn(false);
      setPaused(false);
      setFrame(FIRST);
      wait();
    };
    const onVisibility = () => setHidden(document.hidden);
    wait();
    onVisibility();
    calm.addEventListener('change', onCalmChange);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancel();
      calm.removeEventListener('change', onCalmChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrame((shown) => {
        const next = nextPicture(shown.current, pictures.current);
        return next === null ? shown : { current: next, previous: shown.current };
      });
    }, SHOW_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <>
      {/* First in the hero, so the keyboard reaches it before anything that moves past. */}
      {on && (
        <button
          type="button"
          className={styles.pause}
          aria-label={pauseLabel}
          aria-pressed={paused}
          onClick={() => setPaused((was) => !was)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d={paused ? 'M5 3l10 6-10 6z' : 'M4 3h3.5v12H4zM10.5 3H14v12h-3.5z'} />
          </svg>
        </button>
      )}
      <div
        className={styles.media}
        data-film=""
        data-on={on ? '' : undefined}
        data-still={playing ? undefined : ''}
      >
        {(on ? [first, ...rest] : [first]).map((picture, index) => {
          const current = index === frame.current;
          const under = index === frame.previous;
          return (
            <div
              key={picture.src}
              className={styles.slide}
              data-state={current ? 'current' : under ? 'under' : undefined}
              // The very first picture is already there, so it does not fade in.
              data-fade={current && frame.previous !== null ? '' : undefined}
            >
              <Image
                ref={(element) => {
                  pictures.current[index] = element;
                }}
                className={styles.image}
                src={picture.src}
                // One house, so one description: the others are decoration.
                alt={index === 0 ? picture.alt : ''}
                fill
                // Below 900 px the box is taller than the picture's 16:9, so the sides are
                // cut off and the picture is shown wider than the screen.
                sizes="(max-width: 899px) 250vw, 100vw"
                loading="eager"
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
