import 'server-only';
import { eq } from 'drizzle-orm';
import { getService, type ServiceSlug } from '@/content';
import { booking, contactMessage } from '@/server/db/schema';
import type { Deps } from '@/server/deps';
import { customerBookingEmail, customerContactEmail } from '@/server/messages';
import type { NotifyKind } from './notify';

/**
 * The confirmation (booking) or receipt (message) to the customer (FR-12, AD-4). Call it
 * only after the first successful send to Andreas, so the customer gets it once: that
 * send happens once per row, because `notifyOwner` claims only `pending` or `failed`.
 * Reads the stored row, so a retry with corrected values uses the corrected ones.
 * Never throws: Andreas has the e-mail, so a customer e-mail that fails is only logged,
 * with a short code and the id (AD-10).
 */
export async function sendCustomerConfirmation(
  deps: Deps,
  kind: NotifyKind,
  id: string,
): Promise<void> {
  try {
    if (kind === 'booking') {
      const [row] = await deps.db.select().from(booking).where(eq(booking.id, id));
      if (!row) throw new Error('Booking disappeared');
      await deps.email.send({
        to: row.email,
        replyTo: deps.ownerEmail,
        ...customerBookingEmail({
          serviceName: getService(row.serviceSlug as ServiceSlug).name,
          priceNok: row.priceNok,
          address: row.address,
          desiredDate: row.desiredDate,
        }),
      });
      return;
    }
    const [row] = await deps.db.select().from(contactMessage).where(eq(contactMessage.id, id));
    if (!row) throw new Error('Message disappeared');
    await deps.email.send({ to: row.email, replyTo: deps.ownerEmail, ...customerContactEmail() });
  } catch {
    console.error('CUSTOMER_EMAIL_FAILED', id);
  }
}
