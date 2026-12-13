import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { createAuth, type Auth } from './config';
import { createLoginLimiter, LOGIN_WINDOW_MS } from './login-limit';
import { signInAdmin } from './sign-in';

const EMAIL = 'admin@example.test';
const PASSWORD = 'admin-passord-for-test';

let deps: TestDeps;
let auth: Auth;

beforeAll(async () => {
  deps = await createTestDeps();
  auth = createAuth(deps.db, {
    secret: 'test-secret-that-is-at-least-32-characters-long',
    baseURL: 'http://localhost:3000',
  });
  await auth.api.createUser({
    body: { email: EMAIL, password: PASSWORD, name: 'Admin', role: 'admin' },
  });
});

afterAll(async () => {
  await deps.close();
});

describe('limit on sign-in attempts', () => {
  it('refuses even the right password after five wrong ones', async () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      await expect(signInAdmin(auth, EMAIL, 'feil-passord')).resolves.toBe(false);
    }

    const onBlocked = vi.fn();
    await expect(signInAdmin(auth, EMAIL, PASSWORD, undefined, onBlocked)).resolves.toBe(false);
    expect(onBlocked).toHaveBeenCalledOnce();
  });

  it('covers the HTTP route too', async () => {
    const response = await auth.handler(
      new Request('http://localhost:3000/api/auth/sign-in/email', {
        method: 'POST',
        headers: { 'content-type': 'application/json', origin: 'http://localhost:3000' },
        body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
      }),
    );

    expect(response.status).toBe(429);
  });
});

describe('createLoginLimiter', () => {
  it('allows new attempts when the old ones are more than 15 minutes old', () => {
    let now = 0;
    const limiter = createLoginLimiter(2, () => now);
    expect([limiter.tryAttempt(), limiter.tryAttempt(), limiter.tryAttempt()]).toEqual([
      true,
      true,
      false,
    ]);

    now = LOGIN_WINDOW_MS - 1;
    expect(limiter.tryAttempt()).toBe(false);
    now = LOGIN_WINDOW_MS + 1;
    expect(limiter.tryAttempt()).toBe(true);
  });

  it('starts over after a reset', () => {
    const limiter = createLoginLimiter(1);
    limiter.tryAttempt();
    limiter.reset();

    expect(limiter.tryAttempt()).toBe(true);
  });
});
