import 'server-only';
import { createHash } from 'node:crypto';

/**
 * A booking or message can be changed after its first version was already sent: the
 * answer never reached the browser, and the customer corrected something before trying
 * again with the same `submissionId`. The changed version is stored and sent on its own,
 * under this id, so it is not lost.
 *
 * Made from the old id and the new values, so retrying the same change gives the same
 * row, and the same change is sent only once.
 */
export function followUpId(submissionId: string, values: ReadonlyArray<string>): string {
  const hex = createHash('sha256')
    .update(JSON.stringify([submissionId, ...values]))
    .digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}
