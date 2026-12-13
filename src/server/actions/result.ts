import 'server-only';

// No 'use server' here (AR-6). Client Components may import these with `import type`.

/** The fixed form field names (AD-8, conventions). */
export type FieldName =
  | 'service'
  | 'address'
  | 'desiredDate'
  | 'name'
  | 'email'
  | 'phone'
  | 'message'
  | 'website'
  | 'startedAt'
  | 'submissionId';

export type ActionError = 'VALIDATION' | 'SPAM' | 'SEND_FAILED' | 'UNAUTHORIZED' | 'TOO_MANY';

/** One Norwegian message per invalid field. */
export type FieldErrors = Partial<Record<FieldName, string>>;

/** What every Server Function returns. Exceptions never reach the browser. */
export type ActionResult =
  | {
      ok: true;
      /** When the owner e-mail was sent, ISO 8601 (UTC). Shown as HH:MM in Europe/Oslo. */
      sentAt: string;
    }
  | {
      ok: false;
      error: ActionError;
      fieldErrors?: FieldErrors;
      /** The submitted values, so the form can be filled in again. */
      values?: Partial<Record<FieldName, string>>;
    };
