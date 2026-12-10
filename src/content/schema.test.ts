import { describe, expect, it } from 'vitest';
import { content } from './index';
import rawContent from './content.json';
import { parseContent } from './schema';

const clone = () => structuredClone(rawContent) as { services: Array<Record<string, unknown>> };

describe('content.json', () => {
  it('is valid and has the four services with fixed slugs and prices', () => {
    expect(content.services.map(({ slug, name, priceNok }) => ({ slug, name, priceNok }))).toEqual([
      { slug: 'boligfoto', name: 'Boligfoto', priceNok: 2000 },
      { slug: 'video', name: 'Video', priceNok: 3000 },
      { slug: 'tomt-naeringsbygg', name: 'Tomt/næringsbygg', priceNok: 2000 },
      { slug: 'annet-dronefoto', name: 'Annet dronefoto', priceNok: 2000 },
    ]);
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
});
