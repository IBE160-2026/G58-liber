import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import { createTestDeps, type TestDeps } from '@/server/test-deps';
import { notifyOwner } from './notify';

let deps: TestDeps;

beforeEach(async () => {
  deps = await createTestDeps();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await deps.close();
});

async function insertBooking(
  emailStatus: EmailStatus = 'pending',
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
    })
    .returning({ id: booking.id });
  return row.id;
}

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000);

async function sendingSinceOf(id: string): Promise<Date | null> {
  const [row] = await deps.db
    .select({ sendingSince: booking.sendingSince })
    .from(booking)
    .where(eq(booking.id, id));
  return row.sendingSince;
}

async function statusOf(id: string): Promise<EmailStatus> {
  const [row] = await deps.db
    .select({ emailStatus: booking.emailStatus })
    .from(booking)
    .where(eq(booking.id, id));
  return row.emailStatus;
}

describe('notifyOwner', () => {
  it('sends one e-mail to the owner and sets pending -> sent', async () => {
    const id = await insertBooking();

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('sent');

    expect(await statusOf(id)).toBe('sent');
    expect(deps.email.sent).toHaveLength(1);
    const [mail] = deps.email.sent;
    expect(mail.to).toBe(deps.ownerEmail);
    expect(mail.replyTo).toBe('kari@example.test');
    expect(mail.subject).toContain('Video');
    // Service, price and all five fields (FR-11).
    for (const text of [
      'Video',
      '3 000 kr',
      'Testveien 1, 0150 Oslo',
      '01.06.2030',
      'Kari Testesen',
      'kari@example.test',
      '+47 400 00 001',
    ]) {
      expect(mail.text).toContain(text);
    }
  });

  it('sets failed when sending fails, does not throw, and logs only a code and the id', async () => {
    const id = await insertBooking();
    deps.email.fail = true;
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('failed');

    expect(await statusOf(id)).toBe('failed');
    expect(deps.email.sent).toHaveLength(0);
    expect(errorLog).toHaveBeenCalledWith('EMAIL_SEND_FAILED', id);
    const logged = JSON.stringify(errorLog.mock.calls);
    expect(logged).not.toContain('Kari');
    expect(logged).not.toContain('kari@example.test');
    expect(logged).not.toContain('400 00 001');
  });

  it('sends exactly one e-mail when two calls run at the same time', async () => {
    const id = await insertBooking();
    deps.email.delayMs = 50;

    const outcomes = await Promise.all([
      notifyOwner(deps, 'booking', id),
      notifyOwner(deps, 'booking', id),
    ]);

    expect(outcomes.sort()).toEqual(['busy', 'sent']);
    expect(deps.email.sent).toHaveLength(1);
    expect(await statusOf(id)).toBe('sent');
  });

  it('sends again after a failure (failed -> sent)', async () => {
    const id = await insertBooking('failed');

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('sent');

    expect(await statusOf(id)).toBe('sent');
    expect(deps.email.sent).toHaveLength(1);
  });

  it('does not send again when the e-mail was already sent', async () => {
    const id = await insertBooking('sent');

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('already-sent');

    expect(deps.email.sent).toHaveLength(0);
    expect(await statusOf(id)).toBe('sent');
  });

  it('stamps sending_since when it claims the row', async () => {
    const id = await insertBooking();
    const before = Date.now();

    await notifyOwner(deps, 'booking', id);

    const stamped = await sendingSinceOf(id);
    expect(stamped).not.toBeNull();
    expect(stamped!.getTime()).toBeGreaterThanOrEqual(before - 1000);
  });

  it('takes over a sending claim older than 10 minutes and sends', async () => {
    const id = await insertBooking('sending', minutesAgo(11));

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('sent');

    expect(await statusOf(id)).toBe('sent');
    expect(deps.email.sent).toHaveLength(1);
  });

  it('takes over an old sending row without sending_since, going by created_at', async () => {
    const id = await insertBooking('sending');
    await deps.db
      .update(booking)
      .set({ createdAt: minutesAgo(11) })
      .where(eq(booking.id, id));

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('sent');
    expect(deps.email.sent).toHaveLength(1);
  });

  it('leaves a fresh sending claim alone (busy)', async () => {
    const since = minutesAgo(2);
    const id = await insertBooking('sending', since);

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('busy');

    expect(deps.email.sent).toHaveLength(0);
    expect(await statusOf(id)).toBe('sending');
    expect((await sendingSinceOf(id))!.getTime()).toBe(since.getTime());
  });

  it('sets failed again when a taken-over claim fails to send', async () => {
    const id = await insertBooking('sending', minutesAgo(30));
    deps.email.fail = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('failed');

    expect(await statusOf(id)).toBe('failed');
  });

  it('does not overwrite the status when its own claim was taken over meanwhile', async () => {
    const id = await insertBooking();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    // The first send hangs and then fails; later sends succeed.
    let calls = 0;
    const send = deps.email.send.bind(deps.email);
    deps.email.send = async (message) => {
      calls += 1;
      if (calls === 1) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        throw new Error('Fake e-mail failure');
      }
      await send(message);
    };

    const first = notifyOwner(deps, 'booking', id);
    // While the first call is sending, its claim gets old and a second call takes over.
    await vi.waitFor(async () => expect(await statusOf(id)).toBe('sending'));
    await deps.db
      .update(booking)
      .set({ sendingSince: minutesAgo(11) })
      .where(eq(booking.id, id));
    await expect(notifyOwner(deps, 'booking', id)).resolves.toBe('sent');

    // The first call fails afterwards, but the row belongs to the second claim.
    await expect(first).resolves.toBe('failed');
    expect(await statusOf(id)).toBe('sent');
  });

  it('reports a missing row', async () => {
    await expect(notifyOwner(deps, 'booking', randomUUID())).resolves.toBe('not-found');
    expect(deps.email.sent).toHaveLength(0);
  });

  it('works the same way for contact messages', async () => {
    const [row] = await deps.db
      .insert(contactMessage)
      .values({
        submissionId: randomUUID(),
        name: 'Ola Testesen',
        email: 'ola@example.test',
        message: 'Tar du oppdrag i Asker?',
      })
      .returning({ id: contactMessage.id });

    await expect(notifyOwner(deps, 'contact', row.id)).resolves.toBe('sent');

    const [stored] = await deps.db
      .select({ emailStatus: contactMessage.emailStatus })
      .from(contactMessage)
      .where(eq(contactMessage.id, row.id));
    expect(stored.emailStatus).toBe('sent');
    expect(deps.email.sent[0].text).toContain('Tar du oppdrag i Asker?');
    expect(deps.email.sent[0].replyTo).toBe('ola@example.test');
  });
});
