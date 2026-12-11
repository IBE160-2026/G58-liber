import { describe, expect, it } from 'vitest';
import { failOnce } from './fail-once';
import type { EmailMessage, EmailSender } from './types';

function recorder() {
  const sent: EmailMessage[] = [];
  const sender: EmailSender = { send: async (message) => void sent.push(message) };
  return { sent, sender };
}
const mail = (text: string, to = 'andreas@example.test'): EmailMessage => ({
  to,
  subject: 'Ny bestilling',
  text,
});

describe('failOnce', () => {
  it('fails the first send of a marked e-mail and lets the same e-mail through the second time', async () => {
    const { sent, sender } = recorder();
    const wrapped = failOnce(sender, 'FEIL-EN-GANG');
    await expect(wrapped.send(mail('Navn: Kari FEIL-EN-GANG 1'))).rejects.toThrow();
    expect(sent).toHaveLength(0);
    await wrapped.send(mail('Navn: Kari FEIL-EN-GANG 1'));
    expect(sent).toHaveLength(1);
  });

  it('treats each marked e-mail on its own', async () => {
    const { sender } = recorder();
    const wrapped = failOnce(sender, 'FEIL-EN-GANG');
    await expect(wrapped.send(mail('Kari FEIL-EN-GANG 1'))).rejects.toThrow();
    await expect(wrapped.send(mail('Kari FEIL-EN-GANG 2'))).rejects.toThrow();
  });

  it('never touches an e-mail without the marker', async () => {
    const { sent, sender } = recorder();
    const wrapped = failOnce(sender, 'FEIL-EN-GANG');
    await wrapped.send(mail('Navn: Kari Testesen'));
    expect(sent).toHaveLength(1);
  });
});
