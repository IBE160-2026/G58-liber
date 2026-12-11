import { content } from '@/content';
import type { NavigationKey } from '@/content/schema';

/** Fixed routes (AD-15). Labels come from content.json; only the paths live here. */
export const ROUTES = {
  home: '/',
  order: '/bestill',
  services: '/tjenester',
  contact: '/kontakt',
  privacy: '/personvern',
} as const;

/** The five menu items, in menu order (Story 1.2). */
export const NAV_ROUTES: ReadonlyArray<{ key: NavigationKey; href: string }> = [
  { key: 'home', href: '/' },
  { key: 'services', href: ROUTES.services },
  { key: 'gallery', href: '/galleri' },
  { key: 'about', href: '/om-oss' },
  { key: 'contact', href: ROUTES.contact },
];

export type NavItem = { href: string; label: string };

/** The menu items with their labels from content.json. */
export function getNavItems(): NavItem[] {
  return NAV_ROUTES.map(({ key, href }) => ({ href, label: content.navigation[key] }));
}
