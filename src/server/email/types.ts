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
 */
export interface EmailSender {
  send(message: EmailMessage): Promise<void>;
}
