// No `import 'server-only'` in this file (AD-2 exempts it for tools). It still imports
// db/client, which has `server-only`, so tools that load it must run with
// `--conditions=react-server` (as the npm scripts do with tsx).
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { admin } from 'better-auth/plugins/admin';
import { getDb, type Db } from '@/server/db/client';
import * as schema from '@/server/db/schema';

type AuthOverrides = {
  /** Only for tests. The app uses BETTER_AUTH_SECRET, which Better Auth reads itself. */
  secret?: string;
  /** Only for tests. The app uses BETTER_AUTH_URL. */
  baseURL?: string;
};

/** Better Auth setup (AD-9): e-mail and password, admin plugin, Drizzle adapter. */
export function createAuth(db: Db, overrides: AuthOverrides = {}) {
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
  globalForAuth.__dimmenAuth ??= createAuth(getDb());
  return globalForAuth.__dimmenAuth;
}
