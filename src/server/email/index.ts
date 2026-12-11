import 'server-only';
import path from 'node:path';
import { getConfig } from '@/server/config';
import { createFileSender } from './file-sender';
import { failOnce } from './fail-once';
import type { EmailSender } from './types';

export type { EmailMessage, EmailSender } from './types';

function createSender(): EmailSender {
  const config = getConfig();
  let sender: EmailSender;
  switch (config.EMAIL_MODE) {
    case 'file':
      sender = createFileSender(path.resolve(config.MAIL_OUT_DIR));
  }
  return config.EMAIL_FAIL_ONCE ? failOnce(sender, config.EMAIL_FAIL_ONCE) : sender;
}

let sender: EmailSender | undefined;

/** The sender chosen by EMAIL_MODE (default `file`). A real provider is added at launch. */
export function getEmailSender(): EmailSender {
  sender ??= createSender();
  return sender;
}
