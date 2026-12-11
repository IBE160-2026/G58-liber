import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { resendOwnerEmail } from './resend';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

async function insertBooking(emailStatus: EmailStatus): Promise<string> {
  const [row] = await deps.db
    .insert(booking)
    .values({
      submissionId: randomUUID(),
      serviceSlug: 'video',
      priceNok: 3000,
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2030-06-01',
      name: 'Kari Testesen',
      email: 'kari@example.test',
      phone: '+47 400 00 001',
      emailStatus,
    })
    .returning({ id: booking.id });
  return row.id;
}

async function insertMessage(emailStatus: EmailStatus): Promise<string> {
  const [row] = await deps.db
    .insert(contactMessage)
    .values({
      submissionId: randomUUID(),
      name: 'Ola Testesen',
      email: 'ola@example.test',
      message: 'Tar du oppdrag i Asker?',
      emailStatus,
    })
    .returning({ id: contactMessage.id });
  return row.id;
}

const statusOf = async (id: string) =>
  (await deps.db.select().from(booking).where(eq(booking.id, id)))[0].emailStatus;

const toOwner = () => deps.email.sent.filter((mail) => mail.to === deps.ownerEmail);
const toCustomer = (address: string) => deps.email.sent.filter((mail) => mail.to === address);

describe('resendOwnerEmail', () => {
  it('sends a failed booking to Andreas, sets it to sent, and gives the customer the confirmation', async () => {
    const id = await insertBooking('failed');

    await expect(resendOwnerEmail(deps, 'booking', id)).resolves.toBe('sent');

    expect(await statusOf(id)).toBe('sent');
    expect(toOwner()).toHaveLength(1);
    expect(toCustomer('kari@example.test')).toHaveLength(1);
  });

  it('also sends a pending booking', async () => {
    const id = await insertBooking('pending');
    await expect(resendOwnerEmail(deps, 'booking', id)).resolves.toBe('sent');
    expect(await statusOf(id)).toBe('sent');
  });

  it('sets failed again, and sends the customer nothing, when the send fails once more', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const id = await insertBooking('failed');
    deps.email.fail = true;

    await expect(resendOwnerEmail(deps, 'booking', id)).resolves.toBe('failed');

    expect(await statusOf(id)).toBe('failed');
    expect(deps.email.sent).toHaveLength(0);
  });

  it('gives the customer the confirmation on the first success after a failure, and only then', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const id = await insertBooking('failed');
    deps.email.fail = true;
    await resendOwnerEmail(deps, 'booking', id);
    deps.email.fail = false;

    await resendOwnerEmail(deps, 'booking', id);
    await resendOwnerEmail(deps, 'booking', id);

    expect(toOwner()).toHaveLength(1);
    expect(toCustomer('kari@example.test')).toHaveLength(1);
  });

  it('sends nothing, to nobody, when the e-mail was already sent', async () => {
    const id = await insertBooking('sent');

    await expect(resendOwnerEmail(deps, 'booking', id)).resolves.toBe('already-sent');

    expect(deps.email.sent).toHaveLength(0);
  });

  it('sends one e-mail to Andreas and one to the customer when two calls run at the same time', async () => {
    const id = await insertBooking('failed');
    deps.email.delayMs = 50;

    const outcomes = await Promise.all([
      resendOwnerEmail(deps, 'booking', id),
      resendOwnerEmail(deps, 'booking', id),
    ]);

    expect([...outcomes].sort()).toEqual(['busy', 'sent']);
    expect(toOwner()).toHaveLength(1);
    expect(toCustomer('kari@example.test')).toHaveLength(1);
  });

  it('works the same way for a contact message', async () => {
    const id = await insertMessage('failed');

    await expect(resendOwnerEmail(deps, 'contact', id)).resolves.toBe('sent');
    await expect(resendOwnerEmail(deps, 'contact', id)).resolves.toBe('already-sent');

    expect(toOwner()).toHaveLength(1);
    expect(toCustomer('ola@example.test')).toHaveLength(1);
  });

  it('reports a row that does not exist and sends nothing', async () => {
    await expect(resendOwnerEmail(deps, 'booking', randomUUID())).resolves.toBe('not-found');
    expect(deps.email.sent).toHaveLength(0);
  });

  it('does not let a failing customer e-mail undo the send to Andreas', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const id = await insertBooking('failed');
    // Fails only for the customer.
    const send = deps.email.send.bind(deps.email);
    deps.email.send = async (message) => {
      if (message.to !== deps.ownerEmail) throw new Error('customer address refused');
      await send(message);
    };

    await expect(resendOwnerEmail(deps, 'booking', id)).resolves.toBe('sent');
    expect(await statusOf(id)).toBe('sent');
  });
});
