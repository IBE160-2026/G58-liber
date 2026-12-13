// npm run delete-old          – lists bookings and messages older than the retention period.
// npm run delete-old:confirm  – deletes them for good.
// Refuses to run while `npm run dev` has the database open.
import { closeDb, getDb } from '@/server/db/client';
import { deleteExpired, listExpired } from '@/server/services/retention';
import { loadEnv } from './lib/env';
import { failScript } from './lib/fail';
import { formatExpired } from './lib/format-expired';

async function main() {
  loadEnv();
  const confirmed = process.argv.includes('--confirm');
  try {
    const run = confirmed ? deleteExpired : listExpired;
    console.log(formatExpired(await run(getDb(), new Date()), confirmed));
  } finally {
    await closeDb();
  }
}

main().catch(failScript);
