import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { createAuth, type Auth } from './config';
import { signInAdmin } from './sign-in';

describe('signInAdmin (Story 5.1)', () => {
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

  const sessionCount = async () => (await deps.db.query.session.findMany()).length;

  it('accepts the admin', async () => {
    await expect(signInAdmin(auth, 'admin@example.test', 'admin-passord-for-test')).resolves.toBe(
      true,
    );
  });

  it('trims spaces around the e-mail', async () => {
    await expect(
      signInAdmin(auth, '  admin@example.test ', 'admin-passord-for-test'),
    ).resolves.toBe(true);
  });

  it('gives the same answer for a wrong password and an unknown e-mail, and makes no session', async () => {
    const before = await sessionCount();
    await expect(signInAdmin(auth, 'admin@example.test', 'feil-passord')).resolves.toBe(false);
    await expect(signInAdmin(auth, 'ukjent@example.test', 'admin-passord-for-test')).resolves.toBe(
      false,
    );
    expect(await sessionCount()).toBe(before);
  });

  it('does not accept a user without the admin role', async () => {
    await expect(signInAdmin(auth, 'user@example.test', 'user-passord-for-test')).resolves.toBe(
      false,
    );
  });

  it.each([
    ['empty e-mail', '', 'admin-passord-for-test'],
    ['empty password', 'admin@example.test', ''],
    ['a malformed e-mail', 'ikke-en-epost', 'admin-passord-for-test'],
    ['missing values', null, undefined],
    ['a very long password', 'admin@example.test', 'x'.repeat(5000)],
  ])('refuses %s', async (_name, email, password) => {
    await expect(signInAdmin(auth, email, password)).resolves.toBe(false);
  });

  it('logs a short code without personal data when something else fails', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const broken = {
      api: {
        signInEmail: async () => {
          throw new Error('database down for admin@example.test');
        },
      },
    } as unknown as Auth;
    await expect(signInAdmin(broken, 'admin@example.test', 'x')).resolves.toBe(false);
    expect(spy).toHaveBeenCalledWith('ADMIN_SIGNIN_FAILED');
    spy.mockRestore();
  });
});
