import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createFileSender } from './file-sender';

let outDir: string;

beforeEach(async () => {
  outDir = await mkdtemp(path.join(tmpdir(), 'mail-out-'));
});

afterEach(async () => {
  vi.restoreAllMocks();
  await rm(outDir, { recursive: true, force: true });
});

describe('file sender (EMAIL_MODE=file)', () => {
  it('writes an .eml file and logs one line without personal data', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const sender = createFileSender(outDir);

    await sender.send({
      to: 'andreas@example.test',
      replyTo: 'kari@example.test',
      subject: 'Ny bestilling: Tomt/næringsbygg',
      text: 'Navn: Kari Testesen\nTelefon: +47 400 00 001',
    });

    const files = await readdir(outDir);
    expect(files).toHaveLength(1);
    expect(files[0]).toMatch(/\.eml$/);

    const eml = await readFile(path.join(outDir, files[0]), 'utf8');
    expect(eml).toContain('To: andreas@example.test');
    expect(eml).toContain('Reply-To: kari@example.test');
    expect(eml).toContain('Subject: =?UTF-8?B?');
    expect(eml).toContain('Content-Type: text/plain; charset=utf-8');
    expect(eml).toContain('Navn: Kari Testesen\r\nTelefon: +47 400 00 001');

    expect(log).toHaveBeenCalledTimes(1);
    const line = String(log.mock.calls[0]);
    expect(line).toContain(files[0]);
    for (const personal of ['Kari', 'kari@example.test', 'andreas@example.test', '400 00 001']) {
      expect(line).not.toContain(personal);
    }
  });
});
