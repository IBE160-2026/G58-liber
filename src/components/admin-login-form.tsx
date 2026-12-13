'use client';

import { useActionState, useEffect, useRef } from 'react';
import type { ActionResult } from '@/server/actions/result';
import styles from './admin-login-form.module.css';

type LoginAction = (previous: ActionResult | null, formData: FormData) => Promise<ActionResult>;

export type AdminLoginTexts = {
  email: string;
  password: string;
  submit: string;
  pending: string;
  error: string;
  tooMany: string;
};

const ERROR_ID = 'login-error';

/**
 * The sign-in form (Story 5.1): e-mail, password and «Logg inn». Posts with
 * `<form action>`, so it also works without JavaScript. After a wrong e-mail or
 * password, one message is shown and focus moves to it; the e-mail stays filled in,
 * the password does not. There is no link to registration.
 */
export function AdminLoginForm({
  action,
  texts,
  permalink,
}: {
  action: LoginAction;
  texts: AdminLoginTexts;
  /** Where a post without JavaScript goes, so the reloaded page shows the answer. */
  permalink: string;
}) {
  const [result, formAction, pending] = useActionState(action, null, permalink);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const failed = result !== null && !result.ok;
  const email = result && !result.ok ? (result.values?.email ?? '') : '';

  // A new answer: put focus on the message (screen readers read it from there).
  useEffect(() => {
    if (result && !result.ok) errorRef.current?.focus();
  }, [result]);

  return (
    <form className={styles.form} action={formAction}>
      {failed && (
        <p ref={errorRef} className={styles.error} id={ERROR_ID} role="alert" tabIndex={-1}>
          {result.error === 'TOO_MANY' ? texts.tooMany : texts.error}
        </p>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="login-email">
          {texts.email}
        </label>
        <input
          className={styles.input}
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          maxLength={254}
          required
          defaultValue={email}
          aria-describedby={failed ? ERROR_ID : undefined}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="login-password">
          {texts.password}
        </label>
        <input
          className={styles.input}
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby={failed ? ERROR_ID : undefined}
        />
      </div>

      <button
        className={`button-primary ${pending ? styles.pending : ''}`}
        type="submit"
        aria-disabled={pending ? 'true' : undefined}
        onClick={(event) => {
          // One sign-in at a time.
          if (pending) event.preventDefault();
        }}
      >
        {pending ? texts.pending : texts.submit}
      </button>
    </form>
  );
}
