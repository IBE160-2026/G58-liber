'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { useAdminContext } from './resend-email';
import styles from './confirm-booking.module.css';

/**
 * «Bekreft bestilling» on a booking that is not confirmed (Story 5.6). The button opens a
 * small form with the agreed date (a date, no time of day), filled in with the date the
 * customer wanted. «Send bekreftelse» sends the customer's e-mail; the status region says
 * how it went. After a send that works, the page shows «Bekreftet» and this goes away.
 */
export function ConfirmBookingButton({
  id,
  defaultDate,
  min,
}: {
  id: string;
  defaultDate: string;
  min: string;
}) {
  const { confirmAction, confirmTexts, setMessage } = useAdminContext();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(defaultDate);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    if (!date || date < min) {
      setMessage(confirmTexts.invalidDate);
      return;
    }
    setMessage('');
    startTransition(async () => {
      try {
        const result = await confirmAction(id, date);
        if (result.ok) setMessage(confirmTexts.done);
        else
          setMessage(
            result.error === 'VALIDATION' ? confirmTexts.invalidDate : confirmTexts.failed,
          );
      } catch {
        setMessage(confirmTexts.failed);
      }
    });
  }

  if (!open) {
    return (
      <button
        className={`button-ghost ${styles.button}`}
        type="button"
        onClick={() => setOpen(true)}
      >
        {confirmTexts.button}
      </button>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label className={styles.label}>
        <span>{confirmTexts.dateLabel}</span>
        <input
          className={styles.input}
          type="date"
          name="date"
          value={date}
          min={min}
          required
          onChange={(event) => setDate(event.target.value)}
        />
      </label>
      <button
        className={`button-ghost ${styles.button} ${pending ? styles.pending : ''}`}
        type="submit"
        aria-disabled={pending ? 'true' : undefined}
      >
        {pending ? confirmTexts.sending : confirmTexts.send}
      </button>
      <button
        className={`button-ghost ${styles.button}`}
        type="button"
        disabled={pending}
        onClick={() => setOpen(false)}
      >
        {confirmTexts.cancel}
      </button>
    </form>
  );
}
