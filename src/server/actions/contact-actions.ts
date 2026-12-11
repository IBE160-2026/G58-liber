'use server';

import { randomUUID } from 'node:crypto';
import { getConfig } from '@/server/config';
import { getDeps } from '@/server/deps';
import { createContactMessage } from '@/server/services/contact';
import type { ActionResult, FieldName } from './result';
import { contactMessageSchema, toFieldErrors } from './schemas';
import { isSpam } from './spam';

// Only the Server Function is exported from this file (AR-6).

const CONTACT_FIELDS = [
  'name',
  'email',
  'message',
  'website',
  'startedAt',
  'submissionId',
] as const satisfies ReadonlyArray<FieldName>;

/** The fields the form may be filled in again with. Not the spam fields. */
const REFILL_FIELDS = [
  'name',
  'email',
  'message',
  'submissionId',
] as const satisfies ReadonlyArray<FieldName>;

type Fields = Partial<Record<(typeof CONTACT_FIELDS)[number], string>>;

/** Only the known field names, and only text values. */
function readFields(formData: FormData): Fields {
  const fields: Fields = {};
  for (const name of CONTACT_FIELDS) {
    const value = formData.get(name);
    if (typeof value === 'string') fields[name] = value;
  }
  return fields;
}

function refillValues(fields: Fields): Partial<Record<FieldName, string>> {
  const values: Partial<Record<FieldName, string>> = {};
  for (const name of REFILL_FIELDS) {
    if (fields[name] !== undefined) values[name] = fields[name];
  }
  return values;
}

/**
 * Sends a message from the contact form in the footer (FR-22). Checks spam and every
 * field on the server, then stores and sends via the contact service (save-then-send,
 * AD-4). Always returns an `ActionResult`; exceptions never reach the browser.
 */
export async function submitContactMessage(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const fields = readFields(formData);
  try {
    if (isSpam(fields, { minMs: getConfig().SPAM_MIN_MS })) {
      return { ok: false, error: 'SPAM', values: refillValues(fields) };
    }

    const parsed = contactMessageSchema.safeParse(fields);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'VALIDATION',
        fieldErrors: toFieldErrors(parsed.error),
        values: refillValues(fields),
      };
    }

    // The footer is on prerendered pages, so the first post has no id from the server;
    // without JavaScript the browser makes none either. It goes back in `values`, so a
    // retry from the same page uses the same id.
    const submissionId = parsed.data.submissionId ?? randomUUID();
    fields.submissionId = submissionId;

    const outcome = await createContactMessage(getDeps(), { ...parsed.data, submissionId });
    if (outcome.status === 'sent') {
      return { ok: true, sentAt: outcome.sentAt.toISOString() };
    }
    return { ok: false, error: 'SEND_FAILED', values: refillValues(fields) };
  } catch {
    // Short code only, no personal data (AD-10).
    console.error('CONTACT_ACTION_FAILED');
    return { ok: false, error: 'SEND_FAILED', values: refillValues(fields) };
  }
}
