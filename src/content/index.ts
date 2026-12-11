import rawContent from './content.json';
import { parseContent, SERVICE_SLUGS, type Service, type ServiceSlug } from './schema';

export { SERVICE_SLUGS } from './schema';
export type {
  AboutTexts,
  BigNumber,
  BookingTexts,
  ContactFormTexts,
  Content,
  ContentImage,
  Examples,
  FaqTexts,
  PrivacyTexts,
  Service,
  ServiceSlug,
} from './schema';

/** The site content, validated when the module loads (AD-6). Read content only from here. */
export const content = parseContent(rawContent, 'src/content/content.json');

export function getService(slug: ServiceSlug): Service {
  const service = content.services.find((candidate) => candidate.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** The service preselected on /bestill. */
export const DEFAULT_SERVICE_SLUG: ServiceSlug = 'boligfoto';

/**
 * `?service=` on /bestill (AD-15): a known slug is used as is; a missing, unknown or
 * repeated value (an array) falls back to Boligfoto.
 */
export function resolveServiceSlug(value: string | string[] | undefined): ServiceSlug {
  return typeof value === 'string' && (SERVICE_SLUGS as readonly string[]).includes(value)
    ? (value as ServiceSlug)
    : DEFAULT_SERVICE_SLUG;
}
