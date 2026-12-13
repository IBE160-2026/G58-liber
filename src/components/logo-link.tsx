'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A press longer than this only spins the propellers (FR-34). */
const HOLD_MS = 500;

/**
 * The link around the logo. A short press goes where the link says. While it is pressed it
 * carries `data-pressed` (the CSS spins the propellers), and after HOLD_MS also `data-held`,
 * which stops the drone transition and Next from changing page.
 */
export function LogoLink({ children, ...props }: ComponentProps<typeof Link>) {
  const [pressed, setPressed] = useState(false);
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** «mouse», «touch» or «pen», from the last press. */
  const pointer = useRef('mouse');

  const reset = () => {
    clearTimeout(timer.current);
    setPressed(false);
    setHeld(false);
  };

  // On the window: the button or finger may be lifted outside the logo.
  useEffect(() => {
    const release = () => {
      clearTimeout(timer.current);
      setPressed(false);
    };
    window.addEventListener('pointerup', release);
    return () => {
      window.removeEventListener('pointerup', release);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <Link
      {...props}
      draggable={false}
      data-brand=""
      data-pressed={pressed ? '' : undefined}
      data-held={held ? '' : undefined}
      onPointerDown={(event) => {
        pointer.current = event.pointerType;
        reset();
        if (event.button !== 0) return;
        setPressed(true);
        timer.current = setTimeout(() => setHeld(true), HOLD_MS);
      }}
      // `data-held` stays until the click has seen it, or the next press or key. Leaving
      // the logo does not clear it: the pointer can come back before it is lifted.
      onPointerCancel={reset}
      onKeyDown={() => {
        pointer.current = 'mouse';
        reset();
      }}
      // A long press on a touch screen would otherwise open the browser's link menu.
      onContextMenu={(event) => {
        if (pointer.current !== 'mouse') event.preventDefault();
      }}
      onClick={(event) => {
        if (event.currentTarget.hasAttribute('data-held')) event.preventDefault();
        setHeld(false);
      }}
    >
      {children}
    </Link>
  );
}
