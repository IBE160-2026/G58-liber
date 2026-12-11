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
import type { ActionResult, FieldErrors, FieldName } from '@/server/actions/result';
import styles from './action-form.module.css';
import { mailtoHref, telHref } from './contact-links';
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
  /** Sending, or sent (with `afterSuccess="lock"`): fields are `readonly`, choices locked. */
  locked: boolean;
  /** Sent successfully. */
  sent: boolean;
  /** What to fill the fields in with after `ok: false` (also after a reload without JavaScript). */
  values?: Partial<Record<FieldName, string>>;
  /**
   * After `VALIDATION`: one message per invalid field (Story 1.5). A field's message is
   * gone as soon as the browser finds its new value valid.
   */
  fieldErrors?: FieldErrors;
};

/** The texts of the form's button, confirmation and regions. */
export type ActionFormTexts = {
  /** «Send bestilling». */
  submit: string;
  /** «Sender …». */
  pending: string;
  /** «Bestilling sendt kl.», followed by HH:MM. */
  sentPrefix: string;
  /** The line under the confirmation. Only used with `afterSuccess="lock"`. */
  sentNote?: string;
  /** «Ny bestilling»: unlocks and clears the form. Only used with `afterSuccess="lock"`. */
  startOver?: string;
  /** Text in the alert region after `SEND_FAILED` or `SPAM` (never `VALIDATION`). */
  failed: string;
  /** «Ring», before the phone number in the `tel:` link. */
  callLink: string;
  /** «Send e-post til», before the address in the `mailto:` link. */
  emailLink: string;
};

/** Andreas' phone and e-mail, from getPublicContact() in the page (AD-7). */
export type PublicContact = { phone: string; email: string };

/**
 * What happens after a successful send:
 * - `lock`: the confirmation takes the button's place and gets focus; the fields are
 *   locked until «Ny bestilling» (the booking form).
 * - `clear`: the fields are emptied for a new message, the time is shown below the
 *   button and focus stays where it is (the contact form).
 */
export type AfterSuccess = 'lock' | 'clear';

type Context = ActionFormState & {
  afterSuccess: AfterSuccess;
  result: ActionResult | null;
  submissionId: string;
  confirmationRef: RefObject<HTMLDivElement | null>;
  submitRef: RefObject<HTMLButtonElement | null>;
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

/** Empties the fields and restarts the spam timer, so the form can be sent again. */
function clearFields(form: HTMLFormElement) {
  form.reset();
  const startedAt = form.querySelector<HTMLInputElement>('input[name="startedAt"]');
  if (startedAt) startedAt.value = String(Date.now());
}

/**
 * The first invalid field in form order: an element with `aria-invalid="true"`, or a
 * group marked `data-invalid` (radios cannot take aria-invalid), whose checked or
 * first input gets the focus.
 */
function firstInvalidField(form: HTMLFormElement): HTMLElement | null {
  const field = form.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]');
  if (field instanceof HTMLFieldSetElement) {
    return (
      field.querySelector<HTMLElement>('input:checked') ?? field.querySelector<HTMLElement>('input')
    );
  }
  return field;
}

/**
 * The shared form (Story 1.4; the contact form from Story 2.2 reuses it). Posts with
 * `<form action>` through `useActionState`, so it also works without JavaScript
 * (the answer then comes with the reloaded page). With JavaScript:
 * - one send at a time: clicks and Enter while sending, and after success, are ignored;
 * - the fields keep what was typed when the answer is `ok: false`;
 * - after success the fields are locked until «Ny bestilling», or emptied for a new
 *   message (`afterSuccess`).
 *
 * - a request that fails (offline, server down) counts as `SEND_FAILED`;
 * - after `VALIDATION`, focus goes to the first invalid field, and a field's message
 *   disappears once the browser finds the field valid (the server still decides);
 * - after `SEND_FAILED` or `SPAM`, focus goes to the send button.
 *
 * Place the fields as `children` (a function gets the state) and `<ActionFormFooter>`
 * where the button goes. `<SubmissionIdField />` adds the hidden `submissionId`.
 */
export function ActionForm({
  action,
  className,
  formRef: outerFormRef,
  initialSubmissionId = '',
  afterSuccess = 'lock',
  permalink,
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
  afterSuccess?: AfterSuccess;
  /**
   * Where a post without JavaScript goes, e.g. «/#kontaktskjema», so the reloaded page
   * shows the answer instead of its top. Must be a page that renders this form.
   */
  permalink?: string;
  /** Called after «Ny bestilling» has cleared the fields. */
  onStartOver?: () => void;
  /** Called after each answer, e.g. to re-check radios from `values`. */
  onResult?: (result: ActionResult) => void;
  children: ReactNode | ((state: ActionFormState) => ReactNode);
}) {
  // From the server, or made in the browser at the first send if missing; a retry
  // after an error reuses it. «Ny bestilling» (or a successful send with `clear`)
  // makes a new one.
  const [clientSubmissionId, setClientSubmissionId] = useState(initialSubmissionId);
  // The form's `action` attribute: used when JavaScript is off, and its state carries
  // the answer into the reloaded page.
  const [serverState, formAction] = useActionState(action, null, permalink);
  // With JavaScript: the same Server Function, but a failed request becomes an
  // ordinary answer instead of reaching the error boundary.
  const [clientState, dispatch, pending] = useActionState(
    async (previous: ActionResult | null, formData: FormData): Promise<ActionResult> => {
      try {
        const answer = await action(previous, formData);
        // The next message is a new one and needs its own id.
        if (answer.ok && afterSuccess === 'clear') setClientSubmissionId(newSubmissionId());
        return answer;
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
  const confirmationRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  // Blocks a second submit before React has rendered the pending state.
  const busyRef = useRef(false);
  // Fields whose message has been cleared since the answer `clearedFor` came.
  const [cleared, setCleared] = useState<{ for: ActionResult | null; names: FieldName[] }>({
    for: null,
    names: [],
  });

  const result = state !== null && state === dismissed ? null : state;
  const sent = result?.ok === true;
  const locked = pending || (sent && afterSuccess === 'lock');
  const values = result && !result.ok ? result.values : undefined;
  const submissionId = values?.submissionId || clientSubmissionId;
  const fieldErrors = visibleFieldErrors(result, cleared.for === result ? cleared.names : []);

  // A new answer has come: the form may be sent again (unless it is locked).
  useEffect(() => {
    busyRef.current = false;
    if (state) onResult?.(state);
    // Only when a new answer has come.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  // After an answer: success -> the confirmation box (not a live region itself), or
  // with `clear` empty the fields and leave focus alone; field errors -> the first
  // invalid field; other errors -> the send button.
  useEffect(() => {
    if (!result) return;
    if (result.ok) {
      if (afterSuccess === 'lock') confirmationRef.current?.focus();
      else if (formRef.current) clearFields(formRef.current);
    } else if (result.error === 'VALIDATION' && formRef.current) {
      firstInvalidField(formRef.current)?.focus();
    } else submitRef.current?.focus();
    // Only when a new answer has come.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  // After «Ny bestilling»: clear the fields, restart the spam timer and focus the first field.
  useEffect(() => {
    if (startOverCount === 0) return;
    const form = formRef.current;
    if (!form) return;
    clearFields(form);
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

  // A field with a message is valid in the browser again: hide its message.
  function handleFieldEdit(event: FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (!(
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    )) {
      return;
    }
    const name = field.name as FieldName;
    if (!fieldErrors?.[name] || !field.checkValidity()) return;
    setCleared((previous) => {
      const names = previous.for === result ? previous.names : [];
      return { for: result, names: names.includes(name) ? names : [...names, name] };
    });
  }

  function startOver() {
    setDismissed(state);
    // The next send is a new booking with a new id.
    setClientSubmissionId(newSubmissionId());
    setStartOverCount((count) => count + 1);
  }

  const formState: ActionFormState = { pending, locked, sent, values, fieldErrors };

  return (
    <ActionFormContext.Provider
      value={{
        ...formState,
        afterSuccess,
        result,
        submissionId,
        confirmationRef,
        submitRef,
        startOver,
      }}
    >
      <form
        ref={formRef}
        className={className}
        action={formAction}
        onSubmit={handleSubmit}
        onChange={handleFieldEdit}
      >
        {typeof children === 'function' ? children(formState) : children}
      </form>
    </ActionFormContext.Provider>
  );
}

/** The answer's field errors, without those the user has fixed since. */
function visibleFieldErrors(
  result: ActionResult | null,
  cleared: FieldName[],
): FieldErrors | undefined {
  if (!result || result.ok || result.error !== 'VALIDATION' || !result.fieldErrors) {
    return undefined;
  }
  const errors: FieldErrors = { ...result.fieldErrors };
  for (const name of cleared) delete errors[name];
  return errors;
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
 * With `afterSuccess="clear"` the button stays, and the status region shows the time.
 *
 * After `SEND_FAILED` or `SPAM` the alert region shows `texts.failed` and links to
 * call or e-mail Andreas (the same text for both, so the spam check is never revealed).
 * After `VALIDATION` it stays empty: the messages are at the fields.
 */
export function ActionFormFooter({
  texts,
  contact,
  startOverHref,
  rowClassName,
  submitClassName,
  buttonStyle = 'primary',
  children,
}: {
  texts: ActionFormTexts;
  /** Andreas' phone and e-mail for the links after a send error. */
  contact: PublicContact;
  /** Where «Ny bestilling» goes without JavaScript: a fresh, empty form page. */
  startOverHref?: string;
  /** Layout of the row with the button and `children`. */
  rowClassName?: string;
  /** Size of the button; the confirmation pill gets the same. */
  submitClassName?: string;
  /** `ghost` is the outlined button, so a page keeps only one filled button (FR-13). */
  buttonStyle?: 'primary' | 'ghost';
  children?: ReactNode;
}) {
  const { afterSuccess, pending, result, confirmationRef, submitRef, startOver } =
    useActionFormContext();
  const confirmed = result?.ok === true && afterSuccess === 'lock';
  // With `clear` the status text is the confirmation, so it is shown.
  const showStatus = !pending && result?.ok === true && afterSuccess === 'clear';
  const failed = !pending && result !== null && !result.ok && result.error !== 'VALIDATION';
  const tel = telHref(contact.phone);
  const sentTime = result?.ok ? formatOsloTime(result.sentAt) : '';
  const sentLabel = `${texts.sentPrefix} ${sentTime}`;

  let status = '';
  if (pending) status = texts.pending;
  else if (result?.ok) status = confirmed ? `${sentLabel}. ${texts.sentNote}` : `${sentLabel}.`;

  return (
    <div className={styles.footer}>
      <div className={styles.alert} role="alert">
        {failed && (
          <>
            <p>{texts.failed}</p>
            <p className={styles.contact}>
              {tel && (
                <a className={styles.contactLink} href={tel}>
                  {texts.callLink} {contact.phone}
                </a>
              )}
              <a className={styles.contactLink} href={mailtoHref(contact.email)}>
                {texts.emailLink} {contact.email}
              </a>
            </p>
          </>
        )}
      </div>

      <div className={rowClassName}>
        {confirmed ? (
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
              href={startOverHref ?? ''}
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
            ref={submitRef}
            className={`button-${buttonStyle} ${submitClassName ?? ''} ${pending ? styles.pending : ''}`}
            type="submit"
            aria-disabled={pending ? 'true' : undefined}
          >
            {pending ? texts.pending : texts.submit}
          </button>
        )}
        {children}
      </div>

      <p
        className={showStatus ? styles.status : styles.visuallyHidden}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {status}
      </p>
    </div>
  );
}
