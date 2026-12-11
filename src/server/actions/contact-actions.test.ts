import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { contactMessage } from '@/server/db/schema';
import { fieldErrors as messages } from '@/server/messages';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { submitContactMessage } from './contact-actions';
import { MESSAGE_MAX_LENGTH } from './schemas';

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
  vi.restoreAllMocks();
  await deps.close();
});

const VALID = {
  name: 'Ola Testesen',
  email: 'ola@example.test',
  message: 'Tar du oppdrag i Asker?',
  website: '',
  startedAt: '',
};

function form(fields: Record<string, string> = {}): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries({ ...VALID, ...fields })) data.append(name, value);
  return data;
}

const rows = () => deps.db.select().from(contactMessage);

async function expectNothingStoredOrSent() {
  expect(await rows()).toHaveLength(0);
  expect(deps.email.sent).toHaveLength(0);
}

describe('submitContactMessage', () => {
  it('stores and sends a valid message and answers ok with sentAt', async () => {
    const result = await submitContactMessage(null, form({ submissionId: randomUUID() }));

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(new Date(result.sentAt).toISOString()).toBe(result.sentAt);
    const [row] = await rows();
    expect(row).toMatchObject({ message: 'Tar du oppdrag i Asker?', emailStatus: 'sent' });
    expect(deps.email.sent.map((mail) => mail.to)).toEqual([deps.ownerEmail, 'ola@example.test']);
  });

  it('makes a submissionId when the browser sends none (empty hidden field)', async () => {
    await submitContactMessage(null, form({ submissionId: '' }));
    await submitContactMessage(null, form({ submissionId: '' }));
    const ids = (await rows()).map((row) => row.submissionId);
    expect(ids).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
  });

  it('answers VALIDATION with one message per empty field, and keeps the text', async () => {
    const result = await submitContactMessage(
      null,
      form({ name: '  ', email: 'ola@', message: '' }),
    );

    expect(result).toMatchObject({
      ok: false,
      error: 'VALIDATION',
      fieldErrors: { name: messages.name, email: messages.email, message: messages.message },
      values: { email: 'ola@' },
    });
    expect(messages.message).toBe('Skriv inn meldingen din.');
    await expectNothingStoredOrSent();
  });

  it('counts a line break as one character, like the textarea does', async () => {
    const lines = `${'a'.repeat(MESSAGE_MAX_LENGTH - 2)}\r\nb`;
    const result = await submitContactMessage(null, form({ message: lines }));
    expect(result.ok).toBe(true);
    const [row] = await rows();
    expect(row.message).toHaveLength(MESSAGE_MAX_LENGTH);
  });

  it('rejects a message that is too long', async () => {
    const result = await submitContactMessage(
      null,
      form({ message: 'a'.repeat(MESSAGE_MAX_LENGTH + 1) }),
    );
    expect(result).toMatchObject({ ok: false, error: 'VALIDATION' });
    await expectNothingStoredOrSent();
  });

  it('answers SPAM when the honeypot is filled in, and stores nothing', async () => {
    const result = await submitContactMessage(null, form({ website: 'http://spam.example' }));
    expect(result).toMatchObject({ ok: false, error: 'SPAM' });
    expect(JSON.stringify(result)).not.toContain('spam.example');
    await expectNothingStoredOrSent();
  });

  it('answers SPAM when sent faster than SPAM_MIN_MS', async () => {
    state.spamMinMs = 3000;
    const result = await submitContactMessage(null, form({ startedAt: String(Date.now()) }));
    expect(result).toMatchObject({ ok: false, error: 'SPAM' });
    await expectNothingStoredOrSent();
  });

  it('answers SEND_FAILED when the e-mail fails, and a retry with the id stores no new row', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    deps.email.fail = true;
    const first = await submitContactMessage(null, form({ submissionId: '' }));

    expect(first).toMatchObject({ ok: false, error: 'SEND_FAILED' });
    if (first.ok) return;
    expect(first.values?.message).toBe(VALID.message);
    expect((await rows())[0].emailStatus).toBe('failed');

    deps.email.fail = false;
    const second = await submitContactMessage(
      null,
      form({ submissionId: first.values?.submissionId ?? '' }),
    );
    expect(second.ok).toBe(true);
    expect(await rows()).toHaveLength(1);
    expect(deps.email.sent).toHaveLength(2);
  });

  it('never throws, and logs no personal data', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await deps.close();
    const result = await submitContactMessage(null, form());
    expect(result).toMatchObject({ ok: false, error: 'SEND_FAILED' });
    expect(log).toHaveBeenCalledWith('CONTACT_ACTION_FAILED');
    // afterEach closes it again.
    deps = await createTestDeps();
  });
});
