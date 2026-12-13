import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { booking, contactMessage } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { deleteExpired, listExpired } from './retention';

// The privacy page promises deletion at the latest 12 months after a job or enquiry is
// closed. The command keeps rows for 11 months, so running it once a month is enough.
let deps: TestDeps;
const NOW = new Date('2027-12-15T12:00:00.000Z');
const OLD = new Date('2027-01-10T12:00:00.000Z'); // more than 11 months before NOW
const RECENT = new Date('2027-01-20T12:00:00.000Z'); // less than 11 months before NOW

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  await deps.close();
});

async function addBooking(createdAt: Date, confirmedDate: string | null = null): Promise<string> {
  const [row] = await deps.db
    .insert(booking)
    .values({
      submissionId: randomUUID(),
      serviceSlug: 'video',
      priceNok: 3000,
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2027-02-01',
      name: 'Kari Testesen',
      email: 'kari@example.test',
      phone: '+47 400 00 001',
      confirmedDate,
      createdAt,
    })
    .returning({ id: booking.id });
  return row.id;
}

async function addMessage(createdAt: Date): Promise<string> {
  const [row] = await deps.db
    .insert(contactMessage)
    .values({
      submissionId: randomUUID(),
      name: 'Ola Testesen',
      email: 'ola@example.test',
      message: 'Tar du oppdrag i Asker?',
      createdAt,
    })
    .returning({ id: contactMessage.id });
  return row.id;
}

const remaining = async () => [
  ...(await deps.db.select({ id: booking.id }).from(booking)),
  ...(await deps.db.select({ id: contactMessage.id }).from(contactMessage)),
];

describe('listExpired', () => {
  it('lists old bookings and messages without deleting them', async () => {
    const oldBooking = await addBooking(OLD);
    const oldMessage = await addMessage(OLD);
    await addBooking(RECENT);
    await addMessage(RECENT);

    const rows = await listExpired(deps.db, NOW);

    expect(rows.map((row) => row.id).sort()).toEqual([oldBooking, oldMessage].sort());
    expect(Object.keys(rows[0]).sort()).toEqual(['createdAt', 'id', 'type']);
    expect(await remaining()).toHaveLength(4);
  });

  it('counts from the confirmed date when the job is later than the booking', async () => {
    await addBooking(OLD, '2027-06-01'); // job done less than 11 months ago
    await addBooking(OLD, '2028-03-01'); // job still to come
    const finishedLongAgo = await addBooking(OLD, '2027-01-12');

    const rows = await listExpired(deps.db, NOW);

    expect(rows.map((row) => row.id)).toEqual([finishedLongAgo]);
  });
});

describe('deleteExpired', () => {
  it('deletes only the expired rows and returns what was deleted', async () => {
    const oldBooking = await addBooking(OLD);
    const oldMessage = await addMessage(OLD);
    const recentBooking = await addBooking(RECENT);
    const recentMessage = await addMessage(RECENT);

    const deleted = await deleteExpired(deps.db, NOW);

    expect(deleted.map((row) => row.id).sort()).toEqual([oldBooking, oldMessage].sort());
    expect((await remaining()).map((row) => row.id).sort()).toEqual(
      [recentBooking, recentMessage].sort(),
    );
  });
});
