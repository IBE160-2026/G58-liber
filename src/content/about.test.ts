import { describe, expect, it } from 'vitest';
import rawContent from './content.json';
import { content } from './index';
import { parseContent } from './schema';

// Story 4.5: what «Om oss» says, and that the build stops when something is gone.
type RawAbout = { about: Record<string, unknown> & { profile: Record<string, unknown> } };
const clone = () => structuredClone(rawContent) as unknown as RawAbout;
const { about } = content;

// The words content.json puts on the page, without file names and picture sizes.
const pageTexts = JSON.stringify(about, (key, value) => (key === 'image' ? undefined : value));

describe('«Om oss» texts', () => {
  it('are drafts until Andreas has approved them (Q-15)', () => {
    expect(about.draft).toBe(true);
  });

  it('name Andreas and what he can do (FR-20)', () => {
    expect(about.title).toBe('Om Andreas');
    expect(about.profile.paragraphs.join(' ')).toMatch(/Andreas/);
    expect(about.profile.paragraphs.join(' ')).toMatch(/over fire år/);
    expect(pageTexts).toContain('A1/A3');
    expect(pageTexts).toContain('DJI Mini 4 Pro');
  });

  it('say nothing about insurance, certificate number, personal data or QR codes (NFR-7)', () => {
    expect(pageTexts).not.toMatch(/forsikring|sertifikatnummer|personopplysning|qr/i);
    // No digits in a row that could be a number, a phone number or a year of birth.
    expect(pageTexts).not.toMatch(/\d{4,}/);
    expect(pageTexts).not.toMatch(/@|https?:/);
  });

  it('have no prices and no effect statistics (NFR-8)', () => {
    expect(pageTexts).not.toMatch(/\d\s?kr\b|kroner|,-|prosent|%/i);
    expect(about.numbers).toHaveLength(3);
  });

  it('use no «vi» and no exclamation marks', () => {
    expect(pageTexts).not.toMatch(/\b[Vv]i\b/);
    expect(pageTexts).not.toContain('!');
  });

  it('have a picture of Andreas in 4:5, as the design says', () => {
    const image = about.profile.image;
    expect(image?.alt).toMatch(/Andreas/);
    expect((image?.width ?? 0) / (image?.height ?? 1)).toBeCloseTo(4 / 5);
  });

  it('give the same video figures as the Video page, so they cannot drift apart', () => {
    const video = about.facts.items.find((item) => item.label === 'Video');
    expect(video?.text).toBe(content.videoSpecs.items.find((item) => item.label === 'Video')?.text);
  });

  it('show four pictures that are in the gallery, and not those on the front page', () => {
    const gallery = content.gallery.items.map((item) => item.image.src);
    const front = content.home.examples.items.map((item) => item.image.src);
    for (const { image } of about.examples.items) {
      expect(gallery).toContain(image.src);
      expect(front).not.toContain(image.src);
    }
  });
});

describe('«Om oss» content in content.json', () => {
  it.each(['title', 'description', 'draft', 'profile', 'numbers', 'examples', 'facts', 'closing'])(
    'stops the build without about.%s',
    (field) => {
      const data = clone();
      delete data.about[field];
      expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`about\\.${field}`));
    },
  );

  it('stops the build with a picture of Andreas without alt text', () => {
    const data = clone();
    data.about.profile.image = { src: '/bilder/andreas.jpg', alt: '', width: 800, height: 1000 };
    expect(() => parseContent(data, 'content.json')).toThrow(/about\.profile\.image\.alt/);
  });

  it('accepts a picture of Andreas', () => {
    const data = clone();
    data.about.profile.image = {
      src: '/bilder/andreas.jpg',
      alt: 'Andreas med dronen',
      width: 800,
      height: 1000,
    };
    expect(() => parseContent(data, 'content.json')).not.toThrow();
  });
});
