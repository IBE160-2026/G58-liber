// npm run setup – everything a fresh clone needs after `npm install` (AD-11):
// .env with a random BETTER_AUTH_SECRET, migrations, the admin user and the
// Playwright browser. Safe to run again. `-- --skip-browsers` skips the browser.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { closeDb } from '@/server/db/client';
import { loadEnv } from './lib/env';
import { withSecret } from './lib/secret';
import { ensureAdmin, runMigrations } from './lib/tasks';

const ENV_FILE = '.env';
function ensureEnvFile(): void {
  if (!existsSync(ENV_FILE)) {
    copyFileSync('.env.example', ENV_FILE);
    console.log('Laget .env fra .env.example.');
  }
  const updated = withSecret(readFileSync(ENV_FILE, 'utf8'), () =>
    randomBytes(32).toString('base64url'),
  );
  if (updated !== null) {
    writeFileSync(ENV_FILE, updated, 'utf8');
    console.log('La inn en tilfeldig BETTER_AUTH_SECRET i .env.');
  }
}

function installBrowsers(): void {
  console.log('Installerer nettleseren til Playwright (Chromium) ...');
  const result = spawnSync('npx playwright install chromium', { stdio: 'inherit', shell: true });
  if (result.status !== 0) throw new Error('Kunne ikke installere Playwright-nettleseren.');
}

async function main() {
  ensureEnvFile();
  loadEnv(ENV_FILE);
  try {
    await runMigrations();
    await ensureAdmin();
  } finally {
    await closeDb();
  }
  if (!process.argv.includes('--skip-browsers')) installBrowsers();
  console.log('Ferdig. Start appen med: npm run dev');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
