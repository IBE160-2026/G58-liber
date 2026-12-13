import { describe, expect, it } from 'vitest';
import { parseConfig } from './config';

const required = { CONTACT_EMAIL: 'andreas@example.test', CONTACT_PHONE: '+47 400 00 000' };

describe('parseConfig', () => {
  it('uses the defaults for values that are missing or empty', () => {
    expect(parseConfig({ ...required, DATA_DIR: '', SPAM_MIN_MS: '' })).toEqual({
      ...required,
      DATA_DIR: 'data/pglite',
      EMAIL_MODE: 'file',
      MAIL_OUT_DIR: 'mail-out',
      SPAM_MIN_MS: 3000,
      LOGIN_MAX_ATTEMPTS: 5,
      ADMIN_EMAIL: undefined,
      ADMIN_PASSWORD: undefined,
    });
  });

  it('reads SPAM_MIN_MS as a number', () => {
    expect(parseConfig({ ...required, SPAM_MIN_MS: '0' }).SPAM_MIN_MS).toBe(0);
  });

  it('names invalid variables without showing their values', () => {
    const run = () =>
      parseConfig({ ...required, CONTACT_EMAIL: 'secret-value', ADMIN_PASSWORD: 'kort' });
    expect(run).toThrow(/CONTACT_EMAIL/);
    expect(run).toThrow(/ADMIN_PASSWORD/);
    expect(run).not.toThrow(/secret-value|kort/);
  });

  it('requires the contact details', () => {
    expect(() => parseConfig({})).toThrow(/CONTACT_EMAIL[\s\S]*CONTACT_PHONE/);
  });
});
