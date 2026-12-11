import 'server-only';
import type { EmailMessage, EmailSender } from './types';

/**
 * For tests only (`EMAIL_FAIL_ONCE`, set in the Playwright config and nowhere else).
 * The first send of each e-mail whose subject or text contains `marker` rejects; the
 * same e-mail sent again goes through. Everything else is sent as usual, so other tests
 * on the same server are not touched. The marker is only a text a test puts in a name.
 */
export function failOnce(sender: EmailSender, marker: string): EmailSender {
  const failed = new Set<string>();
  return {
    async send(message: EmailMessage) {
      const key = `${message.to}\n${message.subject}\n${message.text}`;
      if (`${message.subject}\n${message.text}`.includes(marker) && !failed.has(key)) {
        failed.add(key);
        throw new Error('Test failure (EMAIL_FAIL_ONCE)');
      }
      await sender.send(message);
    },
  };
}
