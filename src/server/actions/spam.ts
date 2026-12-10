import 'server-only';

// Shared spam check for all forms (AD-8). No 'use server' here (AR-6).

export type SpamFields = {
  /** Honeypot. Hidden from people, so a value means a bot filled it in. */
  website?: unknown;
  /** Milliseconds since epoch, set in the browser when the form appeared. */
  startedAt?: unknown;
};

/**
 * True when the submission should be rejected as `SPAM`: the honeypot is filled in,
 * or the form was sent less than `minMs` after it appeared. Without JavaScript
 * `startedAt` is empty, and only the honeypot applies.
 */
export function isSpam(fields: SpamFields, options: { minMs: number; now?: number }): boolean {
  const website = typeof fields.website === 'string' ? fields.website.trim() : '';
  if (website !== '') return true;

  if (options.minMs <= 0) return false;

  const startedAt = typeof fields.startedAt === 'string' ? fields.startedAt.trim() : '';
  if (startedAt === '') return false;

  const started = Number(startedAt);
  if (!Number.isFinite(started)) return true;

  const now = options.now ?? Date.now();
  const elapsed = now - started;
  // A browser clock ahead of the server clock gives a negative time. That is a
  // real person with a wrong clock, not a bot, so it is not treated as spam.
  if (elapsed < 0) return false;
  return elapsed < options.minMs;
}
