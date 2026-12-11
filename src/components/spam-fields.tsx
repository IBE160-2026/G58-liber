'use client';

import { useEffect, useId, useRef } from 'react';
import styles from './spam-fields.module.css';

/**
 * Spam fields for every form (AD-8), checked on the server by src/server/actions/spam.ts:
 * - `website`: a honeypot field hidden from people. Bots fill it in.
 * - `startedAt`: when the form appeared, set in the browser. Empty without JavaScript.
 */
export function SpamFields() {
  const id = useId();
  const startedAtRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Ikke fyll ut dette feltet</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      {/* No defaultValue: React would write it back on every re-render and wipe the time. */}
      <input ref={startedAtRef} type="hidden" name="startedAt" />
    </>
  );
}
