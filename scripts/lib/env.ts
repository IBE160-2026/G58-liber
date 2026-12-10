import { existsSync } from 'node:fs';

// Scripts run outside Next.js, so they load .env themselves. Values already set in
// the environment win (e.g. DATA_DIR from the Playwright config).
// Validation still happens only in src/server/config.ts.
export function loadEnv(file = '.env'): void {
  if (existsSync(file)) process.loadEnvFile(file);
}
