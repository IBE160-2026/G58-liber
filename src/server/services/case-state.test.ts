import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { booking, contactMessage } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { saveCase } from './case-state';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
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
      desiredDate: '2030-06-01',
      name: 'Kari Testesen',
      email: 'kari@example.test',
      phone: '+47 400 00 001',
      emailStatus: 'sent',
    })
    .returning({ id: booking.id });
  return row.id;
}

async function insertMessage(): Promise<string> {
  const [row] = await deps.db
    .insert(contactMessage)
    .values({
      submissionId: randomUUID(),
      name: 'Ola',
      email: 'ola@example.test',
      message: 'Hei',
      emailStatus: 'sent',
    })
    .returning({ id: contactMessage.id });
  return row.id;
}

const bookingOf = async (id: string) =>
  (await deps.db.select().from(booking).where(eq(booking.id, id)))[0];

describe('saveCase', () => {
  it('starts every booking as «new» with no note', async () => {
    const row = await bookingOf(await insertBooking());
    expect(row.caseStatus).toBe('new');
    expect(row.internalNote).toBeNull();
  });

  it('saves the status and the note of a booking, and leaves the e-mail status alone', async () => {
    const id = await insertBooking();

    await expect(
      saveCase(deps, {
        kind: 'booking',
        id,
        status: 'contacted',
        note: 'Ringte 12.12, tar kontakt.',
      }),
    ).resolves.toBe(true);

    const row = await bookingOf(id);
    expect(row.caseStatus).toBe('contacted');
    expect(row.internalNote).toBe('Ringte 12.12, tar kontakt.');
    expect(row.emailStatus).toBe('sent');
  });

  it('stores an empty or blank note as nothing, and trims the note', async () => {
    const id = await insertBooking();
    await saveCase(deps, { kind: 'booking', id, status: 'new', note: '  \n ' });
    expect((await bookingOf(id)).internalNote).toBeNull();

    await saveCase(deps, { kind: 'booking', id, status: 'new', note: '  hei  ' });
    expect((await bookingOf(id)).internalNote).toBe('hei');
  });

  it('saves the note of a message, and leaves a booking alone', async () => {
    const bookingId = await insertBooking();
    const id = await insertMessage();

    await expect(saveCase(deps, { kind: 'contact', id, note: 'Svart på telefon' })).resolves.toBe(
      true,
    );

    const [row] = await deps.db.select().from(contactMessage).where(eq(contactMessage.id, id));
    expect(row.internalNote).toBe('Svart på telefon');
    expect((await bookingOf(bookingId)).internalNote).toBeNull();
  });

  it('says false for an id that does not exist', async () => {
    await expect(
      saveCase(deps, { kind: 'booking', id: randomUUID(), status: 'new', note: '' }),
    ).resolves.toBe(false);
  });
});
