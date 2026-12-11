# Epic 2 Context: Kunden kan stille spørsmål og finne Andreas

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

A customer can send a short question from the footer of any public page and see «Melding sendt kl. HH:MM», read a FAQ in the footer, find Andreas' phone and e-mail on a contact page, and read a short privacy statement. The privacy page comes first because the footer and the booking form already link to `/personvern` from Epic 1, and because it introduces the shared sub-page header that Kontakt, Tjenester, tjenestesidene and Om reuse. Final deadline 15 Dec 23:59; Epic 7 is cut, so the remaining epics must fit before then.

## Stories

- Story 2.1: Personvernerklæringen
- Story 2.2: Sende et spørsmål fra bunnseksjonen
- Story 2.3: FAQ i bunnseksjonen
- Story 2.4: Kontaktsiden
- Story 2.5: Plass til sosiale lenker (Should)

## Requirements & Constraints

- **Privacy statement:** short; says what is collected (booking: service, address, desired date, name, e-mail, phone; message: name, e-mail, message), why (only to handle the booking or enquiry), who receives it (Andreas by e-mail, stored in a database), how long it is kept, that a logged-in admin can see it and the admin area uses one necessary login cookie, that public pages set no cookies and use no analytics or tracking, and how to contact Andreas about one's data. Linked from the footer and from both forms. Not in the menu.
- **Storage time is not agreed with Andreas yet:** keep it as its own content field with a default text clearly marked as a draft, to be approved before launch.
- **Contact page:** e-mail as `mailto:` and phone as `tel:` links from env values, coverage area (Oslo, Asker, Drammen, Lillestrøm), «Svar innen 24 timer», an unfilled link to `/bestill`. No embedded map, no postal address, no third-party scripts.
- **Contact form (footer):** name, e-mail, message only; saved, then sent to Andreas; «Melding sendt» only when both succeed; otherwise text is kept and an error offers another contact route. Customer receipt e-mail on first successful send.
- **FAQ:** at least four questions (delivery, price, bad weather → moved to first suitable day, delivery time 1–3 days), plus free cancellation/rescheduling; never mentions payment method; prices pulled from the services in content, not typed into FAQ text; marked as draft for Andreas.
- **Social links (Should):** optional `https` links in content; nothing rendered when absent; plain links, no embeds or trackers.
- **Privacy (global):** public pages set no cookies and use no browser storage; no analytics, tracking, embedded maps or videos. Only exception is the admin session cookie.
- **Text:** Norwegian bokmål, du-form, short and calm, no exclamation marks or emojis, no «vi» on public pages and forms. Never mention Andreas' certificate number, private address or other personal data.
- **SEO:** each page has its own title and description.
- **Definition of done:** all ACs, Vitest (and Playwright for user flows, with axe), ESLint, Prettier, `tsc`, Vitest, `next build` and Playwright green, keyboard/screen reader checked, story committed on the epic branch `epic/2-kontakt`. One PR for the rest of the epic (AD-13, changed 2026-12-11), merged by ML, at most one migration per PR.

## Technical Decisions

- **Content:** all customer-facing text, FAQ, privacy text (with a storage-time field) and social links live in `src/content/content.json`, read only through `src/content/index.ts`, validated by the Zod schema in `src/content/schema.ts`; an invalid or incomplete file stops the build with a clear error. System texts (field errors, e-mail templates) live in `src/server/messages.ts`.
- **Contact details:** `CONTACT_EMAIL`/`CONTACT_PHONE` are validated in `src/server/config.ts` and reach pages only through `getPublicContact()`; the same e-mail receives bookings and messages. `.env.example` holds test values only.
- **Rendering:** public pages are Server Components prerendered from content, sharing the public layout (header, footer, order button). `'use client'` only for menu, forms' state and similar. Each page exports `generateMetadata`. No web fonts.
- **Routes:** `/personvern` and `/kontakt` are fixed routes in the public layout. The order button is hidden only on `/bestill` and `/admin`.
- **Forms (2.2):** reuse the shared form component, `<SpamFields />`, `ActionResult` and the save-then-send path via `notifyOwner('contact', id)` from Epic 1; table `contact_message` already exists from Story 1.1; idempotent on `submissionId`; works without JavaScript via `<form action>`.
- **Layers:** imports only go downward (`app`/`components` → `server/actions` → `server/services` → `server/db`/`email`), enforced by ESLint.
- **Styling:** CSS variables generated from DESIGN tokens, plain CSS or CSS Modules; code/file names in English, UI text in Norwegian; components `PascalCase`, files `kebab-case`.
- **Testing:** Vitest beside the code with in-memory PGlite; Playwright in `e2e/` against `next build` + `next start`, with axe and no network.

## UX & Interaction Patterns

- **Sub-page header (shared component):** eyebrow (system monospace, uppercase, `accent`), `h1`, ingress and a divider line below. Headings use one sans-serif at weight 500, no italic/serif or highlighted words. The epics ask for the `h1` «in two lines» while DESIGN says «one line»; resolve per story.
- **Frame:** same layout as other public pages; one `h1`; current menu item gets `aria-current="page"` (privacy is not in the menu).
- **Footer:** two columns from 900 px (contact form left, FAQ right; stacked on mobile); link row, phone link, space for social links, © linking to `/personvern`; no placeholder links.
- **FAQ items:** `<details>` at least 60 px high with divider, «+» rotating to «×» (no rotation under `prefers-reduced-motion`), several may be open, two-tone focus ring on `summary`, works without JS.
- **Links/buttons:** tap targets ≥ 48 px; «Bestill tjeneste» stays the only filled button; other actions are ghost or text links.
- **Forbidden:** popups, chat, cookie banners, carousels, pressure language.

## Cross-Story Dependencies

- Depends on Epic 1 (frame, footer, content loader, form component, spam protection, `notifyOwner`, contact table). Story 2.1 does not need Story 1.5.
- 2.1's sub-page header is reused by 2.4 and later by Tjenester, tjenestesidene (Epic 3) and Om (Epic 4).
- 2.2 and 2.3 fill the footer slots reserved in Story 1.2; 2.5 adds social links to the footer.
