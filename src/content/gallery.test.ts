import { readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import rawContent from './content.json';
import { content } from './index';
import { parseContent } from './schema';

// Story 4.1: what the gallery says, and that the build stops when something is gone.
type RawGallery = {
  gallery: { items: Array<Record<string, unknown> & { image: Record<string, unknown> }> };
};
const clone = () => structuredClone(rawContent) as unknown as RawGallery;
const { items, credit, draft } = content.gallery;

describe('gallery texts', () => {
  it('are drafts until Andreas has approved them', () => {
    expect(draft).toBe(true);
  });

  it('credit the company (FR-28)', () => {
    expect(credit).toBe('Foto: Dimmen Dronefoto');
  });

  // The words only. What the pictures themselves show is in .docs/samtykke-galleri.md.
  it('have no prices, no addresses, no people and no number plates (FR-16)', () => {
    const { title, description } = content.gallery;
    const texts = [
      title,
      description,
      ...items.flatMap((item) => [item.text, item.image.alt]),
    ].join('\n');
    // No digits at all, so no house numbers and no prices.
    expect(texts).not.toMatch(/\d/);
    expect(texts).not.toMatch(/\bkr\b|kroner/i);
    expect(texts).not.toMatch(/gata\b|gaten\b|veien\b|husnummer|nummerskilt|bilskilt/i);
    expect(texts).not.toMatch(/\b(person(er)?|mennesker|folk|barn|familien?|mann|kvinne)\b/i);
    expect(texts).not.toContain('!');
  });

  it('include every picture shown on the front page', () => {
    const sources = items.map((item) => item.image.src);
    for (const example of content.home.examples.items) {
      expect(sources).toContain(example.image.src);
    }
  });

  it('show each picture once', () => {
    expect(new Set(items.map((item) => item.image.src)).size).toBe(items.length);
  });
});

describe('gallery content in content.json', () => {
  it.each(['service', 'text', 'image'])('stops the build when a picture lacks %s', (field) => {
    const data = clone();
    delete data.gallery.items[1][field];
    expect(() => parseContent(data, 'content.json')).toThrow(
      new RegExp(`gallery\\.items\\.1\\.${field}`),
    );
  });

  it('stops the build without alt text', () => {
    const data = clone();
    data.gallery.items[0].image.alt = ' ';
    expect(() => parseContent(data, 'content.json')).toThrow(/gallery\.items\.0\.image\.alt/);
  });

  it('stops the build for an unknown service', () => {
    const data = clone();
    data.gallery.items[0].service = 'bryllup';
    expect(() => parseContent(data, 'content.json')).toThrow(/gallery\.items\.0\.service/);
  });

  it.each(items.map((item) => item.image))(
    '$src exists with the dimensions given',
    async (image) => {
      const metadata = await sharp(path.join(process.cwd(), 'public', image.src)).metadata();
      expect([metadata.width, metadata.height]).toEqual([image.width, image.height]);
    },
  );
});

describe('the consent list (Q-4)', () => {
  const list = readFileSync(path.join(process.cwd(), '.docs', 'samtykke-galleri.md'), 'utf8');

  it.each(items.map((item) => path.posix.basename(item.image.src)))(
    'has a status for %s',
    (file) => {
      const row = list.split('\n').find((line) => line.startsWith(`| \`${file}\` |`));
      expect(row).toMatch(/\| (mottatt|mangler|anonymt) \|/);
      // An anonymous picture must say why (FR-18).
      expect(row).not.toMatch(/\| anonymt \|\s*\|/);
    },
  );
});
