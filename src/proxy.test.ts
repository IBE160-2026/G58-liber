import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { config, proxy } from './proxy';

const request = (path: string, cookie?: string) =>
  new NextRequest(`http://localhost:3000${path}`, cookie ? { headers: { cookie } } : undefined);

describe('proxy (/admin)', () => {
  it('only runs for /admin', () => {
    expect(config.matcher).toEqual(['/admin/:path*']);
  });

  it('sends a request without a session cookie to the sign-in page', () => {
    const response = proxy(request('/admin'));
    expect(response.status).toBe(307);
    expect(new URL(response.headers.get('location') ?? '').pathname).toBe('/admin/logg-inn');
  });

  it('lets a request with a session cookie through (requireAdmin decides the rest)', () => {
    const response = proxy(request('/admin', 'better-auth.session_token=abc'));
    expect(response.headers.get('location')).toBeNull();
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('also accepts the secure cookie name', () => {
    const response = proxy(request('/admin', '__Secure-better-auth.session_token=abc'));
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('always lets the sign-in page through, so there is no redirect loop', () => {
    const response = proxy(request('/admin/logg-inn'));
    expect(response.headers.get('location')).toBeNull();
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });
});
