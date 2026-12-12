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

export type ReadAction = (kind: string, id: string) => Promise<ActionResult>;

export type ReadTexts = {
  unreadBadge: string;
  markRead: string;
  markedRead: string;
  failed: string;
};

export type ConfirmAction = (id: string, date: string) => Promise<ActionResult>;

export type ConfirmTexts = {
  button: string;
  dateLabel: string;
  send: string;
  sending: string;
  cancel: string;
  done: string;
  failed: string;
  invalidDate: string;
  badge: string;
};

export type SaveCaseAction = (
  kind: string,
  id: string,
  status: string,
  note: string,
) => Promise<ActionResult>;

export type SaveCaseTexts = {
  statusLabel: string;
  noteLabel: string;
  noteHint: string;
  save: string;
  saving: string;
  saved: string;
  failed: string;
};

type ResendContext = {
  saveAction: SaveCaseAction;
  saveTexts: SaveCaseTexts;
  confirmAction: ConfirmAction;
  confirmTexts: ConfirmTexts;
  action: ResendAction;
  texts: ResendTexts;
  readAction: ReadAction;
  readTexts: ReadTexts;
  setMessage: (text: string) => void;
};

const Context = createContext<ResendContext | null>(null);

/**
 * Holds the one status region for «Send e-post på nytt» (Story 5.3). The region is on the
 * page from the start, empty, and only its text changes. It stands outside the rows,
 * because a row loses its button once the e-mail is sent, and the text must stay.
 * The same region says the result of «Merk som lest» (Story 5.5) and of «Bekreft bestilling»
 * (Story 5.6).
 */
export function ResendProvider({
  action,
  texts,
  readAction,
  readTexts,
  confirmAction,
  confirmTexts,
  saveAction,
  saveTexts,
  children,
}: {
  action: ResendAction;
  texts: ResendTexts;
  readAction: ReadAction;
  readTexts: ReadTexts;
  confirmAction: ConfirmAction;
  confirmTexts: ConfirmTexts;
  saveAction: SaveCaseAction;
  saveTexts: SaveCaseTexts;
  children: ReactNode;
}) {
  const [message, setMessage] = useState('');
  return (
    <Context.Provider
      value={{
        action,
        texts,
        readAction,
        readTexts,
        confirmAction,
        confirmTexts,
        saveAction,
        saveTexts,
        setMessage,
      }}
    >
      <p className={styles.status} role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
      {children}
    </Context.Provider>
  );
}

/** For the other row buttons that share the status region and the actions of this page. */
export function useAdminContext(): ResendContext {
  const context = useContext(Context);
  if (!context) throw new Error('Use inside <ResendProvider>');
  return context;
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

/**
 * «Merk som lest» on an unread row. A row that is read has no button, because it cannot
 * be marked unread again. The row shows the new state after the page is rendered again,
 * and the status region says it in words. Further clicks are ignored while it works.
 */
export function MarkReadButton({ kind, id }: { kind: 'booking' | 'contact'; id: string }) {
  const context = useContext(Context);
  const [pending, startTransition] = useTransition();
  if (!context) throw new Error('Use inside <ResendProvider>');
  const { readAction, readTexts, setMessage } = context;

  function markRead() {
    if (pending) return;
    setMessage('');
    startTransition(async () => {
      try {
        const result = await readAction(kind, id);
        setMessage(result.ok ? readTexts.markedRead : readTexts.failed);
      } catch {
        setMessage(readTexts.failed);
      }
    });
  }

  return (
    <button
      className={`button-ghost ${styles.button} ${pending ? styles.pending : ''}`}
      type="button"
      aria-disabled={pending ? 'true' : undefined}
      onClick={markRead}
    >
      {readTexts.markRead}
    </button>
  );
}
