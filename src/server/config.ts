import 'server-only';
import { z } from 'zod';

// All environment values are read and validated here, nowhere else (AD-11).
// Exceptions: BETTER_AUTH_SECRET and BETTER_AUTH_URL, which Better Auth reads itself.

/** Treats an empty value (`NAME=` in .env) as "not set", so defaults apply. */
const emptyAsUndefined = (value: unknown) => (value === '' ? undefined : value);

const envSchema = z.object({
  DATA_DIR: z.preprocess(emptyAsUndefined, z.string().default('data/pglite')),
  EMAIL_MODE: z.preprocess(emptyAsUndefined, z.enum(['file']).default('file')),
  MAIL_OUT_DIR: z.preprocess(emptyAsUndefined, z.string().default('mail-out')),
  // Only for the Playwright server, never in .env.example: the first send of every
  // e-mail whose text contains this marker fails once (see email/fail-once.ts).
  EMAIL_FAIL_ONCE: z.preprocess(emptyAsUndefined, z.string().min(1).optional()),
  SPAM_MIN_MS: z.preprocess(emptyAsUndefined, z.coerce.number().int().min(0).default(3000)),
  // Sign-in attempts allowed in 15 minutes.
  LOGIN_MAX_ATTEMPTS: z.preprocess(emptyAsUndefined, z.coerce.number().int().min(1).default(5)),
  CONTACT_EMAIL: z.email(),
  CONTACT_PHONE: z.string().trim().min(1),
  // Only needed by `npm run create-admin` / `npm run setup`.
  ADMIN_EMAIL: z.preprocess(emptyAsUndefined, z.email().optional()),
  ADMIN_PASSWORD: z.preprocess(emptyAsUndefined, z.string().min(12).optional()),
});

export type Config = z.infer<typeof envSchema>;

/** Validates an environment object. The error names variables, never their values. */
export function parseConfig(env: Record<string, string | undefined>): Config {
  const result = envSchema.safeParse(env);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `- ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment variables (see .env.example):\n${problems}`);
  }
  return result.data;
}

let cached: Config | undefined;

/** Reads and validates process.env once per process. */
export function getConfig(): Config {
  cached ??= parseConfig(process.env);
  return cached;
}

/** The only way pages get Andreas' contact details (AD-7). */
export function getPublicContact(): { email: string; phone: string } {
  const config = getConfig();
  return { email: config.CONTACT_EMAIL, phone: config.CONTACT_PHONE };
}
