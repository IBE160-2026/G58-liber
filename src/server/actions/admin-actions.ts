'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { getAuth, LOGIN_PATH, requireAdmin } from '@/server/auth';
import { signInAdmin } from '@/server/auth/sign-in';
import { caseStatus } from '@/server/db/schema';
import { getDeps } from '@/server/deps';
import { NOTE_MAX_LENGTH } from '@/server/messages';
import { saveCase } from '@/server/services/case-state';
import { confirmBooking } from '@/server/services/confirm-booking';
import { markReadState } from '@/server/services/read-state';
import { resendOwnerEmail } from '@/server/services/resend';
import type { ActionResult } from './result';

// Only Server Functions are exported from this file (AR-6).

const ADMIN_PATH = '/admin';

/**
 * Signs in Andreas (Story 5.1). Works as a plain `<form action>` without JavaScript.
 * A wrong e-mail and a wrong password give the same answer, and no session is made.
 * The e-mail is returned so the form can be filled in again, never the password.
 */
export async function signIn(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const email = formData.get('email');
  const password = formData.get('password');
  let blocked = false;
  const signedIn = await signInAdmin(getAuth(), email, password, await headers(), () => {
    blocked = true;
  });
  // Outside any try: redirect() works by throwing (AR-17).
  if (signedIn) redirect(ADMIN_PATH);
  return {
    ok: false,
    error: blocked ? 'TOO_MANY' : 'UNAUTHORIZED',
    values: typeof email === 'string' ? { email: email.slice(0, 254) } : undefined,
  };
}

/** Ends the session (the cookie is deleted) and goes to the sign-in page. */
export async function signOut(): Promise<void> {
  try {
    await getAuth().api.signOut({ headers: await headers() });
  } catch {
    // No session to end, or it was already gone: the result is the same.
    console.error('ADMIN_SIGNOUT_FAILED');
  }
  redirect(LOGIN_PATH);
}

const resendSchema = z.object({
  kind: z.enum(['booking', 'contact']),
  id: z.uuid(),
});

/**
 * Andreas sends the e-mail about a booking or message again (Story 5.3). `requireAdmin()`
 * comes first and outside any `try` (AR-17), so a call without an admin session is turned
 * away and nothing is sent or changed. A second call at the same time sends nothing more,
 * because `notifyOwner` claims the row. On the first successful send the customer gets the
 * confirmation. `ok: true` means Andreas now has the e-mail (sent now or by an earlier call).
 */
export async function resendEmail(kind: string, id: string): Promise<ActionResult> {
  await requireAdmin();

  const input = resendSchema.safeParse({ kind, id });
  if (!input.success) return { ok: false, error: 'VALIDATION' };

  const outcome = await resendOwnerEmail(getDeps(), input.data.kind, input.data.id);
  // The list shows the new status («Sendt» or «Feilet»).
  revalidatePath(ADMIN_PATH);
  if (outcome === 'sent' || outcome === 'already-sent')
    return { ok: true, sentAt: new Date().toISOString() };
  return { ok: false, error: 'SEND_FAILED' };
}

const readSchema = z.object({
  kind: z.enum(['booking', 'contact']),
  id: z.uuid(),
});

/**
 * Andreas marks a booking or message as read (Story 5.5). There is no way back: a row that
 * is read stays read. `requireAdmin()` comes first and outside any `try` (AR-17), so a call
 * without an admin session changes nothing.
 */
export async function markRead(kind: string, id: string): Promise<ActionResult> {
  await requireAdmin();

  const input = readSchema.safeParse({ kind, id });
  if (!input.success) return { ok: false, error: 'VALIDATION' };

  const found = await markReadState(getDeps(), input.data.kind, input.data.id);
  if (!found) return { ok: false, error: 'VALIDATION' };
  revalidatePath(ADMIN_PATH);
  return { ok: true, sentAt: new Date().toISOString() };
}

const confirmSchema = z.object({
  id: z.uuid(),
  date: z.iso.date(),
});

/**
 * Andreas confirms a booking to the customer with an agreed date (Story 5.6): the customer
 * gets a fixed e-mail and the booking is marked «Bekreftet». `requireAdmin()` comes first
 * and outside any `try` (AR-17). A second press changes and sends nothing more.
 */
export async function confirmBookingAction(id: string, date: string): Promise<ActionResult> {
  await requireAdmin();

  const input = confirmSchema.safeParse({ id, date });
  if (!input.success) return { ok: false, error: 'VALIDATION' };

  const outcome = await confirmBooking(getDeps(), input.data.id, input.data.date);
  revalidatePath(ADMIN_PATH);
  if (outcome === 'confirmed' || outcome === 'already-confirmed')
    return { ok: true, sentAt: new Date().toISOString() };
  if (outcome === 'send-failed') return { ok: false, error: 'SEND_FAILED' };
  return { ok: false, error: 'VALIDATION' };
}

const caseSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('booking'),
    id: z.uuid(),
    status: z.enum(caseStatus.enumValues),
    note: z.string().max(NOTE_MAX_LENGTH),
  }),
  z.object({
    kind: z.literal('contact'),
    id: z.uuid(),
    note: z.string().max(NOTE_MAX_LENGTH),
  }),
]);

/**
 * Andreas saves the case status (bookings only) and his own note (Story 5.7).
 * `requireAdmin()` comes first and outside any `try` (AR-17), so a call without an admin
 * session changes nothing. The note is personal data and is never logged (AD-10).
 */
export async function saveCaseAction(
  kind: string,
  id: string,
  status: string,
  note: string,
): Promise<ActionResult> {
  await requireAdmin();

  const input = caseSchema.safeParse({ kind, id, status, note });
  if (!input.success) return { ok: false, error: 'VALIDATION' };

  const found = await saveCase(getDeps(), input.data);
  if (!found) return { ok: false, error: 'VALIDATION' };
  revalidatePath(ADMIN_PATH);
  return { ok: true, sentAt: new Date().toISOString() };
}
