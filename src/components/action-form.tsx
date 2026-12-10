'use client';

import {
  createContext,
  startTransition,
  useActionState,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import Link from 'next/link';
import type { ActionResult, FieldName } from '@/server/actions/result';
import styles from './action-form.module.css';
import { formatOsloTime } from './oslo-time';

/** A Server Function as `useActionState` calls it. */
export type FormAction = (
  previous: ActionResult | null,
  formData: FormData,
) => Promise<ActionResult>;

/** What the fields need to know about the form. */
export type ActionFormState = {
  /** The answer is on its way. */
  pending: boolean;
  /** Sending, or sent: text fields are `readonly` and choices are locked. */
  locked: boolean;
  /** Sent successfully. */
  sent: boolean;
  /** What to fill the fields in with after `ok: false` (also after a reload without JavaScript). */
  values?: Partial<Record<FieldName, string>>;
};

/** The texts of the form's button, confirmation and regions. */
export type ActionFormTexts = {
  /** «Send bestilling». */
  submit: string;
  /** «Sender …». */
  pending: string;
  /** «Bestilling sendt kl.», followed by HH:MM. */
  sentPrefix: string;
  /** The line under the confirmation. */
  sentNote: string;
  /** «Ny bestilling»: unlocks and clears the form. */
  startOver: string;
  /** General text in the alert region when the answer is `ok: false`. */
  failed: string;
};

type Context = ActionFormState & {
  result: ActionResult | null;
  submissionId: string;
  confirmationRef: RefObject<HTMLDivElement | null>;
  startOver: () => void;
};

const ActionFormContext = createContext<Context | null>(null);

function useActionFormContext(): Context {
  const context = useContext(ActionFormContext);
  if (!context) throw new Error('Use inside <ActionForm>');
  return context;
}

function newSubmissionId(): string {
  // Without randomUUID (not a secure context) the field stays empty and the server makes one.
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : '';
}

/** The first field to put focus on after «Ny bestilling»: the chosen radio, or the first field. */
function firstField(form: HTMLFormElement): HTMLElement | null {
  return form.querySelector<HTMLElement>(
    'input[type="radio"]:checked, input:not([type="hidden"]):not([type="radio"]):not([tabindex="-1"]), textarea, select',
  );
}

/**
 * The shared form (Story 1.4; the contact form in Epic 2 reuses it). Posts with
 * `<form action>` through `useActionState`, so it also works without JavaScript
 * (the answer then comes with the reloaded page). With JavaScript:
 * - one send at a time: clicks and Enter while sending, and after success, are ignored;
 * - the fields keep what was typed when the answer is `ok: false`;
 * - after success the fields are locked until «Ny bestilling».
 *
 * - a request that fails (offline, server down) counts as `SEND_FAILED`.
 *
 * Place the fields as `children` (a function gets the state) and `<ActionFormFooter>`
 * where the button goes. `<SubmissionIdField />` adds the hidden `submissionId`.
 */
export function ActionForm({
  action,
  className,
  formRef: outerFormRef,
  initialSubmissionId = '',
  onStartOver,
  onResult,
  children,
}: {
  action: FormAction;
  className?: string;
  formRef?: RefObject<HTMLFormElement | null>;
  /**
   * Made by the server for each page request, so posts without JavaScript (a double
   * submit, a reload) carry the same id. Kept until «Ny bestilling».
   */
  initialSubmissionId?: string;
  /** Called after «Ny bestilling» has cleared the fields. */
  onStartOver?: () => void;
  /** Called after each answer, e.g. to re-check radios from `values`. */
  onResult?: (result: ActionResult) => void;
  children: ReactNode | ((state: ActionFormState) => ReactNode);
}) {
  // The form's `action` attribute: used when JavaScript is off, and its state carries
  // the answer into the reloaded page.
  const [serverState, formAction] = useActionState(action, null);
  // With JavaScript: the same Server Function, but a failed request becomes an
  // ordinary answer instead of reaching the error boundary.
  const [clientState, dispatch, pending] = useActionState(
    async (previous: ActionResult | null, formData: FormData): Promise<ActionResult> => {
      try {
        return await action(previous, formData);
      } catch {
        return { ok: false, error: 'SEND_FAILED' };
      }
    },
    null,
  );
  const state = clientState ?? serverState;
  // «Ny bestilling» hides the last answer; useActionState itself cannot be reset.
  const [dismissed, setDismissed] = useState<ActionResult | null>(null);
  const [startOverCount, setStartOverCount] = useState(0);
  const innerFormRef = useRef<HTMLFormElement>(null);
  const formRef = outerFormRef ?? innerFormRef;
  // From the server, or made in the browser at the first send if missing; a retry
  // after an error reuses it. «Ny bestilling» makes a new one.
  const [clientSubmissionId, setClientSubmissionId] = useState(initialSubmissionId);
  const confirmationRef = useRef<HTMLDivElement>(null);
  // Blocks a second submit before React has rendered the pending state.
  const busyRef = useRef(false);

  const result = state !== null && state === dismissed ? null : state;
  const sent = result?.ok === true;
  const locked = pending || sent;
  const values = result && !result.ok ? result.values : undefined;
  const submissionId = values?.submissionId || clientSubmissionId;

  // A new answer has come: the form may be sent again (unless it is locked).
  useEffect(() => {
    busyRef.current = false;
    if (state) onResult?.(state);
    // Only when a new answer has come.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  // After success: focus to the confirmation box (not a live region itself).
  useEffect(() => {
    if (result?.ok) confirmationRef.current?.focus();
  }, [result]);

  // After «Ny bestilling»: clear the fields, restart the spam timer and focus the first field.
  useEffect(() => {
    if (startOverCount === 0) return;
    const form = formRef.current;
    if (!form) return;
    form.reset();
    const startedAt = form.querySelector<HTMLInputElement>('input[name="startedAt"]');
    if (startedAt) startedAt.value = String(Date.now());
    onStartOver?.();
    firstField(form)?.focus();
    // Only when «Ny bestilling» was pressed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startOverCount]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Dispatch by hand, so React does not reset the fields when the answer comes
    // (they must be kept after an error). The browser's required-check has already run.
    event.preventDefault();
    if (busyRef.current || locked) return;
    busyRef.current = true;
    const formData = new FormData(event.currentTarget);
    let id = formData.get('submissionId');
    if (typeof id !== 'string' || id === '') {
      id = newSubmissionId();
      formData.set('submissionId', id);
    }
    setClientSubmissionId(id);
    startTransition(() => dispatch(formData));
  }

  function startOver() {
    setDismissed(state);
    // The next send is a new booking with a new id.
    setClientSubmissionId(newSubmissionId());
    setStartOverCount((count) => count + 1);
  }

  const formState: ActionFormState = { pending, locked, sent, values };

  return (
    <ActionFormContext.Provider
      value={{ ...formState, result, submissionId, confirmationRef, startOver }}
    >
      <form ref={formRef} className={className} action={formAction} onSubmit={handleSubmit}>
        {typeof children === 'function' ? children(formState) : children}
      </form>
    </ActionFormContext.Provider>
  );
}

/**
 * The hidden `submissionId` (AD-4): from the page request, kept for retries. If it is
 * missing, the browser makes one at the first send, or else the Server Function does.
 */
export function SubmissionIdField() {
  const { submissionId } = useActionFormContext();
  return <input type="hidden" name="submissionId" value={submissionId} readOnly />;
}

function CheckIcon() {
  return (
    <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Alert region, send button (or the confirmation in its place) and status region.
 * Both regions exist, empty, from page load; only their text changes (EXPERIENCE,
 * Statusmeldinger). `children` comes after the button, e.g. the privacy link.
 */
export function ActionFormFooter({
  texts,
  startOverHref,
  rowClassName,
  submitClassName,
  children,
}: {
  texts: ActionFormTexts;
  /** Where «Ny bestilling» goes without JavaScript: a fresh, empty form page. */
  startOverHref: string;
  /** Layout of the row with the button and `children`. */
  rowClassName?: string;
  /** Size of the button; the confirmation pill gets the same. */
  submitClassName?: string;
  children?: ReactNode;
}) {
  const { pending, result, confirmationRef, startOver } = useActionFormContext();
  const sentTime = result?.ok ? formatOsloTime(result.sentAt) : '';
  const sentLabel = `${texts.sentPrefix} ${sentTime}`;

  let status = '';
  if (pending) status = texts.pending;
  else if (result?.ok) status = `${sentLabel}. ${texts.sentNote}`;

  return (
    <div className={styles.footer}>
      <div className={styles.alert} role="alert">
        {!pending && result && !result.ok ? texts.failed : ''}
      </div>

      <div className={rowClassName}>
        {result?.ok ? (
          <div
            ref={confirmationRef}
            className={styles.confirmation}
            tabIndex={-1}
            data-confirmation=""
          >
            <p className={`button-primary ${styles.pill} ${submitClassName ?? ''}`}>
              <CheckIcon />
              {sentLabel}
            </p>
            <p className={styles.note}>{texts.sentNote}</p>
            <Link
              className={styles.startOver}
              href={startOverHref}
              onClick={(event) => {
                // With JavaScript: reset here instead of loading the page again.
                event.preventDefault();
                startOver();
              }}
            >
              {texts.startOver}
            </Link>
          </div>
        ) : (
          <button
            className={`button-primary ${submitClassName ?? ''} ${pending ? styles.pending : ''}`}
            type="submit"
            aria-disabled={pending ? 'true' : undefined}
          >
            {pending ? texts.pending : texts.submit}
          </button>
        )}
        {children}
      </div>

      <p className={styles.visuallyHidden} role="status" aria-live="polite" aria-atomic="true">
        {status}
      </p>
    </div>
  );
}
