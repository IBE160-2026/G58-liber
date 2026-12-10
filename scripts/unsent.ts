// npm run unsent – lists bookings and messages whose e-mail to Andreas has not been sent
// (Story 1.5, FR-36): `pending`, `failed`, or `sending` for more than 10 minutes.
// Prints type, id, time (Europe/Oslo), service and status, never personal data (AD-10).
// Refuses to run while `npm run dev` has the database open.
import { closeDb, getDb } from '@/server/db/client';
import { listUnsent } from '@/server/services/unsent';
import { loadEnv } from './lib/env';
import { failScript } from './lib/fail';
import { formatUnsent } from './lib/format-unsent';

async function main() {
  loadEnv();
  try {
    console.log(formatUnsent(await listUnsent(getDb(), new Date())));
  } finally {
    await closeDb();
  }
}

main().catch(failScript);
