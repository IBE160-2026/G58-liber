import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { confirmBooking } from './confirm-booking';

let deps: TestDeps;
const NOW = new Date('2026-12-10T12:00:00.000Z');

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

async function insertBooking(): Promise<string> {
  const [row] = await deps.db
    .insert(booking)
    .values({
      submissionId: randomUUID(),
      serviceSlug: 'video',
      priceNok: 3000,
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2026-12-20',
      name: 'Kari Testesen',
      email: 'kari@example.test',
      phone: '+47 400 00 001',
      emailStatus: 'sent',
    })
    .returning({ id: booking.id });
  return row.id;
}

const rowOf = async (id: string) =>
  (await deps.db.select().from(booking).where(eq(booking.id, id)))[0];

describe('confirmBooking', () => {
  it('sends the customer a fixed e-mail with the agreed date, and marks the booking', async () => {
    const id = await insertBooking();

    await expect(confirmBooking(deps, id, '2026-12-22', NOW)).resolves.toBe('confirmed');

    expect(deps.email.sent).toHaveLength(1);
    const [mail] = deps.email.sent;
    expect(mail.to).toBe('kari@example.test');
    expect(mail.replyTo).toBe(deps.ownerEmail);
    expect(mail.subject).toContain('Bestillingen er bekreftet');
    expect(mail.text).toContain('Avtalt dato: 22.12.2026');
    expect(mail.text).toContain('Klokkeslett avtaler vi nærmere');
    const row = await rowOf(id);
    expect(row.confirmedDate).toBe('2026-12-22');
    expect(row.confirmedAt).toBeInstanceOf(Date);
  });

  it('sets a new booking to «Avtalt», and does not move one that is already completed', async () => {
    const id = await insertBooking();
    await confirmBooking(deps, id, '2026-12-22', NOW);
    expect((await rowOf(id)).caseStatus).toBe('agreed');

    const other = await insertBooking();
    await deps.db.update(booking).set({ caseStatus: 'completed' }).where(eq(booking.id, other));
    await confirmBooking(deps, other, '2026-12-22', NOW);
    expect((await rowOf(other)).caseStatus).toBe('completed');
  });

  it('leaves the status alone when the e-mail fails', async () => {
    const id = await insertBooking();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    deps.email.fail = true;
    await confirmBooking(deps, id, '2026-12-22', NOW);
    expect((await rowOf(id)).caseStatus).toBe('new');
  });

  it('accepts today as the date', async () => {
    const id = await insertBooking();
    await expect(confirmBooking(deps, id, '2026-12-10', NOW)).resolves.toBe('confirmed');
  });

  it('refuses a date before today: nothing is sent or marked', async () => {
    const id = await insertBooking();

    await expect(confirmBooking(deps, id, '2026-12-09', NOW)).resolves.toBe('invalid-date');

    expect(deps.email.sent).toHaveLength(0);
    expect((await rowOf(id)).confirmedAt).toBeNull();
  });

  it('sends nothing more when the booking is already confirmed, and keeps the first date', async () => {
    const id = await insertBooking();
    await confirmBooking(deps, id, '2026-12-22', NOW);

    await expect(confirmBooking(deps, id, '2026-12-23', NOW)).resolves.toBe('already-confirmed');

    expect(deps.email.sent).toHaveLength(1);
    expect((await rowOf(id)).confirmedDate).toBe('2026-12-22');
  });

  it('sends one e-mail when two presses come at the same time', async () => {
    const id = await insertBooking();

    const outcomes = await Promise.all([
      confirmBooking(deps, id, '2026-12-22', NOW),
      confirmBooking(deps, id, '2026-12-22', NOW),
    ]);

    expect(outcomes.filter((outcome) => outcome === 'confirmed')).toHaveLength(1);
    expect(deps.email.sent).toHaveLength(1);
  });

  it('does not mark the booking when the e-mail fails, so Andreas can try again', async () => {
    const id = await insertBooking();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    deps.email.fail = true;

    await expect(confirmBooking(deps, id, '2026-12-22', NOW)).resolves.toBe('send-failed');

    const row = await rowOf(id);
    expect(row.confirmedAt).toBeNull();
    expect(row.confirmedDate).toBeNull();
    // Only a short code and the id are logged, no personal data (AD-10).
    expect(console.error).toHaveBeenCalledWith('BOOKING_CONFIRM_FAILED', id);

    deps.email.fail = false;
    await expect(confirmBooking(deps, id, '2026-12-22', NOW)).resolves.toBe('confirmed');
  });

  it('says not-found for an id that does not exist', async () => {
    await expect(confirmBooking(deps, randomUUID(), '2026-12-22', NOW)).resolves.toBe('not-found');
    expect(deps.email.sent).toHaveLength(0);
  });
});
