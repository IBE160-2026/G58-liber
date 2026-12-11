import { describe, expect, it } from 'vitest';
import { content } from '@/content';
import { orderHref, serviceRoute } from './paths';

// Story 3.3, FR-6: «Bestill tjeneste» preselects the service only on its own page.
describe('orderHref', () => {
  it.each(content.services.map((service) => service.slug))('preselects %s on its page', (slug) => {
    expect(orderHref(serviceRoute(slug))).toBe(`/bestill?service=${slug}`);
  });

  it.each(['/', '/tjenester', '/tjenester/ukjent', '/tjenester/video/mer', '/kontakt'])(
    'leads to the plain booking from %s',
    (pathname) => {
      expect(orderHref(pathname)).toBe('/bestill');
    },
  );
});
