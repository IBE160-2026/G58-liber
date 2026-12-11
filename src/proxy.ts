import { getSessionCookie } from 'better-auth/cookies';
import { NextResponse, type NextRequest } from 'next/server';

const LOGIN_PATH = '/admin/logg-inn';

/**
 * Sends a request to /admin without a session cookie to the sign-in page (AR-16, AR-17).
 * It only checks that the cookie exists. It is never the only check: every admin page,
 * action and reader calls requireAdmin(), which rejects an invalid or expired cookie.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === LOGIN_PATH) return NextResponse.next();
  if (getSessionCookie(request)) return NextResponse.next();
  return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
}

export const config = {
  matcher: ['/admin/:path*'],
};
