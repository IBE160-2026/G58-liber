# Epic 1 Context: Kunden kan bestille, og Andreas får bestillingen

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

A customer (typically a real-estate broker on mobile) opens the site, taps «Bestill tjeneste», fills in five fields and sees «Bestilling sendt kl. HH:MM». The booking is stored first, the owner (Andreas) receives it by e-mail (written as `.eml` to `mail-out/` in test mode), and the customer gets a confirmation e-mail. If sending fails, nothing is lost: the row stays marked as not sent and `npm run unsent` lists it. This epic delivers the core value of the site plus the shared page frame, form component, spam protection and test setup that every later epic reuses. Story 1.1 (foundation) is done and merged; the prerequisite (design branch merged, CI running) is done. Milestone: 1.2 and 1.3 on 11 Dec, 1.4 and 1.5 on 12 Dec (Epic 1 complete that evening); final deadline 15 Dec 23:59.

## Stories

- Story 1.1: Fundament – prosjektet kan startes, testes og bygges videre på (done)
- Story 1.2: Sidens ramme, logo og en enkel forside
- Story 1.3: Velge tjeneste og fylle ut bestillingen
- Story 1.4: Sende bestillingen og få bekreftelse
- Story 1.5: Når noe går galt

## Requirements & Constraints

- **Above the fold (390 × 844):** the front page shows «Dimmen Dronefoto», «Dimmen tar bildene med egen drone og sender dem til deg på e-post.» and «Bestill tjeneste» without scrolling. Text comes from `content.json`; page title contains «Dimmen Dronefoto». No text may imply Dimmen sells drones.
- **Order button always reachable:** «Bestill tjeneste» is visible on every public page except `/bestill` and `/admin`, follows scrolling, never covers text, fields or the focused element (also at 360 px), and is keyboard reachable. Never more than one filled primary button visible.
- **Booking form:** service choice (four services) plus five required visible fields (address, desired date, name, e-mail, phone). No payment, calendar or free text. Valid e-mail/phone format; date not in the past ("today" in Europe/Oslo). The server re-checks everything; an invalid booking is neither stored nor sent.
- **Confirmation semantics:** «Bestilling sendt kl. HH:MM» appears only after the booking is stored AND the owner e-mail is sent. If only the customer e-mail fails, still confirm (log a short code, no personal data). On failure: error message with another contact route (phone + e-mail links), all input kept. Text never claims the time is agreed or images delivered.
- **Owner e-mail** contains service name, price, address, desired date, name, e-mail, phone, sent to `CONTACT_EMAIL`. **Customer e-mail** summarises the order, says Andreas confirms the time, images arrive as a link by e-mail, and he replies within 24 hours; promises nothing more.
- **Spam:** honeypot `website` + minimum time `SPAM_MIN_MS` (3000 default, 0 in Playwright), server-checked, no cookies or third parties. Rejected submissions are not stored and are shown as an ordinary error (never reveal the spam check).
- **Storage:** every valid booking is stored before any e-mail, with all fields, received time and e-mail status. Only logged-in admin may read it.
- **Privacy:** public pages set no cookies and use no `localStorage`/`sessionStorage`; no analytics or third-party scripts; no personal data in logs or terminal output.
- **Accessibility (WCAG 2.1 AA):** keyboard-only booking end to end, visible labels, contrast, 200 % zoom and reflow at 320 px without horizontal scroll, all tap targets ≥ 48 × 48 px, works from 360 px in current major browsers. Mobile first.
- **Language and tone:** Norwegian bokmål, du-form, no exclamation marks or emojis, no «vi» on front page and forms. Button labels: «Bestill tjeneste», «Send bestilling», «Sender …».
- **Definition of done:** all ACs met, automated tests (Vitest; Playwright for user flows), CI green (ESLint, Prettier, `tsc`, Vitest, `next build`, Playwright), keyboard and screen reader checked, PR merged by ML, at most one new migration per PR.

## Technical Decisions

- **Layers and imports:** imports only go downward (`src/app`/`src/components` → `src/server/actions` → `src/server/services` → `src/server/db`/`email`). Client Components may import only Server Functions from `src/server`. Server Components in `src/app` may additionally import `requireAdmin`/`auth`, `getPublicContact`, read functions in `services/admin.ts`, and system texts in `src/server/messages.ts`. ESLint `no-restricted-imports` enforces this. Only `*-actions.ts` files carry `'use server'`; `services` uses no Next.js APIs and receives `deps` (db, email sender, owner e-mail) so it is testable.
- **Content vs system text:** customer-facing text, prices, services and slugs live only in `src/content/content.json`, read only via `src/content/index.ts` (Zod-validated). System texts (field errors, e-mail templates) live in `src/server/messages.ts`. No prices or copy hard-coded in components. Slugs: `boligfoto`, `video`, `tomt-naeringsbygg`, `annet-dronefoto`. Prices: Foto 2 000 kr, Video 3 000 kr, stored as whole-krone integers, formatted only on display.
- **Contact details:** `CONTACT_EMAIL`/`CONTACT_PHONE` reach pages only through `getPublicContact()`; the same e-mail is the recipient of bookings.
- **Form contract:** each form posts via `<form action>` to a Server Function that validates with the shared Zod schemas and returns `ActionResult`: `{ ok: true, sentAt }` or `{ ok: false, error, fieldErrors?, values? }`, `error` ∈ `VALIDATION | SPAM | SEND_FAILED | UNAUTHORIZED`. Fixed field names everywhere: `service`, `address`, `desiredDate`, `name`, `email`, `phone`, `website`, `startedAt`, `submissionId`. Browser validation uses HTML attributes only. Exceptions are never sent to the browser.
- **Save-then-send (single path):** store with `emailStatus = 'pending'` → `notifyOwner('booking', id)` claims the row with a conditional update (`pending`/`failed` → `sending`), sends, sets `sent` or `failed` → customer confirmation only on the first successful send. `notifyOwner` is the only code that changes `emailStatus`. Price is looked up server-side from the slug, never taken from the form.
- **Idempotency:** `submissionId` (UUID created in the browser, unique index). A resubmission with the same id stores no new row but retries `notifyOwner`; the customer gets at most one confirmation e-mail. Without JavaScript the time check and client id fall away (server generates the id); honeypot still applies.
- **E-mail:** `EmailSender` interface; default `EMAIL_MODE=file` writes `.eml` to `mail-out/` and a short PII-free terminal line. Tests use a fake sender that can be told to fail.
- **Rendering:** public pages are Server Components prerendered from `content.json`; `'use client'` only for the menu and form state. `/bestill` is the only public page rendered per request (reads `?service=`). Unknown/missing `service` → `boligfoto`. Each page has its own title/description via `generateMetadata`. No web fonts.
- **Time:** timestamps stored as `timestamptz` UTC, shown in Europe/Oslo; `desired_date` is `date`. HH:MM is formatted by hand with a colon, not `toLocaleTimeString`.
- **Routes:** `/`, `/tjenester`, `/tjenester/[slug]`, `/galleri`, `/om-oss`, `/kontakt`, `/bestill`, `/personvern`, `/admin`, `/admin/logg-inn`, plus 404. Public pages share one layout; `/admin` has its own simple layout without footer or order button.
- **Styling:** colours and sizes only as CSS variables generated from the `DESIGN.md` token frontmatter, in plain CSS or CSS Modules. Code, file and table names in English; user-facing text in Norwegian; components `PascalCase`, files `kebab-case`.
- **Ops script:** `npm run unsent` lists `pending`, `failed` and `sending` older than 10 minutes (type, id, time, service, status; no name/e-mail/phone/address) and refuses to run while the dev server holds the database.
- **Testing:** Vitest beside the code (`*.test.ts`) with in-memory PGlite via `createTestDeps()`; Playwright in `e2e/` against `next build` + `next start` with its own data dir, axe checks, no network.

## UX & Interaction Patterns

- **Look:** dark graphite surfaces, light text, one light fill colour reserved for the primary buttons. Headings: one system sans-serif, one weight (500), no italic or serif, no highlighted words (heading style D). Eyebrows in system monospace, uppercase, `accent`; front-page h1 eyebrow is prefixed with coordinates «59°55′ N 10°45′ Ø ·». Body ≥ 12 px, field text ≥ 16 px; content max 1180 px with 20 px margin.
- **Frame:** `lang="nb"`, header/nav/main/footer landmarks, one `h1`. Skip links «Hopp til innhold» and «Hopp til bestilling» first in tab order («Hopp til bestilling» omitted on `/bestill`). Top bar fixed, 68 px, semi-transparent with blur; from 900 px shows logo, menu (Forside, Tjenester, Galleri, Om, Kontakt) and «Bestill tjeneste»; current page has `aria-current="page"` and a 2 px `accent` underline.
- **Mobile (< 900 px):** «Meny» button 48 × 48 with `aria-expanded` opens a push-down panel (56 px rows, full-width «Bestill tjeneste» at the bottom); Esc or re-tap closes and returns focus; without JS the panel is open (hidden by JS, not by `hidden`). Order button docked full width at the bottom, placed in DOM between `</main>` and `<footer>`; 76 px bottom clearance and `scroll-padding` top/bottom.
- **Footer:** `footer` colour, link row to all pages, phone link, © linking to `/personvern`, reserved space for contact form and FAQ (Epic 2). No placeholder links (`href="#"`, empty `tel:`). Links to not-yet-built pages show 404, which is acceptable.
- **Logo:** drone symbol + «Dimmen Dronefoto» («Dronefoto» ≥ 12 px), four SVG variants (colour on light, colour on dark, black on white, white on black), legible at 150 px.
- **Focus ring:** two-tone, 3 px `accent` outline, 2 px offset, 6 px dark ring (`#141517`). Buttons: `button-primary` 52 px pill with light fill; `button-ghost` transparent with 1.5 px border (≥ 3:1).
- **Service choice:** four native radio inputs styled as cards (name + price), two columns from 600 px, arrow keys switch; selected card = `surface`, double `accent` border and a check or filled dot (never colour alone); focus visible without `:has()`. Selection announced in a polite region.
- **Summary:** «Du bestiller <tjeneste> · <pris> kr per oppdrag», updates instantly; desktop: sticky side card with four checked points; mobile: one line above the send button.
- **Fields:** 52 px, 1.5 px `field-border`, `alt` background, `rounded.sm`; `placeholder` token for placeholder text. Address: `autocomplete="off"` + help text «Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.» Date: `type="date"`, `min` = today in Europe/Oslo, `color-scheme: dark`. Name/e-mail/phone have `autocomplete`. Privacy link next to the form.
- **Shared form component (reused by the Epic 2 contact form):** empty status region (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) and error region (`role="alert"`) present from page load, not `display: none`. Send button active when empty. While sending: «Sender …», `aria-disabled="true"`, visible state, fields `readonly`, extra clicks/Enter ignored.
- **Success:** send button replaced in the same pill shape by «Bestilling sendt kl. HH:MM» with a check, plus «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.»; text written to the status region, focus moved to the confirmation box (`tabindex="-1"`, not `role="status"`), not announced twice; fields locked; text link «Ny bestilling» unlocks and clears.
- **Field errors (exact texts):** «Skriv inn adressen der bildene skal tas.», «Velg en dato fra i dag eller senere.», «Skriv inn navnet ditt.», «E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no», «Telefonnummeret ser ikke riktig ut.» Field gets `aria-invalid`, `aria-describedby`, `error` border/text; focus to first invalid field; message clears when valid.
- **Send failure:** «Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.» with phone/e-mail links; button re-enabled, focus stays on it. The older «Bestilling krever JavaScript» text is obsolete: forms work without JS (result shown after reload).
- **404:** same frame as other pages, short message, links to Forside and the booking page.
- **Forbidden:** carousels, popups, chat, cookie banner, countdowns, pressure language, autoplay.

## Cross-Story Dependencies

- 1.2 builds on 1.1's shared files, content loader and CI; 1.3 builds on 1.2's frame and tokens; 1.4 wires 1.3's form to the server and creates the shared form component; 1.5 adds the error, retry, no-JS and `npm run unsent` paths on top of 1.4.
- Story 1.2's front page is minimal; Epic 6 replaces it with the full hero, trust line and service rows (and the rule that hides the dock/top-bar button while the hero button is visible).
- Epic 2 reuses the form component, `<SpamFields />`, `ActionResult` and `notifyOwner` for the contact form, fills the footer slots, and builds `/personvern` and the sub-page header. Epic 3 service pages link to `/bestill?service=<slug>`. Epic 5 (admin) depends only on Epic 1 and can run in parallel after 1.1.
