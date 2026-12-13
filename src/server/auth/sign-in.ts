import 'server-only';
import type { Auth } from './config';

/** Longest password tried. The hashing is slow, so a huge value is refused at once. */
const MAX_PASSWORD_LENGTH = 200;

/**
 * Signs in with e-mail and password. Returns `true` only for a user with the role
 * `admin`; anything else (wrong e-mail, wrong password, another role, a failure) is
 * `false`, so the caller shows one message for all of them (Story 5.1). No session
 * cookie is made on `false` for a wrong e-mail or password.
 *
 * `onBlocked` is called when there have been too many attempts.
 *
 * Uses no Next.js functions: the cookie is set by the `nextCookies()` plugin, which
 * works inside a Server Function. Pass the request headers there.
 */
export async function signInAdmin(
  auth: Auth,
  email: unknown,
  password: unknown,
  headers?: Headers,
  onBlocked?: () => void,
): Promise<boolean> {
  if (typeof email !== 'string' || typeof password !== 'string') return false;
  if (email.trim() === '' || password === '' || password.length > MAX_PASSWORD_LENGTH) {
    return false;
  }
  try {
    const result = await auth.api.signInEmail({
      body: { email: email.trim(), password },
      headers,
    });
    return result.user.role === 'admin';
  } catch (error) {
    // A wrong e-mail or password is an APIError. Anything else is a fault worth a trace,
    // without personal data (AR-18).
    const isRejection = error instanceof Error && error.name === 'APIError';
    if (!isRejection) console.error('ADMIN_SIGNIN_FAILED');
    else if ((error as { status?: unknown }).status === 'TOO_MANY_REQUESTS') onBlocked?.();
    return false;
  }
}
