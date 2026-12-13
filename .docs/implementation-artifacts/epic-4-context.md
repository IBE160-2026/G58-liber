# Epic 4 Context: Kunden ser at Dimmen er til å stole på

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

A customer who is judging whether Dimmen is good enough can see real pictures Andreas has taken, enlarge them, follow the service name to the service page, and read about Andreas on «Om». This is how the site builds trust, since there are no reviews. The grid and a lightbox that opens and closes come first; filtering and paging inside the lightbox are separate stories. Filtering is cut until after submission; paging was taken back in on 13 Dec. Final deadline 15 Dec 23:59.

## Stories

- Story 4.1: Galleriet med bildetekst og kreditering
- Story 4.2: Forstørre et bilde
- Story 4.3: Filtrere Galleriet etter tjeneste (cut)
- Story 4.4: Bla mellom bildene i lysboksen
- Story 4.5: Om oss

## Requirements & Constraints

- **Gallery:** grid of Andreas' own pictures. Under each: a short description, the service name linking to that service's page, and «Foto: Dimmen Dronefoto» as plain grey text. No price. Descriptions never mention an address, people or number plates. A tap on a picture enlarges it and never opens the booking; the order button is shown as on other pages.
- **Images:** scaled for the web with alt text and no GPS data. Before launch each gallery picture needs the owner's consent or a stated reason why it is anonymous; owners have not been asked, so (decided 10 Dec) a picture counts as anonymous when it shows no address and nothing that identifies who lives there. The project keeps a list per file name with the status and reason, and no names, addresses or other owner data.
- **Credit:** shown only under gallery pictures and in the lightbox, not on the front page or service pages.
- **About page:** profile picture and a first-person presentation, over four years as drone operator, A1/A3, DJI Mini 4 Pro, three big figures, fact list, picture mosaic and a closing band with an unfilled link to `/bestill`. No insurance, certificate number, personal data or QR code. Text is a draft for Andreas to approve.
- **Performance and SEO:** on mobile LCP ≤ 2.5 s and CLS ≤ 0.1 on the gallery; each page has its own title and description.
- **Text:** Norwegian bokmål, du-form, short and calm, no exclamation marks, no «vi». The user wants little text and few buttons.
- **Privacy:** no cookies, browser storage, tracking or third-party embeds on public pages.
- **Definition of done:** all ACs, Vitest (Playwright with axe for user flows), `lint`, `format:check`, `typecheck`, `test`, `build`, `test:e2e` green, committed on branch `epic/4-galleri`. One PR for the rest of the epic, merged by the user.

## Technical Decisions

- All customer-facing text and image lists live in `src/content/content.json`, read only through `src/content/index.ts`, validated by Zod in `src/content/schema.ts`; invalid content stops the build. No component hardcodes such text.
- Public pages are Server Components prerendered from content, sharing the public layout. `'use client'` only for menu, lightbox, gallery filter, form state and motion. No web fonts.
- Routes are fixed: `/galleri` (later `?kategori=<slug>`), `/om-oss`, `/tjenester/<slug>`. Service slugs are `boligfoto`, `video`, `tomt-naeringsbygg`, `annet-dronefoto`.
- Original pictures never enter the repository. `npm run images` scales them and strips metadata into `public/bilder/`; a Vitest test checks that no file there has GPS data. Pictures are shown with `next/image`, with fixed dimensions and alt text from content.
- Plain CSS Modules with the design tokens; code and file names in English, UI text in Norwegian, files `kebab-case`.

## UX & Interaction Patterns

- Sub-page header (shared component): eyebrow, one `h1`, ingress, divider. The current menu item gets `aria-current="page"`.
- Grid: `auto-fill`; one column below 600 px, two from 600 px, three from 1000 px; content at most 1180 px. One or two pictures are never stretched; no placeholders or «more coming».
- Tile: picture in 4:3 with the `surface` colour behind so nothing jumps while loading, rounded `lg`; a failed picture keeps the surface and alt text. Hover zooms 4 %, not under `prefers-reduced-motion`. Pictures below the first screen load lazily.
- Without JavaScript each picture is a plain link to the image file. With JavaScript (4.2) it behaves as a button that opens a native `<dialog>` with `showModal()` on an `overlay` background; Esc, «Lukk» and a tap on the backdrop close it; focus goes to «Lukk» and back to the picture.
- Paging (4.4): counter and «Lukk» at the top, picture in the middle, previous and next beside the caption at the bottom; buttons, arrow keys and swipe; wraps round; one polite region reads «3 av 8: <caption>»; focus stays on the pressed button.
- Tap targets ≥ 48 px (lightbox close ≥ 44 px). Visible two-tone focus ring everywhere.
- «Bestill tjeneste» stays the only filled button.

## Cross-Story Dependencies

- Uses the image script (3.1) and links to the service pages (3.3), both done.
- 4.2 builds on the tiles from 4.1. 4.5 reuses the big numbers, mosaic and closing band already built for the front page (6.3).
- The front page already links to `/galleri` and `/om-oss` is in the menu; both give 404 until built.
