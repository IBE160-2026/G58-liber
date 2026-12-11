'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth, LOGIN_PATH } from '@/server/auth';
import { signInAdmin } from '@/server/auth/sign-in';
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
  const signedIn = await signInAdmin(getAuth(), email, password, await headers());
  // Outside any try: redirect() works by throwing (AR-17).
  if (signedIn) redirect(ADMIN_PATH);
  return {
    ok: false,
    error: 'UNAUTHORIZED',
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
