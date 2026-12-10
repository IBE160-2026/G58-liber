import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { booking, contactMessage } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { countBookings } from './admin';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  await deps.close();
});

const newBooking = () => ({
  submissionId: randomUUID(),
  serviceSlug: 'boligfoto',
  priceNok: 2000,
  address: 'Testveien 1, 0150 Oslo',
  desiredDate: '2030-06-01',
  name: 'Kari Testesen',
  email: 'kari@example.test',
  phone: '40000001',
});

describe('countBookings', () => {
  it('is 0 for an empty database', async () => {
    await expect(countBookings(deps)).resolves.toBe(0);
  });

  it('counts bookings only, not contact messages', async () => {
    await deps.db.insert(booking).values([newBooking(), newBooking()]);
    await deps.db.insert(contactMessage).values({
      submissionId: randomUUID(),
      name: 'Ola Testesen',
      email: 'ola@example.test',
      message: 'Hei',
    });

    await expect(countBookings(deps)).resolves.toBe(2);
  });
});
