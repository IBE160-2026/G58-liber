import 'server-only';
import type { Deps } from '@/server/deps';
import { sendCustomerConfirmation } from './customer-confirmation';
import { notifyOwner, type NotifyKind, type NotifyOutcome } from './notify';

/**
 * Andreas sends the e-mail about a stored booking or message again (Story 5.3). It is the
 * same `notifyOwner` as when the customer sent the form, so two calls at the same time
 * send one e-mail. If this call is the first successful send, the customer gets the
 * confirmation now (AD-4); if an earlier call already sent it, nothing more is sent.
 * Never throws because sending failed.
 */
export async function resendOwnerEmail(
  deps: Deps,
  kind: NotifyKind,
  id: string,
): Promise<NotifyOutcome> {
  const outcome = await notifyOwner(deps, kind, id);
  if (outcome === 'sent') await sendCustomerConfirmation(deps, kind, id);
  return outcome;
}
