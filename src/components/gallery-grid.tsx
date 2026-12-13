'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import type { ContentImage, ServiceSlug } from '@/content';
import { serviceRoute } from './paths';
import { Photo } from './photo';
import styles from './gallery-grid.module.css';

export type GalleryTile = {
  service: ServiceSlug;
  serviceName: string;
  text: string;
  image: ContentImage;
};

/** `false` on the server and while the page hydrates, `true` once JavaScript runs. */
const subscribeNever = () => () => {};
/** A swipe is at least this long sideways, and longer sideways than up or down. */
const SWIPE_MIN = 50;
const useHydrated = () =>
  useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );

/**
 * The pictures of the gallery (Story 4.1): one column on a phone, two from 600 px and
 * three from 1000 px. Under each picture: a short text, the service it is from and the
 * credit, never a price. The picture is a plain link to the image file, so it opens large
 * also without JavaScript.
 *
 * With JavaScript (Story 4.2) the picture becomes a button that opens the lightbox: a
 * native <dialog> with the picture, the text, the credit and «Lukk». Esc, «Lukk» and a
 * tap on the dark background close it, and focus goes back to the picture.
 *
 * In the lightbox (Story 4.4) the arrow buttons, the arrow keys and a swipe go to the
 * previous or next picture, round from the last to the first. A counter shows where the
 * customer is, and a screen reader hears it together with the text.
 */
export function GalleryGrid({
  items,
  credit,
  enlargeLabel,
  closeLabel,
  previousLabel,
  nextLabel,
  ofWord,
}: {
  items: ReadonlyArray<GalleryTile>;
  credit: string;
  enlargeLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  ofWord: string;
}) {
  const hydrated = useHydrated();
  const captionId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /** The picture that opened the lightbox, so focus can go back to it. */
  const openerRef = useRef<HTMLAnchorElement | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex === null ? null : items[openIndex];
  /** What a screen reader hears after paging. Empty when the lightbox is just opened. */
  const [announcement, setAnnouncement] = useState('');
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const many = items.length > 1;
  const counter = (index: number) => `${index + 1} ${ofWord} ${items.length}`;

  const step = (delta: 1 | -1) => {
    if (openIndex === null || !many) return;
    const index = (openIndex + delta + items.length) % items.length;
    setOpenIndex(index);
    setAnnouncement(`${counter(index)}: ${items[index].text}`);
  };

  // The dialog is opened right here, not from an effect, so it never lags behind the state.
  const openAt = (index: number, opener: HTMLAnchorElement) => {
    openerRef.current = opener;
    setOpenIndex(index);
    setAnnouncement('');
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  };

  const onClick = (event: MouseEvent<HTMLAnchorElement>, index: number) => {
    // A click to open in a new tab or window goes on to the image file.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    openAt(index, event.currentTarget);
  };

  // A link opens with Enter only. As a button, the picture also opens with Space.
  const onKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (event.key !== ' ') return;
    event.preventDefault();
    openAt(index, event.currentTarget);
  };

  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  };

  const onTouchStart = (event: TouchEvent) => {
    // Two fingers zoom, and a finger on a zoomed page moves around in it: neither pages.
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    const touch = event.touches[0];
    swipeStart.current =
      event.touches.length === 1 && !zoomed ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) <= Math.abs(dy)) return;
    // The finger to the left brings in the next picture.
    step(dx < 0 ? 1 : -1);
  };

  const arrow = (delta: 1 | -1, label: string) =>
    many && (
      <button
        type="button"
        className={delta < 0 ? styles.previous : styles.next}
        aria-label={label}
        onClick={() => step(delta)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d={delta < 0 ? 'M12.5 4 6.5 10l6 6' : 'M7.5 4l6 6-6 6'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
    );

  // Esc and «Lukk» close the dialog itself, and this brings the state and the focus along.
  const onClose = () => {
    // A close event that comes after the lightbox was opened again belongs to the old one.
    if (dialogRef.current?.open) return;
    setOpenIndex(null);
    openerRef.current?.focus();
  };

  return (
    <>
      <ul className={styles.grid}>
        {items.map((item, index) => (
          <li key={item.image.src}>
            <figure className={styles.figure}>
              <a
                href={item.image.src}
                className={styles.picture}
                role={hydrated ? 'button' : undefined}
                aria-label={hydrated ? `${enlargeLabel} ${item.image.alt}` : undefined}
                onClick={(event) => onClick(event, index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <Photo
                  image={item.image}
                  // The pictures are 16:9 cut to 4:3, so they need a third more width.
                  sizes="(min-width: 1220px) 510px, (min-width: 1000px) 44vw, (min-width: 600px) 67vw, 133vw"
                  eager={index === 0}
                />
              </a>
              <figcaption className={styles.caption}>
                <p>{item.text}</p>
                <Link href={serviceRoute(item.service)} className="text-link">
                  {item.serviceName}
                </Link>
                <p className={styles.credit}>{credit}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {/* A tap on the dark background lands on the dialog itself, not on what is inside it. */}
      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-labelledby={captionId}
        onClose={onClose}
        onKeyDown={onDialogKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.frame}>
          <div className={styles.top}>
            {/* Read aloud by the live region below, so it is not a live region itself. */}
            {openIndex !== null && many && <p className={styles.counter}>{counter(openIndex)}</p>}
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              onClick={() => dialogRef.current?.close()}
            >
              {closeLabel}
            </button>
          </div>
          {open && (
            <figure className={styles.large}>
              <Image
                // A new element for each picture, so the old one never stands over the new text.
                key={open.image.src}
                className={styles.largeImage}
                src={open.image.src}
                alt={open.image.alt}
                width={open.image.width}
                height={open.image.height}
                sizes="100vw"
                // Holds the shape before the picture has loaded, so nothing jumps.
                style={
                  {
                    aspectRatio: `${open.image.width} / ${open.image.height}`,
                    '--ratio': open.image.width / open.image.height,
                  } as CSSProperties
                }
              />
              <figcaption className={styles.below}>
                {arrow(-1, previousLabel)}
                <div className={styles.largeCaption}>
                  <p id={captionId}>{open.text}</p>
                  <p className={styles.credit}>{credit}</p>
                </div>
                {arrow(1, nextLabel)}
              </figcaption>
            </figure>
          )}
          {/* Inside the dialog: what is outside a modal dialog is not read aloud. */}
          <p className={styles.announcement} aria-live="polite" aria-atomic="true">
            {announcement}
          </p>
        </div>
      </dialog>
    </>
  );
}
