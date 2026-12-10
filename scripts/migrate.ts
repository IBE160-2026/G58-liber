// npm run db:migrate – applies all migrations to the database in DATA_DIR.
import { closeDb } from '@/server/db/client';
import { loadEnv } from './lib/env';
import { runMigrations } from './lib/tasks';

async function main() {
  loadEnv();
  try {
    await runMigrations();
  } finally {
    await closeDb();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
