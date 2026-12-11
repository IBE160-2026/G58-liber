// The fixed addresses (AD-15). No content is imported here, so Client Components can
// use this file.
import { SERVICE_SLUGS, type ServiceSlug } from '@/content/slugs';

export const ROUTES = {
  home: '/',
  order: '/bestill',
  services: '/tjenester',
  gallery: '/galleri',
  about: '/om-oss',
  contact: '/kontakt',
  privacy: '/personvern',
} as const;

/** The page of one service (Story 3.3). */
export const serviceRoute = (slug: ServiceSlug) => `${ROUTES.services}/${slug}`;

/** The booking with a service already chosen. */
export const orderServiceRoute = (slug: ServiceSlug) => `${ROUTES.order}?service=${slug}`;

/**
 * Where «Bestill tjeneste» leads from the page at `pathname`: from a service page, to the
 * booking with that service chosen; from every other page, to the booking (FR-6).
 */
export function orderHref(pathname: string): string {
  const slug = SERVICE_SLUGS.find((candidate) => pathname === serviceRoute(candidate));
  return slug ? orderServiceRoute(slug) : ROUTES.order;
}
