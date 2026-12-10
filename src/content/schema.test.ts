import { describe, expect, it } from 'vitest';
import { content } from './index';
import rawContent from './content.json';
import { parseContent } from './schema';

type RawContent = {
  services: Array<Record<string, unknown>>;
  navigation: Record<string, unknown>;
  frame: Record<string, unknown>;
  home: Record<string, unknown>;
  notFound: Record<string, unknown>;
};
const clone = () => structuredClone(rawContent) as RawContent;

describe('content.json', () => {
  it('is valid and has the four services with fixed slugs and prices', () => {
    expect(content.services.map(({ slug, name, priceNok }) => ({ slug, name, priceNok }))).toEqual([
      { slug: 'boligfoto', name: 'Boligfoto', priceNok: 2000 },
      { slug: 'video', name: 'Video', priceNok: 3000 },
      { slug: 'tomt-naeringsbygg', name: 'Tomt/næringsbygg', priceNok: 2000 },
      { slug: 'annet-dronefoto', name: 'Annet dronefoto', priceNok: 2000 },
    ]);
  });

  it('has the five menu labels in the fixed wording (Story 1.2)', () => {
    expect(Object.values(content.navigation)).toEqual([
      'Forside',
      'Tjenester',
      'Galleri',
      'Om',
      'Kontakt',
    ]);
  });

  it('has the FR-1 texts on the front page and the frame texts', () => {
    expect(content.home.title).toBe('Dimmen Dronefoto');
    expect(content.home.lead).toBe(
      'Dimmen tar bildene med egen drone og sender dem til deg på e-post.',
    );
    expect(content.frame.orderButton).toBe('Bestill tjeneste');
    expect(content.frame.skipToContent).toBe('Hopp til innhold');
    expect(content.frame.skipToOrder).toBe('Hopp til bestilling');
  });
});

describe('parseContent', () => {
  it('throws a clear error naming the file when there are three services', () => {
    const data = clone();
    data.services.pop();
    expect(() => parseContent(data, 'src/content/content.json')).toThrow(
      /Invalid content in src\/content\/content\.json:[\s\S]*services/,
    );
  });

  it('names the path of a price that is not a whole number', () => {
    const data = clone();
    data.services[1].priceNok = 2999.5;
    expect(() => parseContent(data, 'content.json')).toThrow(/services\.1\.priceNok/);
  });

  it('rejects an unknown slug', () => {
    const data = clone();
    data.services[0].slug = 'droner';
    expect(() => parseContent(data, 'content.json')).toThrow(/services\.0\.slug/);
  });

  it('rejects the same slug twice', () => {
    const data = clone();
    data.services[3].slug = 'boligfoto';
    expect(() => parseContent(data, 'content.json')).toThrow(/exactly once/);
  });

  it('accepts http(s) social links and rejects other protocols', () => {
    const withSocial = (url: string) => ({ ...clone(), social: [{ name: 'Instagram', url }] });
    expect(() => parseContent(withSocial('https://instagram.com/x'), 'c.json')).not.toThrow();
    expect(() => parseContent(withSocial('http://example.com'), 'c.json')).not.toThrow();
    expect(() => parseContent(withSocial('javascript:alert(1)'), 'c.json')).toThrow(
      /social\.0\.url/,
    );
  });

  it('rejects an empty service name', () => {
    const data = clone();
    data.services[2].name = ' ';
    expect(() => parseContent(data, 'content.json')).toThrow(/services\.2\.name/);
  });

  it.each([
    ['navigation', 'about'],
    ['frame', 'orderButton'],
    ['home', 'lead'],
    ['notFound', 'title'],
  ] as const)('rejects an empty %s.%s', (section, key) => {
    const data = clone();
    data[section][key] = '';
    expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`${section}\\.${key}`));
  });

  it('rejects content without the frame texts', () => {
    const data: Partial<RawContent> = clone();
    delete data.frame;
    expect(() => parseContent(data, 'content.json')).toThrow(/frame/);
  });
});
