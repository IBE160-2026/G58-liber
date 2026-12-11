import path from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import rawContent from './content.json';
import { content } from './index';
import { parseContent } from './schema';

// Story 3.2: what the services page says, and that the build stops when something is gone.
type RawServices = {
  facts: Record<string, unknown>;
  servicesPage: Record<string, unknown>;
  services: Array<Record<string, unknown> & { images: Array<Record<string, unknown>> }>;
};
const clone = () => structuredClone(rawContent) as unknown as RawServices;

describe('service texts', () => {
  it('say how much the customer gets for each service (FR-5)', () => {
    expect(content.services.map((service) => service.amount)).toEqual([
      'Eks. 10–20 bilder',
      'Innholdet avtales på forhånd med Andreas',
      'Bildene som trengs for et godt resultat',
      'Bildene som trengs for et godt resultat',
    ]);
  });

  it('have the fixed facts', () => {
    const { facts, servicesPage } = content;
    expect(servicesPage.priceNote).toBe('per oppdrag. Ingen mva. i tillegg.');
    expect(facts.priceText).toBe('Alt er med i prisen');
    expect(facts.delivery).toBe('1–3 dager etter at bildene er tatt');
    expect(facts.rights).toBe('Du kan bruke bildene så lenge du vil, til det du ønsker.');
    expect(facts.area).toBe('Oslo, Asker, Drammen og Lillestrøm');
    expect(facts.airspace).toMatch(/flyplasser.*restriksjonsområder/);
  });

  it('never say «inkl. mva.», use «vi» or mention what Andreas has not agreed to', () => {
    const texts = JSON.stringify([content.services, content.servicesPage, content.facts]);
    expect(texts).not.toMatch(/(inkl|eks)\. ?mva/i);
    expect(texts).not.toMatch(/\b[Vv]i\b/);
    expect(texts).not.toMatch(/reisetillegg|rediger|forsikr|operatør/i);
    expect(texts).not.toContain('!');
  });

  it.each(['priceText', 'delivery', 'rights', 'area', 'airspace'])(
    'stop the build when facts.%s is missing',
    (field) => {
      const data = clone();
      delete data.facts[field];
      expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`facts\\.${field}`));
    },
  );

  it.each(['lead', 'amount', 'images'])('stop the build when a service lacks %s', (field) => {
    const data = clone();
    delete data.services[1][field];
    expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`services\\.1\\.${field}`));
  });

  it('accept a service without pictures', () => {
    const data = clone();
    data.services[1].images = [];
    expect(() => parseContent(data, 'content.json')).not.toThrow();
  });
});

describe('pictures in content.json', () => {
  const images = content.services.flatMap((service) => service.images);

  it('need alt text and a file in /bilder/', () => {
    const noAlt = clone();
    noAlt.services[0].images[0].alt = ' ';
    expect(() => parseContent(noAlt, 'content.json')).toThrow(/services\.0\.images\.0\.alt/);

    const elsewhere = clone();
    elsewhere.services[0].images[0].src = 'https://example.test/hus.jpg';
    expect(() => parseContent(elsewhere, 'content.json')).toThrow(/services\.0\.images\.0\.src/);
  });

  it.each(images)('$src exists with the dimensions given', async (image) => {
    const metadata = await sharp(path.join(process.cwd(), 'public', image.src)).metadata();
    expect([metadata.width, metadata.height]).toEqual([image.width, image.height]);
  });
});
