'use client';

import { createContext, useContext, useState, useTransition, type ReactNode } from 'react';
import type { ActionResult } from '@/server/actions/result';
import styles from './resend-email.module.css';

export type ResendAction = (kind: string, id: string) => Promise<ActionResult>;

export type ResendTexts = {
  button: string;
  pending: string;
  done: string;
  failed: string;
};

type ResendContext = {
  action: ResendAction;
  texts: ResendTexts;
  setMessage: (text: string) => void;
};

const Context = createContext<ResendContext | null>(null);

/**
 * Holds the one status region for «Send e-post på nytt» (Story 5.3). The region is on the
 * page from the start, empty, and only its text changes. It stands outside the rows,
 * because a row loses its button once the e-mail is sent, and the text must stay.
 */
export function ResendProvider({
  action,
  texts,
  children,
}: {
  action: ResendAction;
  texts: ResendTexts;
  children: ReactNode;
}) {
  const [message, setMessage] = useState('');
  return (
    <Context.Provider value={{ action, texts, setMessage }}>
      <p className={styles.status} role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
      {children}
    </Context.Provider>
  );
}

/**
 * The button on a row whose e-mail to Andreas is `failed` or `pending`. While it waits it
 * reads «Sender …» and is `aria-disabled`, and further clicks are ignored. The Server
 * Function changes the status, and the page then shows the new one.
 */
export function ResendEmailButton({ kind, id }: { kind: 'booking' | 'contact'; id: string }) {
  const context = useContext(Context);
  const [pending, startTransition] = useTransition();
  if (!context) throw new Error('Use inside <ResendProvider>');
  const { action, texts, setMessage } = context;

  function resend() {
    if (pending) return;
    setMessage('');
    startTransition(async () => {
      try {
        const result = await action(kind, id);
        setMessage(result.ok ? texts.done : texts.failed);
      } catch {
        // A request that fails (offline, server down) counts as a failed send.
        setMessage(texts.failed);
      }
    });
  }

  return (
    <button
      className={`button-ghost ${styles.button} ${pending ? styles.pending : ''}`}
      type="button"
      aria-disabled={pending ? 'true' : undefined}
      onClick={resend}
    >
      {pending ? texts.pending : texts.button}
    </button>
  );
}
