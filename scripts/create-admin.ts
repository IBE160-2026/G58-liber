// npm run create-admin – creates the admin user from ADMIN_EMAIL and ADMIN_PASSWORD.
import { closeDb } from '@/server/db/client';
import { loadEnv } from './lib/env';
import { ensureAdmin, runMigrations } from './lib/tasks';

async function main() {
  loadEnv();
  try {
    await runMigrations();
    await ensureAdmin();
  } finally {
    await closeDb();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
