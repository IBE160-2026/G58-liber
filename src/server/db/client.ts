import 'server-only';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { drizzle, type PgliteDatabase } from 'drizzle-orm/pglite';
import { migrate as runMigrations } from 'drizzle-orm/pglite/migrator';
import { getConfig } from '@/server/config';
import * as schema from './schema';

export type Db = PgliteDatabase<typeof schema>;

export const MIGRATIONS_DIR = path.join(process.cwd(), 'src', 'server', 'db', 'migrations');

/** Wraps a PGlite client in Drizzle with the project's settings. */
export function createDb(client: PGlite): Db {
  return drizzle({ client, schema, casing: 'snake_case' });
}

type DbHolder = { client: PGlite; db: Db };

// One PGlite instance per process (AD-3). Kept on globalThis so hot reload in
// `next dev` does not open a second instance on the same data folder.
const globalForDb = globalThis as typeof globalThis & { __dimmenDb?: DbHolder };

function getHolder(): DbHolder {
  if (!globalForDb.__dimmenDb) {
    const dataDir = path.resolve(getConfig().DATA_DIR);
    mkdirSync(dataDir, { recursive: true });
    const client = new PGlite(dataDir);
    globalForDb.__dimmenDb = { client, db: createDb(client) };
  }
  return globalForDb.__dimmenDb;
}

/** The app's database. Opened on first use, not when the module is imported. */
export function getDb(): Db {
  return getHolder().db;
}

/** Applies all migrations in src/server/db/migrations. */
export async function migrate(db: Db = getDb()): Promise<void> {
  await runMigrations(db, { migrationsFolder: MIGRATIONS_DIR });
}

/** Closes the database so scripts can exit cleanly with all data written. */
export async function closeDb(): Promise<void> {
  const holder = globalForDb.__dimmenDb;
  if (holder) {
    globalForDb.__dimmenDb = undefined;
    await holder.client.close();
  }
}
