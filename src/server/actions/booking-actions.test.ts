import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { submitBooking } from './booking-actions';

// The Server Function with an in-memory database, a fake sender and a fixed SPAM_MIN_MS.
const state = vi.hoisted(() => ({ deps: undefined as unknown, spamMinMs: 0 }));

vi.mock('@/server/deps', () => ({ getDeps: () => state.deps }));
vi.mock('@/server/config', () => ({
  getConfig: () => ({ SPAM_MIN_MS: state.spamMinMs }),
}));

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
  state.deps = deps;
  state.spamMinMs = 0;
});

afterEach(async () => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  await deps.close();
});

const VALID = {
  service: 'video',
  address: 'Testveien 1, 0150 Oslo',
  desiredDate: '2030-06-01',
  name: 'Kari Testesen',
  email: 'kari@example.test',
  phone: '+47 400 00 001',
  website: '',
  startedAt: '',
};

function form(fields: Record<string, string> = {}): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries({ ...VALID, ...fields })) data.append(name, value);
  return data;
}

const rows = () => deps.db.select().from(booking);

async function expectNothingStoredOrSent() {
  expect(await rows()).toHaveLength(0);
  expect(deps.email.sent).toHaveLength(0);
}

describe('submitBooking', () => {
  it('stores and sends a valid booking and answers ok with sentAt', async () => {
    const result = await submitBooking(null, form({ submissionId: randomUUID() }));

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(new Date(result.sentAt).toISOString()).toBe(result.sentAt);
    const [row] = await rows();
    expect(row).toMatchObject({ serviceSlug: 'video', priceNok: 3000, emailStatus: 'sent' });
    expect(deps.email.sent.map((mail) => mail.to)).toEqual([deps.ownerEmail, 'kari@example.test']);
  });

  it('ignores a price sent with the form', async () => {
    await submitBooking(null, form({ service: 'boligfoto', price: '1', priceNok: '1' }));
    const [row] = await rows();
    expect(row.priceNok).toBe(2000);
  });

  it('makes a submissionId on the server when the browser sent none (no JavaScript)', async () => {
    const result = await submitBooking(null, form({ submissionId: '' }));
    expect(result.ok).toBe(true);
    const [row] = await rows();
    expect(row.submissionId).toMatch(/^[0-9a-f-]{36}$/);
  });

  it.each([
    ['an empty address', { address: '   ' }, 'address'],
    ['an empty name', { name: '' }, 'name'],
    ['a bad e-mail', { email: 'kari@' }, 'email'],
    ['a bad phone number', { phone: '12' }, 'phone'],
    ['a date in the past', { desiredDate: '2020-01-01' }, 'desiredDate'],
    ['an unknown service', { service: 'droner' }, 'service'],
  ])('rejects %s with VALIDATION, field errors and values', async (_, fields, field) => {
    const result = await submitBooking(null, form(fields));

    expect(result).toMatchObject({ ok: false, error: 'VALIDATION' });
    if (result.ok) return;
    expect(result.fieldErrors?.[field as keyof typeof result.fieldErrors]).toBeTruthy();
    expect(result.values).toMatchObject({ ...fields });
    expect(result.values).not.toHaveProperty('website');
    await expectNothingStoredOrSent();
  });

  describe('today in Europe/Oslo', () => {
    // 10 December 2026 at 23:30 UTC is 11 December 00:30 in Oslo.
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-12-10T23:30:00Z'));
    });

    it('rejects the UTC date, which is already yesterday in Oslo', async () => {
      const result = await submitBooking(null, form({ desiredDate: '2026-12-10' }));
      expect(result).toMatchObject({ ok: false, error: 'VALIDATION' });
      await expectNothingStoredOrSent();
    });

    it('accepts today in Oslo', async () => {
      const result = await submitBooking(null, form({ desiredDate: '2026-12-11' }));
      expect(result.ok).toBe(true);
    });
  });

  it('answers SPAM and stores nothing when the honeypot is filled in', async () => {
    const result = await submitBooking(null, form({ website: 'https://spam.example' }));
    expect(result).toEqual({ ok: false, error: 'SPAM' });
    await expectNothingStoredOrSent();
  });

  it('answers SPAM and stores nothing when the form was sent too fast', async () => {
    state.spamMinMs = 3000;
    const result = await submitBooking(null, form({ startedAt: String(Date.now() - 500) }));
    expect(result).toEqual({ ok: false, error: 'SPAM' });
    await expectNothingStoredOrSent();
  });

  it('accepts a form that took longer than SPAM_MIN_MS', async () => {
    state.spamMinMs = 3000;
    const result = await submitBooking(null, form({ startedAt: String(Date.now() - 10_000) }));
    expect(result.ok).toBe(true);
  });

  it('answers SEND_FAILED with the values when Andreas cannot be reached', async () => {
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const submissionId = randomUUID();

    const result = await submitBooking(null, form({ submissionId }));

    expect(result).toMatchObject({
      ok: false,
      error: 'SEND_FAILED',
      values: { name: 'Kari Testesen', submissionId },
    });
    const [row] = await rows();
    expect(row.emailStatus).toBe('failed');
    expect(deps.email.sent).toHaveLength(0);
  });

  it('returns the server-made submissionId on failure, so a retry stores no new row', async () => {
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = await submitBooking(null, form());

    expect(result).toMatchObject({ ok: false, error: 'SEND_FAILED' });
    if (result.ok) return;
    const [row] = await rows();
    expect(result.values?.submissionId).toBe(row.submissionId);

    deps.email.fail = false;
    const retry = await submitBooking(null, form({ submissionId: row.submissionId }));
    expect(retry.ok).toBe(true);
    expect(await rows()).toHaveLength(1);
  });

  it('retries with the same submissionId without storing a new row', async () => {
    const submissionId = randomUUID();
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await submitBooking(null, form({ submissionId }));

    deps.email.fail = false;
    const retry = await submitBooking(null, form({ submissionId }));
    const again = await submitBooking(null, form({ submissionId }));

    expect(retry.ok).toBe(true);
    expect(again.ok).toBe(true);
    expect(await rows()).toHaveLength(1);
    expect(deps.email.sent).toHaveLength(2);
  });

  it('never throws to the browser, and logs no personal data', async () => {
    state.deps = {
      ...deps,
      db: {
        insert: () => {
          throw new Error('Database down for Kari Testesen');
        },
      },
    };
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = await submitBooking(null, form());

    expect(result).toMatchObject({ ok: false, error: 'SEND_FAILED' });
    expect(errorLog).toHaveBeenCalledWith('BOOKING_ACTION_FAILED');
    expect(JSON.stringify(errorLog.mock.calls)).not.toMatch(/Kari|Testveien|example\.test/);
  });
});
