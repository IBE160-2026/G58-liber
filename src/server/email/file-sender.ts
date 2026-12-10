import 'server-only';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { EMAIL_FROM } from '@/server/messages';
import type { EmailMessage, EmailSender } from './types';

/** RFC 2047 encoding so subjects with æ, ø, å survive in mail clients. */
function encodeHeader(value: string): string {
  if (/^[\x20-\x7e]*$/.test(value)) return value;
  return `=?UTF-8?B?${Buffer.from(value, 'utf8').toString('base64')}?=`;
}

export function toEml(message: EmailMessage, from: string, date: Date): string {
  const headers = [
    `From: ${encodeHeader(from)}`,
    `To: ${message.to}`,
    ...(message.replyTo ? [`Reply-To: ${message.replyTo}`] : []),
    `Subject: ${encodeHeader(message.subject)}`,
    `Date: ${date.toUTCString()}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: 8bit',
  ];
  return `${headers.join('\r\n')}\r\n\r\n${message.text.replace(/\r?\n/g, '\r\n')}\r\n`;
}

/**
 * Test mode (EMAIL_MODE=file): writes each e-mail as an .eml file and prints one
 * short line with the file name only. No names, e-mail addresses or phone numbers
 * go to the terminal (AD-10).
 */
export function createFileSender(outDir: string): EmailSender {
  return {
    async send(message) {
      const now = new Date();
      const fileName = `${now.toISOString().replace(/[:.]/g, '-')}-${randomUUID()}.eml`;
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, fileName), toEml(message, EMAIL_FROM, now), 'utf8');
      console.log(`EMAIL_WRITTEN ${fileName}`);
    },
  };
}
