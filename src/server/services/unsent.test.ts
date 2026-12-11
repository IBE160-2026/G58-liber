import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { listUnsent } from './unsent';

let deps: TestDeps;
const NOW = new Date('2026-12-10T12:00:00.000Z');
const minutesBefore = (minutes: number) => new Date(NOW.getTime() - minutes * 60 * 1000);

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  await deps.close();
});

async function addBooking(
  emailStatus: EmailStatus,
  createdAt: Date,
  sendingSince: Date | null = null,
): Promise<string> {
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
      sendingSince,
      createdAt,
    })
    .returning({ id: booking.id });
  return row.id;
}

async function addMessage(emailStatus: EmailStatus, createdAt: Date): Promise<string> {
  const [row] = await deps.db
    .insert(contactMessage)
    .values({
      submissionId: randomUUID(),
      name: 'Ola Testesen',
      email: 'ola@example.test',
      message: 'Tar du oppdrag i Asker?',
      emailStatus,
      createdAt,
    })
    .returning({ id: contactMessage.id });
  return row.id;
}

describe('listUnsent', () => {
  it('is empty when everything is sent', async () => {
    await addBooking('sent', minutesBefore(60));
    await addMessage('sent', minutesBefore(60));
    expect(await listUnsent(deps.db, NOW)).toEqual([]);
  });

  it('lists pending, failed and stale sending, oldest first, bookings and messages together', async () => {
    const failed = await addBooking('failed', minutesBefore(50));
    const message = await addMessage('pending', minutesBefore(40));
    const stale = await addBooking('sending', minutesBefore(30), minutesBefore(11));
    const pending = await addBooking('pending', minutesBefore(1));
    // Not listed: sent, and sending for only 2 minutes.
    await addBooking('sent', minutesBefore(45));
    await addBooking('sending', minutesBefore(20), minutesBefore(2));

    const rows = await listUnsent(deps.db, NOW);

    expect(rows.map((row) => row.id)).toEqual([failed, message, stale, pending]);
    expect(rows[0]).toEqual({
      type: 'booking',
      id: failed,
      createdAt: minutesBefore(50),
      serviceSlug: 'video',
      emailStatus: 'failed',
    });
    expect(rows[1]).toEqual({
      type: 'contact',
      id: message,
      createdAt: minutesBefore(40),
      serviceSlug: null,
      emailStatus: 'pending',
    });
    expect(rows[2].emailStatus).toBe('sending');
  });

  it('goes by created_at for sending rows without sending_since', async () => {
    const old = await addBooking('sending', minutesBefore(11));
    await addBooking('sending', minutesBefore(2));

    const rows = await listUnsent(deps.db, NOW);

    expect(rows.map((row) => row.id)).toEqual([old]);
  });

  it('returns no personal data', async () => {
    await addBooking('failed', minutesBefore(5));
    await addMessage('failed', minutesBefore(5));

    const rows = await listUnsent(deps.db, NOW);

    for (const row of rows) {
      expect(Object.keys(row).sort()).toEqual([
        'createdAt',
        'emailStatus',
        'id',
        'serviceSlug',
        'type',
      ]);
    }
    const text = JSON.stringify(rows);
    for (const secret of ['Kari', 'Ola', 'example.test', '400 00 001', 'Testveien', 'Asker']) {
      expect(text).not.toContain(secret);
    }
  });
});
