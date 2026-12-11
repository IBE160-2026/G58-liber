import { describe, expect, it } from 'vitest';
import {
  adminSummary,
  bookingConfirmedEmail,
  customerBookingEmail,
  formatDesiredDate,
  formatOsloDateTime,
  formatPriceNok,
  todayInOslo,
} from './messages';

describe('formatOsloDateTime', () => {
  it('uses UTC+1 in winter', () => {
    expect(formatOsloDateTime(new Date('2026-12-10T13:32:00Z'))).toBe('10.12.2026 kl. 14:32');
  });

  it('uses UTC+2 in summer', () => {
    expect(formatOsloDateTime(new Date('2026-07-01T22:05:00Z'))).toBe('02.07.2026 kl. 00:05');
  });
});

describe('adminSummary', () => {
  it('says what is not sent, then counts the rows', () => {
    expect(adminSummary(2, 0, 4, 2)).toBe('2 ikke sendt · 4 bestillinger · 2 meldinger');
  });

  it('says everything is sent when nothing waits, and uses the singular for one', () => {
    expect(adminSummary(0, 0, 1, 1)).toBe('Alt er sendt · 1 bestilling · 1 melding');
    expect(adminSummary(0, 0, 0, 0)).toBe('Alt er sendt · 0 bestillinger · 0 meldinger');
  });

  it('counts unread rows only when there are some', () => {
    expect(adminSummary(0, 1, 2, 1)).toBe('Alt er sendt · 1 ulest · 2 bestillinger · 1 melding');
    expect(adminSummary(1, 3, 2, 2)).toBe('1 ikke sendt · 3 uleste · 2 bestillinger · 2 meldinger');
  });
});

describe('formatDesiredDate', () => {
  it('turns YYYY-MM-DD into DD.MM.YYYY', () => {
    expect(formatDesiredDate('2026-12-24')).toBe('24.12.2026');
  });
});

describe('formatPriceNok', () => {
  it('groups thousands with a non-breaking space', () => {
    expect(formatPriceNok(2000)).toBe('2 000');
    expect(formatPriceNok(12000)).toBe('12 000');
    expect(formatPriceNok(500)).toBe('500');
  });
});

describe('todayInOslo', () => {
  it('uses the date in Europe/Oslo, not UTC', () => {
    // 10 December 2026 at 23:30 UTC is already 11 December in Oslo.
    expect(todayInOslo(new Date('2026-12-10T23:30:00Z'))).toBe('2026-12-11');
  });

  it('uses UTC+2 in summer', () => {
    expect(todayInOslo(new Date('2026-06-30T22:30:00Z'))).toBe('2026-07-01');
    expect(todayInOslo(new Date('2026-06-30T21:30:00Z'))).toBe('2026-06-30');
  });
});

describe('customerBookingEmail', () => {
  const mail = customerBookingEmail({
    serviceName: 'Video',
    priceNok: 3000,
    address: 'Testveien 1, 0150 Oslo',
    desiredDate: '2030-06-01',
  });

  it('summarises service, price, address and date', () => {
    expect(mail.subject).toContain('Video');
    for (const text of ['Video', '3\u00a0000 kr', 'Testveien 1, 0150 Oslo', '01.06.2030']) {
      expect(mail.text).toContain(text);
    }
  });

  it('says what happens next and promises nothing more', () => {
    expect(mail.text).toContain(
      'Andreas går gjennom bestillingen og sender deg en bekreftelse på datoen',
    );
    expect(mail.text).toContain('innen 24 timer');
    expect(mail.text).toContain('lenke på e-post');
    // The time is not agreed yet, and the site does not speak as «vi».
    expect(mail.text).not.toMatch(/avtalt|bekreftet tidspunkt/i);
    expect(`${mail.subject}\n${mail.text}`).not.toMatch(/(^|\s)(vi|oss|vår|våre)(?=[\s.,]|$)/im);
    expect(`${mail.subject}\n${mail.text}`).not.toContain('!');
  });
});

describe('bookingConfirmedEmail', () => {
  it('gives the agreed date and says the time is agreed later', () => {
    const { subject, text } = bookingConfirmedEmail({
      serviceName: 'Video',
      priceNok: 3000,
      address: 'Testveien 1, 0150 Oslo',
      date: '2026-12-22',
    });
    expect(subject).toBe('Bestillingen er bekreftet: Video, 22.12.2026');
    expect(text).toContain('Avtalt dato: 22.12.2026');
    expect(text).toContain('Klokkeslett avtaler vi nærmere');
    expect(text).not.toMatch(/kl\./);
  });
});
