import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { createAuth, type Auth } from './config';
import { LOGIN_PATH, requireAdmin, type SessionLookup } from './index';

/** requireAdmin() rejects by throwing Next.js' redirect error to the login page. */
async function expectRedirectToLogin(promise: Promise<unknown>) {
  await expect(promise).rejects.toMatchObject({
    digest: expect.stringContaining(`;${LOGIN_PATH};`),
  });
}

describe('requireAdmin', () => {
  it('rejects a request without a session', async () => {
    await expectRedirectToLogin(requireAdmin(async () => null));
  });

  it('rejects a user without the admin role', async () => {
    const lookup: SessionLookup = async () => ({
      user: { id: 'u1', email: 'user@example.test', role: 'user' },
    });
    await expectRedirectToLogin(requireAdmin(lookup));
  });

  it('rejects a user with no role at all', async () => {
    await expectRedirectToLogin(
      requireAdmin(async () => ({ user: { id: 'u1', email: 'user@example.test', role: null } })),
    );
  });

  it('accepts an admin', async () => {
    await expect(
      requireAdmin(async () => ({
        user: { id: 'a1', email: 'admin@example.test', role: 'admin' },
      })),
    ).resolves.toEqual({ id: 'a1', email: 'admin@example.test' });
  });
});

// The Better Auth spike (AD-17): sign-in against PGlite, in memory, without a network.
describe('Better Auth against PGlite', () => {
  let deps: TestDeps;
  let auth: Auth;

  beforeAll(async () => {
    deps = await createTestDeps();
    auth = createAuth(deps.db, {
      secret: 'test-secret-that-is-at-least-32-characters-long',
      baseURL: 'http://localhost:3000',
    });
    await auth.api.createUser({
      body: {
        email: 'admin@example.test',
        password: 'admin-passord-for-test',
        name: 'Admin',
        role: 'admin',
      },
    });
    await auth.api.createUser({
      body: {
        email: 'user@example.test',
        password: 'user-passord-for-test',
        name: 'User',
        role: 'user',
      },
    });
  });

  afterAll(async () => {
    await deps.close();
  });

  async function signIn(email: string, password: string): Promise<SessionLookup> {
    const { headers } = await auth.api.signInEmail({
      body: { email, password },
      returnHeaders: true,
    });
    const cookie = headers
      .getSetCookie()
      .map((setCookie) => setCookie.split(';')[0])
      .join('; ');
    expect(cookie).toContain('session_token');
    return () => auth.api.getSession({ headers: new Headers({ cookie }) });
  }

  it('gives the admin a session that requireAdmin accepts', async () => {
    const lookup = await signIn('admin@example.test', 'admin-passord-for-test');
    const admin = await requireAdmin(lookup);
    expect(admin.email).toBe('admin@example.test');
    expect(admin.id).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('rejects a signed-in user without the admin role', async () => {
    const lookup = await signIn('user@example.test', 'user-passord-for-test');
    await expectRedirectToLogin(requireAdmin(lookup));
  });

  it('rejects a wrong password', async () => {
    await expect(
      auth.api.signInEmail({ body: { email: 'admin@example.test', password: 'feil-passord' } }),
    ).rejects.toThrow();
  });

  it('does not allow anyone to sign up', async () => {
    await expect(
      auth.api.signUpEmail({
        body: { email: 'new@example.test', password: 'nytt-passord-for-test', name: 'New' },
      }),
    ).rejects.toThrow();
  });
});
