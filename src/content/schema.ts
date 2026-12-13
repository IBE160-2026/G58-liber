import { z } from 'zod';
import { SERVICE_SLUGS } from './slugs';

export { SERVICE_SLUGS, type ServiceSlug } from './slugs';

const nonEmpty = z.string().trim().min(1);

/** Every image needs alt text and fixed dimensions (AR-12, AR-23). */
export const imageSchema = z.object({
  /** A file in public/bilder/, made by `npm run images`. */
  src: z.string().regex(/^\/bilder\/[a-z0-9-]+\.jpg$/, {
    error: 'Must be a file in /bilder/, e.g. /bilder/hus.jpg',
  }),
  alt: nonEmpty,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const serviceSchema = z.object({
  slug: z.enum(SERVICE_SLUGS),
  name: nonEmpty,
  /** Whole kroner per job, e.g. 2000. */
  priceNok: z.number().int().positive(),
  /** A few words for the row on the front page. Never with a price (FR-2). */
  summary: nonEmpty,
  /** What the service is, in one or two sentences. */
  lead: nonEmpty,
  /** How much the customer gets, e.g. «Eks. 10–20 bilder» (FR-5). */
  amount: nonEmpty,
  /** The first is the main picture. A service without pictures has an empty list. */
  images: z.array(imageSchema),
});

export type ContentImage = z.infer<typeof imageSchema>;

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

/** Texts of the booking page (Story 1.3). Service names and prices come from `services`. */
export const bookingSchema = z.object({
  description: nonEmpty,
  eyebrow: nonEmpty,
  title: nonEmpty,
  intro: nonEmpty,
  requiredNote: nonEmpty,
  serviceLegend: nonEmpty,
  labels: z.object({
    address: nonEmpty,
    desiredDate: nonEmpty,
    name: nonEmpty,
    email: nonEmpty,
    phone: nonEmpty,
  }),
  addressHint: nonEmpty,
  /** Shown after a formatted price, e.g. «2 000 kr». */
  currency: nonEmpty,
  /** «Du bestiller <tjeneste> · <pris> <currency> <summarySuffix>». */
  summaryPrefix: nonEmpty,
  summarySuffix: nonEmpty,
  /** The four checked points on the desktop summary card (FR-4, FR-5). */
  summaryPoints: z.array(nonEmpty).length(4),
  privacyLink: nonEmpty,
  /** After `privacyLink`: the link opens in a new tab. */
  newTabNote: nonEmpty,
  submitButton: nonEmpty,
  /** «Sender …» while the booking is on its way (Story 1.4). */
  submitPending: nonEmpty,
  /** «Bestilling sendt kl.», followed by HH:MM. */
  sentPrefix: nonEmpty,
  /** Under the confirmation. Never says the time is agreed. */
  sentNote: nonEmpty,
  /** Text link that unlocks and clears the form after a sent booking. */
  newBooking: nonEmpty,
  /** In the alert region after `SEND_FAILED` or `SPAM` (Story 1.5), followed by the two links. */
  sendFailed: nonEmpty,
  /** «Ring <telefon>»: the `tel:` link after a send error. */
  callLink: nonEmpty,
  /** «Send e-post til <adresse>»: the `mailto:` link after a send error. */
  emailLink: nonEmpty,
});

export type BookingTexts = z.infer<typeof bookingSchema>;

/** Texts of the contact form in the footer (Story 2.2). */
export const contactFormSchema = z.object({
  heading: nonEmpty,
  lead: nonEmpty,
  requiredNote: nonEmpty,
  labels: z.object({
    name: nonEmpty,
    email: nonEmpty,
    message: nonEmpty,
  }),
  privacyLink: nonEmpty,
  /** After `privacyLink`: the link opens in a new tab. */
  newTabNote: nonEmpty,
  /** The outlined button «Send melding». */
  submitButton: nonEmpty,
  submitPending: nonEmpty,
  /** «Melding sendt kl.», followed by HH:MM. */
  sentPrefix: nonEmpty,
  /** In the alert region after `SEND_FAILED` or `SPAM`, followed by the two links. */
  sendFailed: nonEmpty,
  callLink: nonEmpty,
  emailLink: nonEmpty,
});

export type ContactFormTexts = z.infer<typeof contactFormSchema>;

/** Questions and answers in the footer (Story 2.3). */
export const faqSchema = z.object({
  heading: nonEmpty,
  lead: nonEmpty,
  /** True until Andreas has approved the questions and answers. Never shown on the page. */
  draft: z.boolean(),
  items: z
    .array(
      z.object({
        question: nonEmpty,
        answer: nonEmpty,
        /** Text of a link to the prices under «Tjenester», so no price is typed here. */
        servicesLink: nonEmpty.optional(),
      }),
    )
    .min(4),
});

export type FaqTexts = z.infer<typeof faqSchema>;

/** Texts of the services page. Names and prices come from `services`. */
export const servicesPageSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  eyebrow: nonEmpty,
  lead: nonEmpty,
  /** «Bestill», followed by the service name. */
  orderLink: nonEmpty,
  /** Under the price. Never «inkl. mva.» or «eks. mva.» (FR-4). */
  priceNote: nonEmpty,
});

/** The fact list under the services (FR-5). Every text is required. */
export const factsSchema = z.object({
  eyebrow: nonEmpty,
  heading: nonEmpty,
  priceLabel: nonEmpty,
  /** «Alt er med i prisen», also in each service's checked list. */
  priceText: nonEmpty,
  /** The text itself is `services[].amount`. */
  amountLabel: nonEmpty,
  deliveryLabel: nonEmpty,
  delivery: nonEmpty,
  rightsLabel: nonEmpty,
  rights: nonEmpty,
  areaLabel: nonEmpty,
  area: nonEmpty,
  airspaceLabel: nonEmpty,
  /** The reservation about airports and restricted airspace. */
  airspace: nonEmpty,
});

/** Texts of the page of one service (Story 3.3). */
export const servicePageSchema = z.object({
  /** «Les mer», followed for screen readers by `readMoreAbout` and the service name. */
  readMore: nonEmpty,
  readMoreAbout: nonEmpty,
  moreImages: nonEmpty,
  /** Heading above the links to the three other services. */
  otherServices: nonEmpty,
  backLink: nonEmpty,
});

/** Technical figures about the drone. Shown only on the Video page (FR-20, NFR-8). */
export const videoSpecsSchema = z.object({
  heading: nonEmpty,
  items: z.array(z.object({ label: nonEmpty, text: nonEmpty })).min(1),
});

/**
 * Texts of the contact page (Story 2.4). Phone and e-mail are not here: the page gets
 * them from the environment (AD-7).
 */
export const contactPageSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  emailLabel: nonEmpty,
  phoneLabel: nonEmpty,
  areaLabel: nonEmpty,
  /** Where Dimmen takes jobs. */
  area: nonEmpty,
  responseLabel: nonEmpty,
  /** «Svar innen 24 timer». */
  responseTime: nonEmpty,
  /** The unfilled link to /bestill. */
  orderLink: nonEmpty,
});

/**
 * Texts of the privacy page (Story 2.1). The contact e-mail is not here: the page gets it
 * from the environment (AD-7).
 */
export const privacySchema = z.object({
  description: nonEmpty,
  eyebrow: nonEmpty,
  title: nonEmpty,
  lead: nonEmpty,
  sections: z.array(z.object({ heading: nonEmpty, paragraphs: z.array(nonEmpty).min(1) })).min(1),
  storageHeading: nonEmpty,
  /** How long the data is kept. Its own field, so it can be approved on its own. */
  storageTime: nonEmpty,
  /** True until Andreas has approved `storageTime`. Never shown on the page. */
  storageTimeDraft: z.boolean(),
  contactHeading: nonEmpty,
  /** Shown above the e-mail link. */
  contactText: nonEmpty,
});

export type PrivacyTexts = z.infer<typeof privacySchema>;

/** The four-picture mosaic with its heading, on the front page and on «Om oss» (Story 6.3, 4.5). */
export const examplesSchema = z.object({
  eyebrow: nonEmpty,
  heading: nonEmpty,
  text: nonEmpty,
  galleryLink: nonEmpty,
  items: z.array(z.object({ service: z.enum(SERVICE_SLUGS), image: imageSchema })).length(4),
});

export type Examples = z.infer<typeof examplesSchema>;

/** Three big figures. Only what Andreas promises or has: no prices and no statistics (NFR-8). */
export const numbersSchema = z.array(z.object({ value: nonEmpty, text: nonEmpty })).length(3);

export type BigNumber = z.infer<typeof numbersSchema>[number];

/** The band at the bottom of a page: a heading and one line of text over the page's link. */
export const closingSchema = z.object({ heading: nonEmpty, text: nonEmpty });

/** Texts and pictures of the front page (Epic 6). */
export const homeSchema = z.object({
  /** True until Andreas has approved the front page texts. Never shown on the page. */
  draft: z.boolean(),
  eyebrow: nonEmpty,
  /** The page's only `h1`. */
  title: nonEmpty,
  /** The line under the heading: what you get, and who it is for. */
  lead: nonEmpty,
  /** The trust line (FR-3): area, response time and delivery time. */
  trust: z.array(nonEmpty).length(3),
  /** The picture behind the text at the top, and the first one in the house film. */
  image: imageSchema,
  /**
   * The house film (Story 7.1): three more pictures of the same house, and the button.
   * Each picture is framed by its place in the list (house-film.module.css), so check the
   * framing when one is swapped. Their `alt` is not shown: `image.alt` describes the house.
   */
  film: z.object({
    pauseLabel: nonEmpty,
    images: z.array(imageSchema).length(3),
  }),
  /** The heading over the four service rows, and the short description of the company. */
  services: z.object({
    eyebrow: nonEmpty,
    heading: nonEmpty,
    /** What the company is and does. No «vi», no prices and nothing about Andreas (FR-2). */
    about: nonEmpty,
    /** The text link to /tjenester, where the prices are. */
    pricesLink: nonEmpty,
  }),
  /** The pictures in the mosaic, each with the service it is from (FR-2, Story 6.3). */
  examples: examplesSchema,
  /** Three big figures. Only what Andreas promises: no prices and no statistics (NFR-8). */
  numbers: numbersSchema,
  /** «Slik bestiller du»: from the order to the finished pictures, in three steps. */
  steps: z.object({
    eyebrow: nonEmpty,
    heading: nonEmpty,
    text: nonEmpty,
    items: z.array(z.object({ title: nonEmpty, text: nonEmpty })).length(3),
  }),
  /** The band at the bottom of the page, over the last order button. */
  closing: closingSchema,
});

/**
 * Texts and pictures of «Om oss» (Story 4.5, FR-20). No insurance, certificate number,
 * personal data or QR code (NFR-7). Everything is a draft until Andreas approves it (Q-15).
 */
export const aboutSchema = z.object({
  /** The page's only `h1`, and the title in the tab: «Om Andreas». */
  title: nonEmpty,
  description: nonEmpty,
  /** True until Andreas has approved the texts. Never shown on the page. */
  draft: z.boolean(),
  profile: z.object({
    /** Over the presentation. Not the name: the presentation says who Andreas is. */
    heading: nonEmpty,
    /** Shown in 4:5. Left out until a picture of Andreas exists: no picture, no placeholder. */
    image: imageSchema.optional(),
    /** In the first person. */
    paragraphs: z.array(nonEmpty).min(1),
  }),
  numbers: numbersSchema,
  examples: examplesSchema,
  facts: z.object({
    eyebrow: nonEmpty,
    heading: nonEmpty,
    items: z.array(z.object({ label: nonEmpty, text: nonEmpty })).min(1),
  }),
  /** The text link to /bestill is not filled, so «Bestill tjeneste» stays the only filled button. */
  closing: closingSchema.extend({ link: nonEmpty }),
});

export type AboutTexts = z.infer<typeof aboutSchema>;

/** Texts and pictures of the gallery (Story 4.1). */
export const gallerySchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  /** True until Andreas has approved the captions. Never shown on the page. */
  draft: z.boolean(),
  /** Under every picture (FR-28). */
  credit: nonEmpty,
  /** «Forstørr bilde:», in front of the picture's alt text in the name of the button (Story 4.2). */
  enlarge: nonEmpty,
  /** The button that closes the lightbox. */
  close: nonEmpty,
  /** The names of the arrow buttons in the lightbox (Story 4.4). */
  previous: nonEmpty,
  next: nonEmpty,
  /** The word in the counter: «3 av 8». */
  of: nonEmpty,
  items: z
    .array(
      z.object({
        /** The service the picture is from. Its name links to the service page. */
        service: z.enum(SERVICE_SLUGS),
        /** A few words under the picture. No address, people or number plates (FR-16). */
        text: nonEmpty,
        image: imageSchema,
      }),
    )
    .min(1),
});

export const contentSchema = z.object({
  site: z.object({
    name: nonEmpty,
    description: nonEmpty,
  }),
  navigation: navigationSchema,
  frame: frameSchema,
  home: homeSchema,
  notFound: z.object({
    title: nonEmpty,
    text: nonEmpty,
    homeLink: nonEmpty,
    orderLink: nonEmpty,
  }),
  booking: bookingSchema,
  contactForm: contactFormSchema,
  faq: faqSchema,
  contactPage: contactPageSchema,
  servicesPage: servicesPageSchema,
  facts: factsSchema,
  servicePage: servicePageSchema,
  videoSpecs: videoSpecsSchema,
  gallery: gallerySchema,
  about: aboutSchema,
  privacy: privacySchema,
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
