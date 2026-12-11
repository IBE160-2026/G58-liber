'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { useAdminContext } from './resend-email';
import styles from './case-form.module.css';

/**
 * Case status (bookings only) and Andreas' own note, in an opened row (Story 5.7). One
 * form with one «Lagre» button, so the status never changes by a stray key press on the
 * list. The status region says how it went. The customer never sees any of this.
 */
export function CaseForm({
  kind,
  id,
  status,
  options,
  note,
  noteMaxLength,
}: {
  kind: 'booking' | 'contact';
  id: string;
  /** The current case status; left out for a message, which has only the note. */
  status?: string;
  options?: { value: string; label: string }[];
  note: string;
  noteMaxLength: number;
}) {
  const { saveAction, saveTexts, setMessage } = useAdminContext();
  const [statusValue, setStatusValue] = useState(status ?? '');
  const [noteValue, setNoteValue] = useState(note);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setMessage('');
    startTransition(async () => {
      try {
        const result = await saveAction(kind, id, statusValue, noteValue);
        setMessage(result.ok ? saveTexts.saved : saveTexts.failed);
      } catch {
        setMessage(saveTexts.failed);
      }
    });
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      {options && (
        <label className={styles.label}>
          <span>{saveTexts.statusLabel}</span>
          <select
            className={styles.select}
            name="status"
            value={statusValue}
            onChange={(event) => setStatusValue(event.target.value)}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className={styles.label}>
        <span>
          {saveTexts.noteLabel} <span className={styles.hint}>({saveTexts.noteHint})</span>
        </span>
        <textarea
          className={styles.textarea}
          name="note"
          rows={3}
          maxLength={noteMaxLength}
          value={noteValue}
          onChange={(event) => setNoteValue(event.target.value)}
        />
      </label>
      <button
        className={`button-ghost ${styles.button} ${pending ? styles.pending : ''}`}
        type="submit"
        aria-disabled={pending ? 'true' : undefined}
      >
        {pending ? saveTexts.saving : saveTexts.save}
      </button>
    </form>
  );
}
