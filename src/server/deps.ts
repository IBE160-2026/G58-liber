import 'server-only';
import { getConfig } from '@/server/config';
import { getDb, type Db } from '@/server/db/client';
import { getEmailSender, type EmailSender } from '@/server/email';

/**
 * What services get as their first parameter (AD-4, AD-12), so they can be
 * tested with an in-memory database and a fake sender (see test-deps.ts).
 */
export type Deps = {
  db: Db;
  email: EmailSender;
  /** Recipient of bookings and messages: CONTACT_EMAIL (AD-7). */
  ownerEmail: string;
};

/** The real dependencies, for Server Functions and admin readers. */
export function getDeps(): Deps {
  return { db: getDb(), email: getEmailSender(), ownerEmail: getConfig().CONTACT_EMAIL };
}
