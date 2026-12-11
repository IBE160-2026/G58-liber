import 'server-only';

export type EmailMessage = {
  to: string;
  subject: string;
  /** Plain text body. */
  text: string;
  replyTo?: string;
};

/**
 * One interface for sending e-mail (AD-5). Today: file mode (`.eml` in mail-out/).
 * A real provider is added as another implementation at launch.
 * `send` rejects when the message could not be sent.
 *
 * `send` must settle (resolve, or reject on a timeout) well within 10 minutes:
 * `notifyOwner` takes over a `sending` claim older than that (`STALE_SENDING_MS`), so a
 * slower send could lead to two e-mails to Andreas and the customer.
 */
export interface EmailSender {
  send(message: EmailMessage): Promise<void>;
}
