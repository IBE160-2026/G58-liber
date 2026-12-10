import 'server-only';
import { and, eq, inArray } from 'drizzle-orm';
import { getService, SERVICE_SLUGS, type ServiceSlug } from '@/content';
import { booking, contactMessage, type EmailStatus } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { ownerBookingEmail, ownerContactEmail } from '@/server/messages';

export type NotifyKind = 'booking' | 'contact';

/**
 * - `sent`: this call sent the e-mail to Andreas (the first successful send).
 * - `failed`: sending failed; the row is now `failed` and can be retried.
 * - `already-sent`: an earlier call sent it; nothing was sent now.
 * - `busy`: another call is sending right now; nothing was sent now.
 * - `not-found`: no row with this id.
 */
export type NotifyOutcome = 'sent' | 'failed' | 'already-sent' | 'busy' | 'not-found';

const CLAIMABLE: EmailStatus[] = ['pending', 'failed'];

function serviceName(slug: string): string {
  return (SERVICE_SLUGS as readonly string[]).includes(slug)
    ? getService(slug as ServiceSlug).name
    : slug;
}

/**
 * Sends the e-mail about a stored booking or message to Andreas (AD-4, steps 2 and 3).
 * This is the only code that changes `email_status`. It first claims the row with a
 * conditional update (`pending`/`failed` -> `sending`), so two calls at the same time
 * send only one e-mail. Never throws because sending failed.
 */
export async function notifyOwner(
  deps: Deps,
  kind: NotifyKind,
  id: string,
): Promise<NotifyOutcome> {
  const table = kind === 'booking' ? booking : contactMessage;

  const claimed = await deps.db
    .update(table)
    .set({ emailStatus: 'sending' })
    .where(and(eq(table.id, id), inArray(table.emailStatus, CLAIMABLE)))
    .returning({ id: table.id });

  if (claimed.length === 0) {
    const [row] = await deps.db
      .select({ emailStatus: table.emailStatus })
      .from(table)
      .where(eq(table.id, id));
    if (!row) return 'not-found';
    return row.emailStatus === 'sent' ? 'already-sent' : 'busy';
  }

  let setStatus: EmailStatus;
  try {
    const content = await buildEmail(deps, kind, id);
    await deps.email.send({ to: deps.ownerEmail, ...content });
    setStatus = 'sent';
  } catch {
    // Short code and id only, no personal data (AD-10).
    console.error('EMAIL_SEND_FAILED', id);
    setStatus = 'failed';
  }

  try {
    await deps.db
      .update(table)
      .set({ emailStatus: setStatus })
      .where(and(eq(table.id, id), eq(table.emailStatus, 'sending')));
  } catch {
    // The row stays `sending`; `npm run unsent` shows it after 10 minutes.
    console.error('EMAIL_STATUS_UPDATE_FAILED', id);
  }
  return setStatus;
}

async function buildEmail(
  deps: Deps,
  kind: NotifyKind,
  id: string,
): Promise<{ subject: string; text: string; replyTo: string }> {
  if (kind === 'booking') {
    const [row] = await deps.db.select().from(booking).where(eq(booking.id, id));
    if (!row) throw new Error('Booking disappeared while sending');
    return {
      ...ownerBookingEmail({ ...row, serviceName: serviceName(row.serviceSlug) }),
      replyTo: row.email,
    };
  }
  const [row] = await deps.db.select().from(contactMessage).where(eq(contactMessage.id, id));
  if (!row) throw new Error('Message disappeared while sending');
  return { ...ownerContactEmail(row), replyTo: row.email };
}
