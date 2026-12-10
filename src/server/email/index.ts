import 'server-only';
import path from 'node:path';
import { getConfig } from '@/server/config';
import { createFileSender } from './file-sender';
import type { EmailSender } from './types';

export type { EmailMessage, EmailSender } from './types';

function createSender(): EmailSender {
  const config = getConfig();
  switch (config.EMAIL_MODE) {
    case 'file':
      return createFileSender(path.resolve(config.MAIL_OUT_DIR));
  }
}

let sender: EmailSender | undefined;

/** The sender chosen by EMAIL_MODE (default `file`). A real provider is added at launch. */
export function getEmailSender(): EmailSender {
  sender ??= createSender();
  return sender;
}
