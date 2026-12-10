import { describe, expect, it } from 'vitest';
import rawContent from '@/content/content.json';
import { parseContent } from '@/content/schema';
import { toBookingServices } from './booking-services';

describe('toBookingServices', () => {
  it('formats the prices from content.json on the server', () => {
    const content = parseContent(rawContent, 'content.json');
    expect(toBookingServices(content.services)).toEqual([
      { slug: 'boligfoto', name: 'Boligfoto', price: '2 000' },
      { slug: 'video', name: 'Video', price: '3 000' },
      { slug: 'tomt-naeringsbygg', name: 'Tomt/næringsbygg', price: '2 000' },
      { slug: 'annet-dronefoto', name: 'Annet dronefoto', price: '2 000' },
    ]);
  });

  it('follows a changed price in content.json', () => {
    const changed = structuredClone(rawContent);
    changed.services[0].priceNok = 2500;
    const [boligfoto] = toBookingServices(parseContent(changed, 'content.json').services);
    expect(boligfoto.price).toBe('2 500');
  });
});
