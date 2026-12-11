import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getService } from '@/content';
import { booking } from '@/server/db/schema';
import type { EmailMessage } from '@/server/email';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { createBooking, type NewBooking } from './booking';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

const SENT_AT = new Date('2026-12-10T13:32:00Z');
const now = () => SENT_AT;

function newBooking(overrides: Partial<NewBooking> = {}): NewBooking {
  return {
    service: 'video',
    address: 'Testveien 1, 0150 Oslo',
    desiredDate: '2030-06-01',
    name: 'Kari Testesen',
    email: 'kari@example.test',
    phone: '+47 400 00 001',
    submissionId: randomUUID(),
    ...overrides,
  };
}

const rows = () => deps.db.select().from(booking);
const toOwner = () => deps.email.sent.filter((mail) => mail.to === deps.ownerEmail);
const toCustomer = () => deps.email.sent.filter((mail) => mail.to === 'kari@example.test');

describe('createBooking', () => {
  it('stores, sends to Andreas, then confirms to the customer', async () => {
    const outcome = await createBooking(deps, newBooking(), now);

    expect(outcome).toMatchObject({ status: 'sent', sentAt: SENT_AT });
    const [row] = await rows();
    expect(row).toMatchObject({ serviceSlug: 'video', priceNok: 3000, emailStatus: 'sent' });
    expect(row.createdAt).toBeInstanceOf(Date);

    expect(deps.email.sent).toHaveLength(2);
    // Andreas first, then the customer.
    expect(deps.email.sent.map((mail) => mail.to)).toEqual([deps.ownerEmail, 'kari@example.test']);
    const [owner] = toOwner();
    for (const text of [
      'Video',
      '3\u00a0000 kr',
      'Testveien 1, 0150 Oslo',
      '01.06.2030',
      'Kari Testesen',
      'kari@example.test',
      '+47 400 00 001',
    ]) {
      expect(owner.text).toContain(text);
    }
    const [customer] = toCustomer();
    expect(customer.replyTo).toBe(deps.ownerEmail);
    expect(customer.text).toContain('Andreas går gjennom bestillingen');
    expect(customer.text).toContain('Testveien 1, 0150 Oslo');
  });

  it('takes the price from content.json, never from the input', async () => {
    const input = { ...newBooking({ service: 'boligfoto' }), priceNok: 1, price: '1' };
    await createBooking(deps, input as NewBooking, now);
    const [row] = await rows();
    expect(row.priceNok).toBe(getService('boligfoto').priceNok);
    expect(row.priceNok).toBe(2000);
  });

  it('still confirms when the customer e-mail fails, and logs only a code and the id', async () => {
    const send = deps.email.send.bind(deps.email);
    deps.email.send = async (message: EmailMessage) => {
      if (message.to !== deps.ownerEmail) throw new Error('Customer mailbox down');
      await send(message);
    };
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});

    const outcome = await createBooking(deps, newBooking(), now);

    expect(outcome.status).toBe('sent');
    const [row] = await rows();
    expect(row.emailStatus).toBe('sent');
    expect(toOwner()).toHaveLength(1);
    expect(toCustomer()).toHaveLength(0);
    expect(errorLog).toHaveBeenCalledTimes(1);
    expect(errorLog).toHaveBeenCalledWith('CUSTOMER_EMAIL_FAILED', row.id);
  });

  it('keeps the row as failed and sends nothing to the customer when Andreas cannot be reached', async () => {
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const outcome = await createBooking(deps, newBooking(), now);

    expect(outcome.status).toBe('failed');
    const [row] = await rows();
    expect(row.emailStatus).toBe('failed');
    expect(deps.email.sent).toHaveLength(0);
  });

  it('stores no new row for a repeated submissionId and retries the send', async () => {
    const input = newBooking();
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await createBooking(deps, input, now)).status).toBe('failed');

    deps.email.fail = false;
    const retry = await createBooking(deps, input, now);

    expect(retry.status).toBe('sent');
    const all = await rows();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ emailStatus: 'sent', name: 'Kari Testesen' });
    expect(toOwner()).toHaveLength(1);
    expect(toCustomer()).toHaveLength(1);
  });

  it('uses corrections from a retry after a failed send in the row and both e-mails', async () => {
    const input = newBooking({ email: 'kari@feil.test' });
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await createBooking(deps, input, now)).status).toBe('failed');

    deps.email.fail = false;
    const retry = await createBooking(
      deps,
      { ...input, email: 'kari@example.test', service: 'boligfoto' },
      now,
    );

    expect(retry.status).toBe('sent');
    const all = await rows();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({
      email: 'kari@example.test',
      serviceSlug: 'boligfoto',
      priceNok: 2000,
      emailStatus: 'sent',
    });
    const [owner] = toOwner();
    expect(owner.text).toContain('kari@example.test');
    expect(owner.text).not.toContain('kari@feil.test');
    expect(owner.replyTo).toBe('kari@example.test');
    expect(toCustomer()).toHaveLength(1);
    expect(deps.email.sent.some((mail) => mail.to === 'kari@feil.test')).toBe(false);
  });

  it('does not change a sent row when the same submissionId comes again', async () => {
    const input = newBooking();
    await createBooking(deps, input, now);
    await createBooking(deps, { ...input, name: 'Endret Navn' }, now);
    const [row] = await deps.db
      .select()
      .from(booking)
      .where(eq(booking.submissionId, input.submissionId));
    expect(row.name).toBe('Kari Testesen');
  });

  it('sends a booking that was changed after the first version was sent, and only once', async () => {
    const input = newBooking();
    await createBooking(deps, input, now);
    // The answer never reached the browser; the customer picks another date and tries again.
    const changed = { ...input, desiredDate: '2030-06-08' };
    const second = await createBooking(deps, changed, now);
    const third = await createBooking(deps, changed, now);

    expect(second.status).toBe('sent');
    expect(third).toMatchObject({ status: 'sent', id: second.id });
    expect((await rows()).map((row) => row.desiredDate).sort()).toEqual([
      '2030-06-01',
      '2030-06-08',
    ]);
    expect(toOwner()).toHaveLength(2);
    expect(toOwner()[1].text).toContain('08.06.2030');
    expect(toCustomer()).toHaveLength(2);
    expect(toCustomer()[1].text).toContain('08.06.2030');
  });

  it('answers busy, changes nothing and sends nothing while the row is being sent', async () => {
    const input = newBooking();
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await createBooking(deps, input, now);
    await deps.db
      .update(booking)
      .set({ emailStatus: 'sending' })
      .where(eq(booking.submissionId, input.submissionId));
    deps.email.fail = false;

    const outcome = await createBooking(deps, { ...input, name: 'Endret Navn' }, now);

    expect(outcome.status).toBe('busy');
    const [row] = await rows();
    expect(row).toMatchObject({ emailStatus: 'sending', name: 'Kari Testesen' });
    expect(deps.email.sent).toHaveLength(0);
  });

  it('answers sent for a repeat after success, without sending anything again', async () => {
    const input = newBooking();
    const first = await createBooking(deps, input, now);
    const second = await createBooking(deps, input, now);

    expect(first.status).toBe('sent');
    expect(second).toMatchObject({ status: 'sent', id: first.id });
    expect(await rows()).toHaveLength(1);
    // One e-mail to Andreas and at most one confirmation to the customer.
    expect(deps.email.sent).toHaveLength(2);
  });

  it('stores a booking for each distinct submissionId', async () => {
    await createBooking(deps, newBooking(), now);
    await createBooking(deps, newBooking(), now);
    const all = await rows();
    expect(all).toHaveLength(2);
    expect(
      await deps.db.select().from(booking).where(eq(booking.emailStatus, 'sent')),
    ).toHaveLength(2);
  });
});
