import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth } from './config';

export { getAuth } from './config';

export const LOGIN_PATH = '/admin/logg-inn';

/** The parts of a Better Auth session that the access check needs. */
export type SessionInfo = {
  user: { id: string; email: string; role?: string | null };
} | null;

export type SessionLookup = () => Promise<SessionInfo>;

export type AdminUser = { id: string; email: string };

/** Reads the session for the current request from its cookies. */
const lookupRequestSession: SessionLookup = async () =>
  getAuth().api.getSession({ headers: await headers() });

/** The admin user, or null when there is no session or the user is not an admin. */
export async function getAdmin(
  lookup: SessionLookup = lookupRequestSession,
): Promise<AdminUser | null> {
  const session = await lookup();
  if (!session || session.user.role !== 'admin') return null;
  return { id: session.user.id, email: session.user.email };
}

/**
 * Call first in every admin page, admin action and admin reader (AD-9).
 * Redirects to the login page when there is no session or the user is not an admin.
 * In Server Functions, call it before any `try`, so the redirect is not caught (AR-17).
 */
export async function requireAdmin(
  lookup: SessionLookup = lookupRequestSession,
): Promise<AdminUser> {
  const user = await getAdmin(lookup);
  if (!user) redirect(LOGIN_PATH);
  return user;
}
