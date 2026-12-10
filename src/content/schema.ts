import { z } from 'zod';

/** Fixed service keys (AD-6, AD-15). Used in URLs, forms and the database. */
export const SERVICE_SLUGS = [
  'boligfoto',
  'video',
  'tomt-naeringsbygg',
  'annet-dronefoto',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

const nonEmpty = z.string().trim().min(1);

/** Every image needs alt text (AR-12). Later stories add image lists that use this. */
export const imageSchema = z.object({
  src: nonEmpty,
  alt: nonEmpty,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const serviceSchema = z.object({
  slug: z.enum(SERVICE_SLUGS),
  name: nonEmpty,
  /** Whole kroner per job, e.g. 2000. */
  priceNok: z.number().int().positive(),
});

/** Labels for the five menu items. The routes are fixed in code (src/components/routes.ts). */
export const navigationSchema = z.object({
  home: nonEmpty,
  services: nonEmpty,
  gallery: nonEmpty,
  about: nonEmpty,
  contact: nonEmpty,
});

export type NavigationKey = keyof z.infer<typeof navigationSchema>;

/** Texts of the shared page frame (Story 1.2): skip links, menu, order button, footer. */
export const frameSchema = z.object({
  skipToContent: nonEmpty,
  skipToOrder: nonEmpty,
  mainMenuLabel: nonEmpty,
  mobileMenuLabel: nonEmpty,
  menuButton: nonEmpty,
  orderButton: nonEmpty,
  footerMenuLabel: nonEmpty,
  phoneLabel: nonEmpty,
  copyright: nonEmpty,
  privacyLink: nonEmpty,
});

export const contentSchema = z.object({
  site: z.object({
    name: nonEmpty,
    description: nonEmpty,
  }),
  navigation: navigationSchema,
  frame: frameSchema,
  home: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
  }),
  notFound: z.object({
    title: nonEmpty,
    text: nonEmpty,
    homeLink: nonEmpty,
    orderLink: nonEmpty,
  }),
  services: z
    .array(serviceSchema)
    .length(4)
    .refine((services) => new Set(services.map((service) => service.slug)).size === 4, {
      error: 'Each of the four service slugs must appear exactly once',
    }),
  social: z.array(z.object({ name: nonEmpty, url: z.url({ protocol: /^https?$/ }) })).optional(),
});

export type Content = z.infer<typeof contentSchema>;
export type Service = z.infer<typeof serviceSchema>;

/**
 * Validates content. Throws an error that names the file and the path of every
 * invalid value, e.g. `services.1.priceNok`, so a broken content.json stops the build.
 */
export function parseContent(data: unknown, source: string): Content {
  const result = contentSchema.safeParse(data);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `- ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid content in ${source}:\n${problems}`);
  }
  return result.data;
}
