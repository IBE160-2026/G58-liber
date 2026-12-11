import { content } from '@/content';
import type { NavigationKey } from '@/content/schema';
import { ROUTES } from './paths';

export { ROUTES };

/** The five menu items, in menu order (Story 1.2). Labels come from content.json. */
export const NAV_ROUTES: ReadonlyArray<{ key: NavigationKey; href: string }> = [
  { key: 'home', href: '/' },
  { key: 'services', href: ROUTES.services },
  { key: 'gallery', href: ROUTES.gallery },
  { key: 'about', href: ROUTES.about },
  { key: 'contact', href: ROUTES.contact },
];

export type NavItem = { href: string; label: string };

/** The menu items with their labels from content.json. */
export function getNavItems(): NavItem[] {
  return NAV_ROUTES.map(({ key, href }) => ({ href, label: content.navigation[key] }));
}
