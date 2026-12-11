import { describe, expect, it } from 'vitest';
import { content, resolveServiceSlug } from './index';
import rawContent from './content.json';
import { parseContent } from './schema';

type RawContent = {
  services: Array<Record<string, unknown>>;
  navigation: Record<string, unknown>;
  frame: Record<string, unknown>;
  home: Record<string, unknown>;
  notFound: Record<string, unknown>;
  booking: Record<string, unknown>;
  contactForm: Record<string, unknown>;
  faq: { items: Array<Record<string, unknown>> };
  contactPage: Record<string, unknown>;
  privacy: Record<string, unknown> & {
    sections: Array<{ heading: string; paragraphs: string[] }>;
  };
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
    expect(content.home.title).toBe('Dronefoto og video til boligsalg, levert på 1–3 dager.');
    expect(content.home.lead).toMatch(/Dimmen Dronefoto tar .* med egen drone, og sender dem/);
    expect(content.home.draft).toBe(true);
    expect(content.frame.orderButton).toBe('Bestill tjeneste');
    expect(content.frame.skipToContent).toBe('Hopp til innhold');
    expect(content.frame.skipToOrder).toBe('Hopp til bestilling');
  });
});

describe('booking texts (Story 1.3)', () => {
  it('has the fixed texts of the booking page', () => {
    const { booking } = content;
    expect(booking.title).toBe('Bestill tjeneste');
    expect(booking.addressHint).toBe(
      'Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.',
    );
    expect(booking.summaryPrefix).toBe('Du bestiller');
    expect(booking.summarySuffix).toBe('per oppdrag');
    expect(booking.submitButton).toBe('Send bestilling');
    expect(booking.summaryPoints).toEqual([
      'Per oppdrag. Ingen mva. i tillegg.',
      'Alt er med i prisen',
      'Svar fra Andreas innen 24 timer',
      'Bildene på e-post 1–3 dager etter',
    ]);
  });

  it('uses no «vi» on the form (EXPERIENCE «Pronomen»)', () => {
    const texts = JSON.stringify(content.booking);
    expect(texts).not.toMatch(/\b[Vv]i\b/);
  });

  it('needs exactly four summary points', () => {
    const data = clone();
    (data.booking.summaryPoints as string[]).pop();
    expect(() => parseContent(data, 'content.json')).toThrow(/booking\.summaryPoints/);
  });
});

describe('contact form texts (Story 2.2)', () => {
  it('has the fixed texts from EXPERIENCE', () => {
    const { contactForm } = content;
    expect(contactForm.submitButton).toBe('Send melding');
    expect(contactForm.sentPrefix).toBe('Melding sendt kl.');
    expect(contactForm.sendFailed).toBe(
      'Meldingen ble ikke sendt. Det du har skrevet er beholdt. Prøv igjen, eller send e-post direkte.',
    );
  });

  it('uses no «vi» and no exclamation marks', () => {
    const texts = JSON.stringify(content.contactForm);
    expect(texts).not.toMatch(/\b(vi|oss|vår|vårt|våre)\b/i);
    expect(texts).not.toContain('!');
  });

  it('stops the build when a text is missing', () => {
    const data = clone();
    delete data.contactForm.sendFailed;
    expect(() => parseContent(data, 'content.json')).toThrow(/contactForm\.sendFailed/);
  });
});

describe('FAQ (Story 2.3)', () => {
  const answers = () => content.faq.items.map((item) => item.answer).join('\n');

  it('answers delivery, price, bad weather, delivery time and cancellation', () => {
    expect(content.faq.items.length).toBeGreaterThanOrEqual(4);
    expect(answers()).toContain('e-post');
    expect(content.faq.items.some((item) => item.servicesLink)).toBe(true);
    expect(answers()).toContain('flyttes oppdraget til første egnede dag');
    expect(answers()).toContain('1–3 dager etter at bildene er tatt');
    expect(answers()).toContain('avbestille eller flytte datoen uten frist');
  });

  it('types no price, mentions no way of paying and uses no «vi»', () => {
    const texts = JSON.stringify(content.faq);
    expect(texts).not.toMatch(/\d\s*(kr|kroner|,-)/i);
    expect(texts).not.toMatch(/betal|vipps|faktura|kontant|bankkort/i);
    expect(texts).not.toMatch(/\b(vi|oss|vår|vårt|våre)\b/i);
    expect(texts).not.toContain('!');
  });

  it('is marked as a draft until Andreas has approved it', () => {
    expect(content.faq.draft).toBe(true);
  });

  it('needs at least four questions', () => {
    const data = clone();
    data.faq.items = data.faq.items.slice(0, 3);
    expect(() => parseContent(data, 'content.json')).toThrow(/faq\.items/);
    data.faq.items = clone().faq.items.slice(0, 4);
    expect(() => parseContent(data, 'content.json')).not.toThrow();
  });
});

describe('contact page texts (Story 2.4)', () => {
  it('says where Dimmen takes jobs and how fast the answer comes', () => {
    expect(content.contactPage.area).toBe(
      'Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.',
    );
    expect(content.contactPage.responseTime).toBe('Svar innen 24 timer');
  });

  it('holds no phone number or e-mail address, and uses no «vi»', () => {
    const texts = JSON.stringify(content.contactPage);
    expect(texts).not.toMatch(/@|\d{3}\s?\d{2}\s?\d{3}/);
    expect(texts).not.toMatch(/\b(vi|oss|vår|vårt|våre)\b/i);
    expect(texts).not.toContain('!');
  });

  it('stops the build when a text is missing', () => {
    const data = clone();
    delete data.contactPage.area;
    expect(() => parseContent(data, 'content.json')).toThrow(/contactPage\.area/);
  });
});

describe('privacy texts (Story 2.1)', () => {
  /** Every text on the privacy page. */
  const texts = () =>
    Object.values(content.privacy).flatMap((value) => {
      if (typeof value === 'string') return [value];
      if (!Array.isArray(value)) return [];
      return value.flatMap(({ heading, paragraphs }) => [heading, ...paragraphs]);
    });

  it('has the decided storage time, marked as not approved yet', () => {
    expect(content.privacy.storageTime).toBe(
      'Opplysningene slettes senest 12 måneder etter at oppdraget eller henvendelsen er avsluttet.',
    );
    expect(content.privacy.storageTimeDraft).toBe(true);
  });

  it('uses no «vi», «oss», «vår», «vårt» or «våre», and no exclamation marks', () => {
    expect(texts()).toContain(content.privacy.sections[0].paragraphs[0]);
    for (const text of texts()) {
      expect(text).not.toMatch(/(?<!\p{L})(vi|oss|vår|vårt|våre)(?!\p{L})/iu);
      expect(text).not.toContain('!');
    }
  });

  it('has no e-mail address in the content (it comes from the environment)', () => {
    expect(JSON.stringify(content.privacy)).not.toContain('@');
  });

  it.each([
    'description',
    'eyebrow',
    'title',
    'lead',
    'sections',
    'storageHeading',
    'storageTime',
    'storageTimeDraft',
    'contactHeading',
    'contactText',
  ])('rejects content without privacy.%s', (key) => {
    const data = clone();
    delete data.privacy[key];
    expect(() => parseContent(data, 'content.json')).toThrow(new RegExp(`privacy\\.${key}`));
  });

  it('rejects an empty storage time', () => {
    const data = clone();
    data.privacy.storageTime = ' ';
    expect(() => parseContent(data, 'content.json')).toThrow(/privacy\.storageTime/);
  });

  it('rejects a page without sections', () => {
    const data = clone();
    data.privacy.sections = [];
    expect(() => parseContent(data, 'content.json')).toThrow(/privacy\.sections/);
  });

  it('rejects a section without paragraphs', () => {
    const data = clone();
    data.privacy.sections[0].paragraphs = [];
    expect(() => parseContent(data, 'content.json')).toThrow(/privacy\.sections\.0\.paragraphs/);
  });

  it('rejects an empty paragraph', () => {
    const data = clone();
    data.privacy.sections[1].paragraphs[0] = '';
    expect(() => parseContent(data, 'content.json')).toThrow(/privacy\.sections\.1\.paragraphs\.0/);
  });
});

describe('resolveServiceSlug', () => {
  it.each(['boligfoto', 'video', 'tomt-naeringsbygg', 'annet-dronefoto'] as const)(
    'keeps the known slug %s',
    (slug) => {
      expect(resolveServiceSlug(slug)).toBe(slug);
    },
  );

  it.each([[undefined], [''], ['droner'], ['VIDEO'], [['video', 'video']]])(
    'falls back to boligfoto for %j',
    (value) => {
      expect(resolveServiceSlug(value)).toBe('boligfoto');
    },
  );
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
    ['booking', 'addressHint'],
    ['booking', 'submitButton'],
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
