import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking, contactMessage } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { confirmBookingAction, markRead, resendEmail, saveCaseAction } from './admin-actions';

// requireAdmin() is replaced by a stand-in that rejects like the real one (a redirect)
// unless the test lets it through. getDeps() hands out the in-memory test dependencies.
const auth = vi.hoisted(() => ({ allowed: false }));
vi.mock('@/server/auth', () => ({
  LOGIN_PATH: '/admin/logg-inn',
  getAuth: vi.fn(),
  requireAdmin: vi.fn(async () => {
    if (!auth.allowed) throw new Error('NEXT_REDIRECT');
    return { id: 'a1', email: 'admin@example.test' };
  }),
}));
const getDeps = vi.hoisted(() => vi.fn());
vi.mock('@/server/deps', () => ({ getDeps }));
const revalidatePath = vi.hoisted(() => vi.fn());
vi.mock('next/cache', () => ({ revalidatePath }));

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
  getDeps.mockReset().mockReturnValue(deps);
  revalidatePath.mockReset();
  auth.allowed = false;
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

async function insertFailedBooking(): Promise<string> {
  const [row] = await deps.db
    .insert(booking)
    .values({
      submissionId: randomUUID(),
      serviceSlug: 'boligfoto',
      priceNok: 2000,
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2030-06-01',
      name: 'Kari Testesen',
      email: 'kari@example.test',
      phone: '40000001',
      emailStatus: 'failed',
    })
    .returning({ id: booking.id });
  return row.id;
}

const statusOf = async (id: string) =>
  (await deps.db.select().from(booking).where(eq(booking.id, id)))[0].emailStatus;

describe('resendEmail', () => {
  it('turns a call without an admin session away: nothing is sent or changed', async () => {
    const id = await insertFailedBooking();

    await expect(resendEmail('booking', id)).rejects.toThrow('NEXT_REDIRECT');

    expect(deps.email.sent).toHaveLength(0);
    expect(await statusOf(id)).toBe('failed');
    expect(getDeps).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it('sends again for an admin, answers ok, and refreshes /admin', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    await expect(resendEmail('booking', id)).resolves.toMatchObject({ ok: true });

    expect(await statusOf(id)).toBe('sent');
    expect(deps.email.sent.map((mail) => mail.to).sort()).toEqual([
      'andreas@example.test',
      'kari@example.test',
    ]);
    expect(revalidatePath).toHaveBeenCalledWith('/admin');
  });

  it('answers SEND_FAILED, never throws, and keeps the row failed when the send fails again', async () => {
    auth.allowed = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const id = await insertFailedBooking();
    deps.email.fail = true;

    await expect(resendEmail('booking', id)).resolves.toEqual({ ok: false, error: 'SEND_FAILED' });

    expect(await statusOf(id)).toBe('failed');
    expect(revalidatePath).toHaveBeenCalledWith('/admin');
  });

  it('answers ok for a row that was already sent, and sends nothing more', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();
    await resendEmail('booking', id);
    deps.email.sent.length = 0;

    await expect(resendEmail('booking', id)).resolves.toMatchObject({ ok: true });
    expect(deps.email.sent).toHaveLength(0);
  });

  it.each([
    ['an unknown kind', 'order', randomUUID()],
    ['an id that is not a UUID', 'booking', "1'; drop table booking; --"],
  ])('refuses %s with VALIDATION and sends nothing', async (_name, kind, id) => {
    auth.allowed = true;
    await expect(resendEmail(kind, id)).resolves.toEqual({ ok: false, error: 'VALIDATION' });
    expect(deps.email.sent).toHaveLength(0);
  });

  it('answers SEND_FAILED for a row that does not exist', async () => {
    auth.allowed = true;
    await expect(resendEmail('contact', randomUUID())).resolves.toEqual({
      ok: false,
      error: 'SEND_FAILED',
    });
  });
});

const readAtOf = async (id: string) =>
  (await deps.db.select().from(booking).where(eq(booking.id, id)))[0].readAt;

describe('markRead', () => {
  it('turns a call without an admin session away: nothing is changed', async () => {
    const id = await insertFailedBooking();

    await expect(markRead('booking', id)).rejects.toThrow('NEXT_REDIRECT');

    expect(await readAtOf(id)).toBeNull();
    expect(getDeps).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it('marks a booking as read, refreshes /admin, and leaves the e-mail status alone', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    await expect(markRead('booking', id)).resolves.toMatchObject({ ok: true });
    expect(await readAtOf(id)).toBeInstanceOf(Date);
    expect(revalidatePath).toHaveBeenCalledWith('/admin');

    // The e-mail status is not touched.
    expect(await statusOf(id)).toBe('failed');
  });

  it('marks a message as read, and leaves a booking with the same kind of id alone', async () => {
    auth.allowed = true;
    const bookingId = await insertFailedBooking();
    const [message] = await deps.db
      .insert(contactMessage)
      .values({
        submissionId: randomUUID(),
        name: 'Ola',
        email: 'ola@example.test',
        message: 'Hei',
      })
      .returning({ id: contactMessage.id });

    await expect(markRead('contact', message.id)).resolves.toMatchObject({ ok: true });

    const [row] = await deps.db
      .select()
      .from(contactMessage)
      .where(eq(contactMessage.id, message.id));
    expect(row.readAt).toBeInstanceOf(Date);
    expect(await readAtOf(bookingId)).toBeNull();
  });

  it('refuses bad input and an id that does not exist', async () => {
    auth.allowed = true;

    await expect(markRead('booking', 'ikke-en-id')).resolves.toMatchObject({
      ok: false,
      error: 'VALIDATION',
    });
    await expect(markRead('annet', randomUUID())).resolves.toMatchObject({
      ok: false,
      error: 'VALIDATION',
    });
    await expect(markRead('booking', randomUUID())).resolves.toMatchObject({
      ok: false,
      error: 'VALIDATION',
    });
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});

describe('confirmBookingAction', () => {
  const inTenDays = () => new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);

  it('turns a call without an admin session away: nothing is sent or changed', async () => {
    const id = await insertFailedBooking();

    await expect(confirmBookingAction(id, inTenDays())).rejects.toThrow('NEXT_REDIRECT');

    expect(deps.email.sent).toHaveLength(0);
    expect(
      (await deps.db.select().from(booking).where(eq(booking.id, id)))[0].confirmedAt,
    ).toBeNull();
    expect(getDeps).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it('confirms for an admin: the customer gets the e-mail and /admin is refreshed', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    await expect(confirmBookingAction(id, inTenDays())).resolves.toMatchObject({ ok: true });

    expect(deps.email.sent.map((mail) => mail.to)).toEqual(['kari@example.test']);
    expect(revalidatePath).toHaveBeenCalledWith('/admin');
  });

  it('answers SEND_FAILED when the e-mail cannot be sent', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    deps.email.fail = true;

    await expect(confirmBookingAction(id, inTenDays())).resolves.toMatchObject({
      ok: false,
      error: 'SEND_FAILED',
    });
  });

  it('refuses a bad id, a bad date and a date in the past', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    for (const [badId, date] of [
      ['ikke-en-id', inTenDays()],
      [id, '22.12.2030'],
      [id, '2020-01-01'],
    ]) {
      await expect(confirmBookingAction(badId, date)).resolves.toMatchObject({
        ok: false,
        error: 'VALIDATION',
      });
    }
    expect(deps.email.sent).toHaveLength(0);
  });
});

describe('saveCaseAction', () => {
  const bookingRowOf = async (id: string) =>
    (await deps.db.select().from(booking).where(eq(booking.id, id)))[0];

  it('turns a call without an admin session away: nothing is changed', async () => {
    const id = await insertFailedBooking();

    await expect(saveCaseAction('booking', id, 'agreed', 'notat')).rejects.toThrow('NEXT_REDIRECT');

    const row = await bookingRowOf(id);
    expect(row.caseStatus).toBe('new');
    expect(row.internalNote).toBeNull();
    expect(getDeps).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it('saves status and note for an admin, and refreshes /admin', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    await expect(
      saveCaseAction('booking', id, 'agreed', 'Avtalt på telefon'),
    ).resolves.toMatchObject({
      ok: true,
    });

    const row = await bookingRowOf(id);
    expect(row.caseStatus).toBe('agreed');
    expect(row.internalNote).toBe('Avtalt på telefon');
    expect(revalidatePath).toHaveBeenCalledWith('/admin');
  });

  it('saves only the note of a message', async () => {
    auth.allowed = true;
    const [message] = await deps.db
      .insert(contactMessage)
      .values({
        submissionId: randomUUID(),
        name: 'Ola',
        email: 'ola@example.test',
        message: 'Hei',
      })
      .returning({ id: contactMessage.id });

    await expect(saveCaseAction('contact', message.id, '', 'Ring tilbake')).resolves.toMatchObject({
      ok: true,
    });

    const [row] = await deps.db
      .select()
      .from(contactMessage)
      .where(eq(contactMessage.id, message.id));
    expect(row.internalNote).toBe('Ring tilbake');
  });

  it('refuses an unknown status, a note that is too long, a bad id and an id that does not exist', async () => {
    auth.allowed = true;
    const id = await insertFailedBooking();

    for (const [kind, badId, status, note] of [
      ['booking', id, 'ferdig', ''],
      ['booking', id, 'new', 'x'.repeat(2001)],
      ['booking', 'ikke-en-id', 'new', ''],
      ['annet', id, 'new', ''],
      ['booking', randomUUID(), 'new', ''],
    ]) {
      await expect(saveCaseAction(kind, badId, status, note)).resolves.toMatchObject({
        ok: false,
        error: 'VALIDATION',
      });
    }
    expect((await bookingRowOf(id)).caseStatus).toBe('new');
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});
