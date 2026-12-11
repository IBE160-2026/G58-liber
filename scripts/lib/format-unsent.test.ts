import { describe, expect, it } from 'vitest';
import { formatUnsent } from './format-unsent';

describe('formatUnsent', () => {
  it('prints one Norwegian line when nothing is waiting', () => {
    expect(formatUnsent([])).toBe(
      'Ingen bestillinger eller meldinger venter. Alle e-poster til Andreas er sendt.',
    );
  });

  it('prints type, id, Oslo time, service (- for messages) and status in columns', () => {
    const text = formatUnsent([
      {
        type: 'booking',
        id: '11111111-1111-4111-8111-111111111111',
        createdAt: new Date('2026-12-10T13:32:00.000Z'),
        serviceSlug: 'tomt-naeringsbygg',
        emailStatus: 'failed',
      },
      {
        type: 'contact',
        id: '22222222-2222-4222-8222-222222222222',
        createdAt: new Date('2026-12-10T14:05:00.000Z'),
        serviceSlug: null,
        emailStatus: 'sending',
      },
    ]);

    expect(text.split('\n')).toEqual([
      '2 ikke sendt (eldste først):',
      '',
      'Type        Id                                    Mottatt               Tjeneste           Status',
      'bestilling  11111111-1111-4111-8111-111111111111  10.12.2026 kl. 14:32  tomt-naeringsbygg  failed',
      'melding     22222222-2222-4222-8222-222222222222  10.12.2026 kl. 15:05  -                  sending',
    ]);
  });
});
