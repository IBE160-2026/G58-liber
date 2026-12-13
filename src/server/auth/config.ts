// No `import 'server-only'` in this file (AD-2 exempts it for tools). It still imports
// db/client, which has `server-only`, so tools that load it must run with
// `--conditions=react-server` (as the npm scripts do with tsx).
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { nextCookies } from 'better-auth/next-js';
import { admin } from 'better-auth/plugins/admin';
import { getConfig } from '@/server/config';
import { getDb, type Db } from '@/server/db/client';
import * as schema from '@/server/db/schema';
import { createLoginLimiter } from './login-limit';

const SIGN_IN_PATH = '/sign-in/email';

type AuthOverrides = {
  /** Only for tests. The app uses BETTER_AUTH_SECRET, which Better Auth reads itself. */
  secret?: string;
  /** Only for tests. The app uses BETTER_AUTH_URL. */
  baseURL?: string;
  /** Sign-in attempts allowed in 15 minutes. The app uses LOGIN_MAX_ATTEMPTS. */
  maxLoginAttempts?: number;
};

/** Better Auth setup (AD-9): e-mail and password, admin plugin, Drizzle adapter. */
export function createAuth(db: Db, { maxLoginAttempts = 5, ...overrides }: AuthOverrides = {}) {
  const limiter = createLoginLimiter(maxLoginAttempts);

  return betterAuth({
    ...overrides,
    database: drizzleAdapter(db, { provider: 'pg', schema }),
    emailAndPassword: {
      enabled: true,
      // The only account is the admin, made with `npm run create-admin`.
      disableSignUp: true,
    },
    advanced: {
      // Primary keys are UUIDs made by the database (gen_random_uuid()).
      database: { generateId: 'uuid' },
    },
    // Better Auth's own rate limit only covers its HTTP route, and the login form calls
    // `auth.api` directly. A hook runs for both.
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === SIGN_IN_PATH && !limiter.tryAttempt()) {
          throw new APIError('TOO_MANY_REQUESTS');
        }
      }),
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path === SIGN_IN_PATH && ctx.context.newSession) limiter.reset();
      }),
    },
    // nextCookies() must be the last plugin.
    plugins: [admin(), nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;

const globalForAuth = globalThis as typeof globalThis & { __dimmenAuth?: Auth };

/**
 * The app's auth instance. Made on first use, so `next build` does not open the
 * database when it loads the route modules.
 */
export function getAuth(): Auth {
  globalForAuth.__dimmenAuth ??= createAuth(getDb(), {
    maxLoginAttempts: getConfig().LOGIN_MAX_ATTEMPTS,
  });
  return globalForAuth.__dimmenAuth;
}
