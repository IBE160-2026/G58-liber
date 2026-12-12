import path from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import rawContent from './content.json';
import { content } from './index';
import { parseContent } from './schema';

// Epic 6: what the front page says, and that the build stops when something is gone.
type RawHome = {
  home: {
    trust: string[];
    image: Record<string, unknown>;
    film: { images: Array<Record<string, unknown>> };
    examples: { items: Array<Record<string, unknown>> };
  };
  services: Array<Record<string, unknown>>;
};
const clone = () => structuredClone(rawContent) as unknown as RawHome;

// Everything content.json puts in the main part of the front page.
const frontPageTexts = JSON.stringify([
  content.home,
  content.services.map(({ name, summary }) => [name, summary]),
]);

describe('front page texts', () => {
  it('are drafts until Andreas has approved them', () => {
    expect(content.home.draft).toBe(true);
  });

  it('have the trust line without reviews or «uforpliktende» (FR-3)', () => {
    expect(content.home.trust).toEqual([
      'Oslo, Asker, Drammen og Lillestrøm',
      'Svar innen 24 timer',
      'Bilder 1–3 dager etter opptak',
    ]);
    expect(frontPageTexts).not.toMatch(/uforpliktende|stjerner|anmeldelse|omtale/i);
  });

  it('have no prices and no presentation of Andreas (FR-2)', () => {
    expect(frontPageTexts).not.toMatch(/\d\s?kr\b|kroner|,-/i);
    // Andreas is named once, as the one who confirms the time (Story 6.3).
    expect(frontPageTexts.match(/Andreas/g)).toHaveLength(1);
    expect(content.home.steps.items[1].title).toBe('Andreas bekrefter tidspunktet');
  });

  it('promise no more than the services page and the confirmation e-mail do', () => {
    const [response, delivery, rights] = content.home.numbers;
    expect([response.value, delivery.value, rights.value]).toEqual([
      '24 timer',
      '1–3 dager',
      'Dine bilder',
    ]);
    expect(content.facts.rights).toContain('så lenge du vil, til det du ønsker');
    expect(rights.text).toContain('så lenge du vil, til det du ønsker');
    expect(content.home.steps.items[2].text).toMatch(/lenke på e-post/);
  });

  it('use no «vi», no exclamation marks and never say that Dimmen delivers drones', () => {
    expect(frontPageTexts).not.toMatch(/\b[Vv]i\b/);
    expect(frontPageTexts).not.toContain('!');
    expect(frontPageTexts).not.toMatch(/leverer droner/i);
  });

  it('give the full name in the description of the company (FR-28)', () => {
    expect(content.home.services.about).toMatch(/^Dimmen Dronefoto er et lite firma/);
  });
});

describe('front page content in content.json', () => {
  it.each(['numbers', 'steps', 'closing'])('stops the build without home.%s', (field) => {
    const data = clone();
    delete (data.home as Record<string, unknown>)[field];
    expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`home\\.${field}`));
  });

  it('needs the four pictures of the mosaic', () => {
    const data = clone();
    data.home.examples.items.pop();
    expect(() => parseContent(data, 'content.json')).toThrow(/home\.examples\.items/);
  });

  it('needs a known service for each example picture', () => {
    const data = clone();
    data.home.examples.items[0].service = 'bryllup';
    expect(() => parseContent(data, 'content.json')).toThrow(/home\.examples\.items\.0\.service/);
  });

  it('needs alt text on the picture at the top', () => {
    const data = clone();
    data.home.image.alt = '';
    expect(() => parseContent(data, 'content.json')).toThrow(/home\.image\.alt/);
  });

  it('needs three more pictures for the house film', () => {
    const data = clone();
    data.home.film.images.pop();
    expect(() => parseContent(data, 'content.json')).toThrow(/home\.film\.images/);
  });

  it('never calls the house film a video', () => {
    expect(JSON.stringify([content.home.image, content.home.film])).not.toMatch(/video/i);
  });

  it('needs three promises in the trust line', () => {
    const data = clone();
    data.home.trust.pop();
    expect(() => parseContent(data, 'content.json')).toThrow(/home\.trust/);
  });

  it('needs a short description of every service', () => {
    const data = clone();
    delete data.services[2].summary;
    expect(() => parseContent(data, 'content.json')).toThrow(/services\.2\.summary/);
  });

  it.each([
    content.home.image,
    ...content.home.film.images,
    ...content.home.examples.items.map((item) => item.image),
  ])('$src exists with the dimensions given', async (image) => {
    const metadata = await sharp(path.join(process.cwd(), 'public', image.src)).metadata();
    expect([metadata.width, metadata.height]).toEqual([image.width, image.height]);
  });
});
