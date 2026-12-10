import 'server-only';
import { z } from 'zod';
import { SERVICE_SLUGS } from '@/content/schema';
import { fieldErrors as messages } from '@/server/messages';
import type { FieldErrors, FieldName } from './result';

// Zod schemas for every form, with the fixed field names (AD-8). No 'use server' here (AR-6).

/** Required text: trimmed, not empty, not longer than `max`. Same message for every problem. */
const requiredText = (message: string, max: number) =>
  z.string({ error: message }).trim().min(1, { error: message }).max(max, { error: message });

const email = z
  .string({ error: messages.email })
  .trim()
  .max(254, { error: messages.email })
  .pipe(z.email({ error: messages.email }));

/** Digits, spaces, +, -, ( and ), with 8 to 15 digits (Norwegian and foreign numbers). */
const phone = z
  .string({ error: messages.phone })
  .trim()
  .refine(
    (value) => {
      if (!/^\+?[0-9\s()-]+$/.test(value)) return false;
      const digits = value.replace(/\D/g, '').length;
      return digits >= 8 && digits <= 15;
    },
    { error: messages.phone },
  );

/** Spam fields, checked separately by spam.ts. */
const spamFields = {
  website: z.string().optional(),
  startedAt: z.string().optional(),
};

/** Made in the browser. Without JavaScript it is missing, and the server makes one. */
const submissionId = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.uuid().optional(),
);

/** Today's date (YYYY-MM-DD) in Europe/Oslo. */
export function todayInOslo(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** The booking schema. `now` is a parameter so tests can fix "today". */
export function createBookingSchema(now: () => Date = () => new Date()) {
  return z.object({
    service: z.enum(SERVICE_SLUGS, { error: messages.service }),
    address: requiredText(messages.address, 200),
    desiredDate: z
      .string({ error: messages.desiredDate })
      .trim()
      .refine((value) => isRealDate(value) && value >= todayInOslo(now()), {
        error: messages.desiredDate,
      }),
    name: requiredText(messages.name, 100),
    email,
    phone,
    ...spamFields,
    submissionId,
  });
}

export const bookingSchema = createBookingSchema();
export type BookingInput = z.infer<typeof bookingSchema>;

export const contactMessageSchema = z.object({
  name: requiredText(messages.name, 100),
  email,
  message: requiredText(messages.message, 2000),
  ...spamFields,
  submissionId,
});
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

/** First message per field, for `ActionResult.fieldErrors`. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const result: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === 'string' && !(field in result)) {
      result[field as FieldName] = issue.message;
    }
  }
  return result;
}
