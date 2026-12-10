import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { acquireDbLock, closeDb, DbLockedError, getDb, lockPathFor, releaseDbLock } from './client';

let dir: string;
const savedEnv = { ...process.env };

beforeAll(() => {
  dir = mkdtempSync(path.join(tmpdir(), 'dimmen-lock-'));
});

afterAll(async () => {
  await closeDb();
  process.env = savedEnv;
  rmSync(dir, { recursive: true, force: true });
});

/** The pid of a process that has already stopped. */
function deadPid(): number {
  const child = spawnSync(process.execPath, ['-e', '']);
  return child.pid!;
}

/** A process that is running, and is not this one. */
const livePid = () => process.ppid;

const lockText = (lockPath: string) => readFileSync(lockPath, 'utf8');

describe('database lock', () => {
  it('lies beside the data folder', () => {
    expect(lockPathFor(path.join(dir, 'pglite'))).toBe(path.join(dir, 'pglite.lock'));
  });

  it('is taken with this pid and released again', () => {
    const lockPath = path.join(dir, 'a.lock');
    acquireDbLock(lockPath);
    expect(lockText(lockPath)).toBe(String(process.pid));
    // Taking it again in the same process is fine (hot reload in next dev).
    acquireDbLock(lockPath);
    releaseDbLock(lockPath);
    expect(existsSync(lockPath)).toBe(false);
  });

  it('refuses a lock held by another live process, with a message about npm run dev', () => {
    const lockPath = path.join(dir, 'b.lock');
    writeFileSync(lockPath, String(livePid()));
    expect(() => acquireDbLock(lockPath)).toThrow(DbLockedError);
    expect(() => acquireDbLock(lockPath)).toThrow(/Stopp npm run dev/);
    // Releasing does not remove someone else's lock.
    releaseDbLock(lockPath);
    expect(lockText(lockPath)).toBe(String(livePid()));
  });

  it('takes over a lock left by a process that has stopped', () => {
    const lockPath = path.join(dir, 'c.lock');
    writeFileSync(lockPath, String(deadPid()));
    acquireDbLock(lockPath);
    expect(lockText(lockPath)).toBe(String(process.pid));
    releaseDbLock(lockPath);
  });

  it('takes over an unreadable lock file', () => {
    const lockPath = path.join(dir, 'd.lock');
    writeFileSync(lockPath, 'not a pid');
    acquireDbLock(lockPath);
    expect(lockText(lockPath)).toBe(String(process.pid));
    releaseDbLock(lockPath);
  });

  it('getDb refuses while another process holds it, and closeDb releases it', async () => {
    const dataDir = path.join(dir, 'pglite');
    process.env.DATA_DIR = dataDir;
    process.env.CONTACT_EMAIL ??= 'andreas@example.test';
    process.env.CONTACT_PHONE ??= '+47 400 00 000';
    const lockPath = lockPathFor(dataDir);

    writeFileSync(lockPath, String(livePid()));
    expect(() => getDb()).toThrow(DbLockedError);

    writeFileSync(lockPath, String(deadPid()));
    const db = getDb();
    await db.execute('select 1');
    expect(lockText(lockPath)).toBe(String(process.pid));

    await closeDb();
    expect(existsSync(lockPath)).toBe(false);
  });
});
