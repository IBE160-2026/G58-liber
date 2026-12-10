import { DbLockedError } from '@/server/db/client';

/**
 * Ends a script with exit code 1. The lock message (`npm run dev` is running) is
 * meant for ML and is printed alone; other errors get the full details.
 */
export function failScript(error: unknown): never {
  console.error(error instanceof DbLockedError ? error.message : error);
  process.exit(1);
}
