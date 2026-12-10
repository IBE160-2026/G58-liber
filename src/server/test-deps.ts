import 'server-only';
import { PGlite } from '@electric-sql/pglite';
import { createDb, migrate } from '@/server/db/client';
import type { Deps } from '@/server/deps';
import type { EmailMessage, EmailSender } from '@/server/email';

/** E-mail sender for tests: remembers what was sent, and fails when told to. */
export type FakeEmailSender = EmailSender & {
  sent: EmailMessage[];
  /** When true, `send` rejects and nothing is recorded. */
  fail: boolean;
  /** Milliseconds each send waits, to make concurrent calls overlap. */
  delayMs: number;
};

export function createFakeEmailSender(): FakeEmailSender {
  const sender: FakeEmailSender = {
    sent: [],
    fail: false,
    delayMs: 0,
    async send(message) {
      if (sender.delayMs > 0) await new Promise((resolve) => setTimeout(resolve, sender.delayMs));
      if (sender.fail) throw new Error('Fake e-mail failure');
      sender.sent.push(message);
    },
  };
  return sender;
}

export type TestDeps = Deps & { email: FakeEmailSender; close: () => Promise<void> };

/** In-memory PGlite with all migrations applied, and a fake e-mail sender (AD-12). */
export async function createTestDeps(): Promise<TestDeps> {
  const client = new PGlite();
  const db = createDb(client);
  await migrate(db);
  return {
    db,
    email: createFakeEmailSender(),
    ownerEmail: 'andreas@example.test',
    close: () => client.close(),
  };
}
