import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { getBookings, getMessages, listBookings, listMessages } from './admin';
import { listUnsent } from './unsent';

// The public readers call requireAdmin() first (Story 5.2). Here it is replaced by a
// stand-in that rejects like the real one (a redirect) unless the test lets it through.
const auth = vi.hoisted(() => ({ allowed: false }));
vi.mock('@/server/auth', () => ({
  requireAdmin: vi.fn(async () => {
    if (!auth.allowed) throw new Error('NEXT_REDIRECT');
    return { id: 'a1', email: 'admin@example.test' };
  }),
}));
const getDeps = vi.hoisted(() => vi.fn());
vi.mock('@/server/deps', () => ({ getDeps }));

let deps: TestDeps;
const NOW = new Date('2026-12-10T12:00:00.000Z');
const minutesBefore = (minutes: number) => new Date(NOW.getTime() - minutes * 60 * 1000);

beforeEach(async () => {
  deps = await createTestDeps();
  getDeps.mockReset().mockReturnValue(deps);
  auth.allowed = false;
});

afterEach(async () => {
  await deps.close();
});

async function addBooking(
  name: string,
  createdAt: Date,
  emailStatus: EmailStatus = 'sent',
  sendingSince: Date | null = null,
) {
  await deps.db.insert(booking).values({
    submissionId: randomUUID(),
    serviceSlug: 'boligfoto',
    priceNok: 2000,
    address: 'Testveien 1, 0150 Oslo',
    desiredDate: '2030-06-01',
    name,
    email: 'kari@example.test',
    phone: '40000001',
    emailStatus,
    sendingSince,
    createdAt,
  });
}

async function addMessage(
  name: string,
  createdAt: Date,
  emailStatus: EmailStatus = 'sent',
  sendingSince: Date | null = null,
) {
  await deps.db.insert(contactMessage).values({
    submissionId: randomUUID(),
    name,
    email: 'ola@example.test',
    message: 'Hei',
    emailStatus,
    sendingSince,
    createdAt,
  });
}

describe('getBookings and getMessages', () => {
  it('reject without an admin session and read nothing from the database', async () => {
    await addBooking('Kari', minutesBefore(5));
    await addMessage('Ola', minutesBefore(5));

    await expect(getBookings()).rejects.toThrow('NEXT_REDIRECT');
    await expect(getMessages()).rejects.toThrow('NEXT_REDIRECT');
    // The database was never even asked for: requireAdmin() comes before getDeps().
    expect(getDeps).not.toHaveBeenCalled();
  });

  it('return the rows for an admin', async () => {
    auth.allowed = true;
    await addBooking('Kari', minutesBefore(5));
    await addMessage('Ola', minutesBefore(5));

    await expect(getBookings()).resolves.toMatchObject([{ name: 'Kari' }]);
    await expect(getMessages()).resolves.toMatchObject([{ name: 'Ola' }]);
  });
});

describe('listBookings and listMessages', () => {
  it('are empty for an empty database', async () => {
    await expect(listBookings(deps, NOW)).resolves.toEqual([]);
    await expect(listMessages(deps, NOW)).resolves.toEqual([]);
  });

  it('sort with the newest first', async () => {
    await addBooking('Eldst', minutesBefore(30));
    await addBooking('Nyest', minutesBefore(1));
    await addBooking('Midt', minutesBefore(10));
    await addMessage('Eldst', minutesBefore(30));
    await addMessage('Nyest', minutesBefore(1));
    await addMessage('Midt', minutesBefore(10));

    expect((await listBookings(deps, NOW)).map((row) => row.name)).toEqual([
      'Nyest',
      'Midt',
      'Eldst',
    ]);
    expect((await listMessages(deps, NOW)).map((row) => row.name)).toEqual([
      'Nyest',
      'Midt',
      'Eldst',
    ]);
  });

  it('put rows that are not sent first, and keep newest first inside each group', async () => {
    await addBooking('Sendt ny', minutesBefore(1));
    await addBooking('Feilet gammel', minutesBefore(40), 'failed');
    await addBooking('Sendt gammel', minutesBefore(30));
    await addBooking('Venter ny', minutesBefore(2), 'pending');
    await addMessage('Sendt ny', minutesBefore(1));
    await addMessage('Feilet gammel', minutesBefore(40), 'failed');

    expect((await listBookings(deps, NOW)).map((row) => row.name)).toEqual([
      'Venter ny',
      'Feilet gammel',
      'Sendt ny',
      'Sendt gammel',
    ]);
    expect((await listMessages(deps, NOW)).map((row) => row.name)).toEqual([
      'Feilet gammel',
      'Sendt ny',
    ]);
  });

  it('start every row as unread', async () => {
    await addBooking('Kari', minutesBefore(5));
    await addMessage('Ola', minutesBefore(5));

    expect((await listBookings(deps, NOW))[0].read).toBe(false);
    expect((await listBookings(deps, NOW))[0].confirmedDate).toBeNull();
    expect((await listBookings(deps, NOW))[0]).toMatchObject({
      caseStatus: 'new',
      internalNote: '',
    });
    expect((await listMessages(deps, NOW))[0].internalNote).toBe('');
    expect((await listMessages(deps, NOW))[0].read).toBe(false);
  });

  it('give a booking every field Andreas needs, and keep bookings and messages apart', async () => {
    await addBooking('Kari', minutesBefore(5));
    await addMessage('Ola', minutesBefore(5));

    const [row] = await listBookings(deps, NOW);
    expect(row).toMatchObject({
      serviceSlug: 'boligfoto',
      priceNok: 2000,
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2030-06-01',
      name: 'Kari',
      email: 'kari@example.test',
      phone: '40000001',
      emailStatus: 'sent',
    });
    const [message] = await listMessages(deps, NOW);
    expect(message).toMatchObject({ name: 'Ola', email: 'ola@example.test', message: 'Hei' });
  });

  it('mark exactly the rows that `npm run unsent` lists', async () => {
    // One of each kind of row, in both tables.
    for (const add of [addBooking, addMessage]) {
      await add('sent', minutesBefore(60), 'sent');
      await add('pending', minutesBefore(60), 'pending');
      await add('failed', minutesBefore(60), 'failed');
      await add('sending-fresh', minutesBefore(60), 'sending', minutesBefore(2));
      await add('sending-stale', minutesBefore(60), 'sending', minutesBefore(20));
      // No sending_since: counted from created_at.
      await add('sending-no-claim-old', minutesBefore(20), 'sending', null);
      await add('sending-no-claim-new', minutesBefore(2), 'sending', null);
    }

    const flagged = [...(await listBookings(deps, NOW)), ...(await listMessages(deps, NOW))]
      .filter((row) => row.unsent)
      .map((row) => row.id)
      .sort();
    const listed = (await listUnsent(deps.db, NOW)).map((row) => row.id).sort();

    expect(flagged).toEqual(listed);
    expect(flagged).toHaveLength(8);
  });
});
