import rawContent from './content.json';
import { parseContent, type Service, type ServiceSlug } from './schema';

export { SERVICE_SLUGS } from './schema';
export type { Content, Service, ServiceSlug } from './schema';

/** The site content, validated when the module loads (AD-6). Read content only from here. */
export const content = parseContent(rawContent, 'src/content/content.json');

export function getService(slug: ServiceSlug): Service {
  const service = content.services.find((candidate) => candidate.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}
