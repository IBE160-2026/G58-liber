// No `import 'server-only'` needed beyond what config.ts gives: plain logic, no secrets.
import 'server-only';

/** How long an attempt counts. */
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;

/**
 * Counts sign-in attempts in the last 15 minutes. There is one account (the admin), so
 * there is one counter for the whole login: an attacker cannot get around it by changing
 * e-mail or address. The price is that someone else can lock Andreas out for 15 minutes.
 *
 * Kept in memory: a restart clears it, and several servers would each have their own.
 * The app runs as one process (PGlite), so that holds until a host is chosen.
 */
export function createLoginLimiter(maxAttempts: number, now: () => number = Date.now) {
  let attempts: number[] = [];

  return {
    /** Records an attempt and returns `true`, or returns `false` when there are too many. */
    tryAttempt(): boolean {
      const earliest = now() - LOGIN_WINDOW_MS;
      attempts = attempts.filter((time) => time > earliest);
      if (attempts.length >= maxAttempts) return false;
      attempts.push(now());
      return true;
    },
    /** After a successful sign-in. */
    reset(): void {
      attempts = [];
    },
  };
}
