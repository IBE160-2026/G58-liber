'use server';

import { randomUUID } from 'node:crypto';
import { getConfig } from '@/server/config';
import { getDeps } from '@/server/deps';
import { createBooking } from '@/server/services/booking';
import type { ActionResult, FieldName } from './result';
import { createBookingSchema, toFieldErrors } from './schemas';
import { isSpam } from './spam';

// Only the Server Function is exported from this file (AR-6).

const BOOKING_FIELDS = [
  'service',
  'address',
  'desiredDate',
  'name',
  'email',
  'phone',
  'website',
  'startedAt',
  'submissionId',
] as const satisfies ReadonlyArray<FieldName>;

/** The fields the form may be filled in again with. Not the spam fields. */
const REFILL_FIELDS = [
  'service',
  'address',
  'desiredDate',
  'name',
  'email',
  'phone',
  'submissionId',
] as const satisfies ReadonlyArray<FieldName>;

type Fields = Partial<Record<(typeof BOOKING_FIELDS)[number], string>>;

/** Only the known field names, and only text values. Anything else (e.g. a price) is ignored. */
function readFields(formData: FormData): Fields {
  const fields: Fields = {};
  for (const name of BOOKING_FIELDS) {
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
 * Sends a booking from /bestill (FR-9 to FR-12). Checks spam and every field on the
 * server, then stores and sends via the booking service (save-then-send, AD-4).
 * Always returns an `ActionResult`; exceptions never reach the browser.
 */
export async function submitBooking(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const fields = readFields(formData);
  try {
    if (isSpam(fields, { minMs: getConfig().SPAM_MIN_MS })) {
      return { ok: false, error: 'SPAM' };
    }

    const parsed = createBookingSchema().safeParse(fields);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'VALIDATION',
        fieldErrors: toFieldErrors(parsed.error),
        values: refillValues(fields),
      };
    }

    // Without JavaScript the browser sends no id, so the server makes one. It goes
    // back in `values`, so a retry from the same page uses the same id.
    const submissionId = parsed.data.submissionId ?? randomUUID();
    fields.submissionId = submissionId;

    const outcome = await createBooking(getDeps(), { ...parsed.data, submissionId });
    if (outcome.status === 'sent') {
      return { ok: true, sentAt: outcome.sentAt.toISOString() };
    }
    return { ok: false, error: 'SEND_FAILED', values: refillValues(fields) };
  } catch {
    // Short code only, no personal data (AD-10).
    console.error('BOOKING_ACTION_FAILED');
    return { ok: false, error: 'SEND_FAILED', values: refillValues(fields) };
  }
}
