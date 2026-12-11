import 'server-only';
import { eq } from 'drizzle-orm';
import { booking, contactMessage } from '@/server/db/schema';
import type { Deps } from '@/server/deps';

/**
 * Marks a booking or message as read (Story 5.5). A row can only become read, never unread
 * again. Only `readAt` changes; `emailStatus` stays with `notifyOwner`. Returns false when
 * there is no such row.
 */
export async function markReadState(
  deps: Pick<Deps, 'db'>,
  kind: 'booking' | 'contact',
  id: string,
  now: Date = new Date(),
): Promise<boolean> {
  const rows =
    kind === 'booking'
      ? await deps.db
          .update(booking)
          .set({ readAt: now })
          .where(eq(booking.id, id))
          .returning({ id: booking.id })
      : await deps.db
          .update(contactMessage)
          .set({ readAt: now })
          .where(eq(contactMessage.id, id))
          .returning({ id: contactMessage.id });
  return rows.length > 0;
}
