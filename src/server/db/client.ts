import 'server-only';
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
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

/** The lock file beside the data folder: `<DATA_DIR>.lock`, holding the pid of the owner. */
export function lockPathFor(dataDir: string): string {
  return `${path.resolve(dataDir)}.lock`;
}

/** Opening the database failed because another live process has it open. */
export class DbLockedError extends Error {
  constructor(
    readonly pid: number,
    readonly lockPath: string,
  ) {
    super(
      `Databasen er i bruk av en annen prosess (pid ${pid}), som regel npm run dev. ` +
        'Stopp npm run dev (Ctrl+C i terminalen der den kjører) og prøv igjen. ' +
        `Kjører ikke npm run dev, kan du slette låsefila ${path.relative(process.cwd(), lockPath)}.`,
    );
    this.name = 'DbLockedError';
  }
}

function isAlive(pid: number): boolean {
  try {
    // Signal 0 only checks that the process exists.
    process.kill(pid, 0);
    return true;
  } catch (error) {
    // EPERM: it exists, but belongs to someone else.
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

/**
 * Takes the lock file for this process (AD-3: one process per data folder). A lock
 * from a live process throws `DbLockedError`; a lock from a process that has
 * stopped (or from this process) is taken over.
 */
export function acquireDbLock(lockPath: string): void {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      writeFileSync(lockPath, String(process.pid), { flag: 'wx' });
      return;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
    let holder = NaN;
    try {
      holder = Number.parseInt(readFileSync(lockPath, 'utf8'), 10);
    } catch {
      // Removed meanwhile: try again.
      continue;
    }
    if (holder === process.pid) return;
    if (Number.isInteger(holder) && holder > 0 && isAlive(holder)) {
      throw new DbLockedError(holder, lockPath);
    }
    // Left behind by a process that has stopped (or unreadable): remove and try again.
    try {
      unlinkSync(lockPath);
    } catch {
      // Someone else removed it first.
    }
  }
  throw new Error(`Fikk ikke låst databasen (${lockPath}). Prøv igjen.`);
}

/** Removes the lock file, but only if this process holds it. */
export function releaseDbLock(lockPath: string): void {
  try {
    if (Number.parseInt(readFileSync(lockPath, 'utf8'), 10) === process.pid) unlinkSync(lockPath);
  } catch {
    // Already gone.
  }
}

type DbHolder = { client: PGlite; db: Db; lockPath: string };

// One PGlite instance per process (AD-3). Kept on globalThis so hot reload in
// `next dev` does not open a second instance on the same data folder.
const globalForDb = globalThis as typeof globalThis & { __dimmenDb?: DbHolder };

function getHolder(): DbHolder {
  if (!globalForDb.__dimmenDb) {
    const dataDir = path.resolve(getConfig().DATA_DIR);
    mkdirSync(dataDir, { recursive: true });
    // Before PGlite opens the folder: two processes on one folder can damage the data.
    const lockPath = lockPathFor(dataDir);
    acquireDbLock(lockPath);
    process.once('exit', () => releaseDbLock(lockPath));
    let client: PGlite;
    try {
      client = new PGlite(dataDir);
    } catch (error) {
      releaseDbLock(lockPath);
      throw error;
    }
    globalForDb.__dimmenDb = { client, db: createDb(client), lockPath };
  }
  return globalForDb.__dimmenDb;
}

/**
 * The app's database. Opened on first use, not when the module is imported. Throws
 * `DbLockedError` if another process (e.g. `npm run dev`) has it open.
 */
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
    try {
      await holder.client.close();
    } finally {
      releaseDbLock(holder.lockPath);
    }
  }
}
