import 'server-only';
import { eq } from 'drizzle-orm';
import { booking, contactMessage, type CaseStatus } from '@/server/db/schema';
import type { Deps } from '@/server/deps';

export type CaseInput =
  | { kind: 'booking'; id: string; status: CaseStatus; note: string }
  | { kind: 'contact'; id: string; note: string };

/**
 * Andreas saves the case status (bookings only) and his own note (Story 5.7). Only these
 * columns change; `emailStatus` stays with `notifyOwner`. An empty note is stored as null.
 * Returns false when there is no such row. The note is personal data: never log it (AD-10).
 */
export async function saveCase(deps: Pick<Deps, 'db'>, input: CaseInput): Promise<boolean> {
  const internalNote = input.note.trim() === '' ? null : input.note.trim();
  const rows =
    input.kind === 'booking'
      ? await deps.db
          .update(booking)
          .set({ caseStatus: input.status, internalNote })
          .where(eq(booking.id, input.id))
          .returning({ id: booking.id })
      : await deps.db
          .update(contactMessage)
          .set({ internalNote })
          .where(eq(contactMessage.id, input.id))
          .returning({ id: contactMessage.id });
  return rows.length > 0;
}
