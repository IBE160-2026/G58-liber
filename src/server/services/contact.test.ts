import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { contactMessage } from '@/server/db/schema';
import type { EmailMessage } from '@/server/email';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { createContactMessage, type NewContactMessage } from './contact';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

const SENT_AT = new Date('2026-12-11T13:32:00Z');
const now = () => SENT_AT;

function newMessage(overrides: Partial<NewContactMessage> = {}): NewContactMessage {
  return {
    name: 'Ola Testesen',
    email: 'ola@example.test',
    message: 'Tar du oppdrag i Asker?',
    submissionId: randomUUID(),
    ...overrides,
  };
}

const rows = () => deps.db.select().from(contactMessage);
const toOwner = () => deps.email.sent.filter((mail) => mail.to === deps.ownerEmail);
const toCustomer = () => deps.email.sent.filter((mail) => mail.to === 'ola@example.test');

describe('createContactMessage', () => {
  it('stores, sends to Andreas with the customer as Reply-To, then sends a receipt', async () => {
    const outcome = await createContactMessage(deps, newMessage(), now);

    expect(outcome).toMatchObject({ status: 'sent', sentAt: SENT_AT });
    const [row] = await rows();
    expect(row).toMatchObject({ name: 'Ola Testesen', emailStatus: 'sent' });
    // Andreas first, then the customer.
    expect(deps.email.sent.map((mail) => mail.to)).toEqual([deps.ownerEmail, 'ola@example.test']);
    const [owner] = toOwner();
    expect(owner.replyTo).toBe('ola@example.test');
    for (const text of ['Ola Testesen', 'ola@example.test', 'Tar du oppdrag i Asker?']) {
      expect(owner.text).toContain(text);
    }
    const [receipt] = toCustomer();
    expect(receipt.replyTo).toBe(deps.ownerEmail);
    expect(receipt.text).toContain('innen 24 timer');
  });

  it('puts nothing the sender typed in the receipt', async () => {
    await createContactMessage(deps, newMessage({ name: 'Kjøp nå', message: 'reklametekst' }), now);
    const [receipt] = toCustomer();
    expect(`${receipt.subject}\n${receipt.text}`).not.toMatch(/Kjøp nå|reklametekst/);
  });

  it('keeps the row as failed when the e-mail to Andreas fails, with no receipt', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    deps.email.fail = true;

    const outcome = await createContactMessage(deps, newMessage(), now);

    expect(outcome.status).toBe('failed');
    const [row] = await rows();
    expect(row.emailStatus).toBe('failed');
    expect(deps.email.sent).toHaveLength(0);
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/Ola|ola@|Asker/);
  });

  it('a retry with the same submissionId stores no new row and gives one receipt', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const input = newMessage();
    deps.email.fail = true;
    await createContactMessage(deps, input, now);

    deps.email.fail = false;
    const second = await createContactMessage(deps, { ...input, message: 'Rettet tekst' }, now);
    const third = await createContactMessage(deps, { ...input, message: 'Rettet tekst' }, now);

    expect(second.status).toBe('sent');
    expect(third.status).toBe('sent');
    const stored = await rows();
    expect(stored).toHaveLength(1);
    // Corrected while it was still unsent.
    expect(stored[0].message).toBe('Rettet tekst');
    expect(toOwner()).toHaveLength(1);
    expect(toCustomer()).toHaveLength(1);
  });

  it('sends a text that was changed after the first version was sent, and only once', async () => {
    const input = newMessage();
    await createContactMessage(deps, input, now);
    // The answer never reached the browser; the customer adds something and tries again.
    const changed = { ...input, message: 'Tar du oppdrag i Asker? Ring meg på fredag.' };
    const second = await createContactMessage(deps, changed, now);
    const third = await createContactMessage(deps, changed, now);

    expect(second.status).toBe('sent');
    expect(third).toMatchObject({ status: 'sent', id: second.id });
    expect((await rows()).map((row) => row.message).sort()).toEqual(
      [input.message, changed.message].sort(),
    );
    expect(toOwner()).toHaveLength(2);
    expect(toOwner()[1].text).toContain('Ring meg på fredag.');
  });

  it('is still sent when only the receipt fails, and logs a code and the id', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const send = deps.email.send.bind(deps.email);
    deps.email.send = async (mail: EmailMessage) => {
      if (mail.to === 'ola@example.test') throw new Error('Receipt failed');
      await send(mail);
    };

    const outcome = await createContactMessage(deps, newMessage(), now);

    expect(outcome.status).toBe('sent');
    const [row] = await rows();
    expect(row.emailStatus).toBe('sent');
    expect(log).toHaveBeenCalledWith('CUSTOMER_EMAIL_FAILED', row.id);
  });
});
