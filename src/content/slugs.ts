/**
 * Fixed service keys (AD-6, AD-15). Used in URLs, forms and the database.
 * In a file of its own, so Client Components can use them without loading the schema.
 */
export const SERVICE_SLUGS = [
  'boligfoto',
  'video',
  'tomt-naeringsbygg',
  'annet-dronefoto',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
