import { describe, expect, it } from 'vitest';
import { transitionHref, type ClickedLink, type LinkClick } from './drone-link';

const ORIGIN = 'https://dimmen.example';
const PLAIN: LinkClick = {
  button: 0,
  altKey: false,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  defaultPrevented: false,
};

const link = (href: string, extra: Partial<ClickedLink> = {}): ClickedLink => ({
  href: href.includes(':') ? href : `${ORIGIN}${href}`,
  target: '',
  download: false,
  ...extra,
});

const from = (pathname: string) => ({ origin: ORIGIN, pathname });

describe('transitionHref (Story 7.2)', () => {
  it.each([
    ['/galleri', '/galleri'],
    ['/bestill?service=video', '/bestill?service=video'],
    ['/kontakt#innhold', '/kontakt#innhold'],
  ])('flies to the internal page %s', (href, expected) => {
    expect(transitionHref(PLAIN, link(href), from('/'))).toBe(expected);
  });

  it('flies when the link says target="_self"', () => {
    expect(transitionHref(PLAIN, link('/galleri', { target: '_self' }), from('/'))).toBe(
      '/galleri',
    );
  });

  it.each([
    ['Ctrl', { ctrlKey: true }],
    ['Cmd', { metaKey: true }],
    ['Shift', { shiftKey: true }],
    ['Alt', { altKey: true }],
    ['the middle button', { button: 1 }],
    ['an already handled click', { defaultPrevented: true }],
  ])('leaves a click with %s to the browser', (_name, change) => {
    expect(transitionHref({ ...PLAIN, ...change }, link('/galleri'), from('/'))).toBeNull();
  });

  it.each([
    ['a new tab', link('/galleri', { target: '_blank' })],
    ['a download', link('/galleri', { download: true })],
    ['another site', link('https://example.com/galleri')],
    ['an e-mail address', link('mailto:hei@example.com')],
    ['a phone number', link('tel:+4700000000')],
    ['a file', link('/bilder/bilde-01.jpg')],
    ['an empty address', { href: '', target: '', download: false }],
  ])('leaves %s to the browser', (_name, clicked) => {
    expect(transitionHref(PLAIN, clicked, from('/'))).toBeNull();
  });

  it.each([
    ['an anchor on the same page', '/galleri#innhold'],
    ['another query on the same page', '/galleri?kategori=video'],
    ['the current page', '/galleri'],
  ])('does not fly for %s', (_name, href) => {
    expect(transitionHref(PLAIN, link(href), from('/galleri'))).toBeNull();
  });

  it.each([
    ['to the admin page', '/admin', '/'],
    ['to the admin sign-in', '/admin/logg-inn', '/'],
    ['from the admin page', '/', '/admin'],
  ])('does not fly %s', (_name, href, current) => {
    expect(transitionHref(PLAIN, link(href), from(current))).toBeNull();
  });
});
