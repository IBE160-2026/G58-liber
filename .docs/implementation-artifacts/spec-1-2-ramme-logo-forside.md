---
title: 'Story 1.2: Page frame, logo and a simple front page'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: 'c3ea66731b030e5f44c82a7929dd243f735de90a'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-1-context.md'
  - '{project-root}/.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The site has only a placeholder page. Customers need a frame that always shows what Dimmen does and where to order, and later stories need the shared tokens, header, menu, footer, order button, logo and 404 page to build on.

**Approach:** Build Story 1.2 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 1.2: Sidens ramme, logo og en enkel forside») state, using DESIGN.md tokens and the reference prototype `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/` (`forside.html`, `style.css`, `script.js`) for look and behaviour. Deliver as one PR from `story/1-2-ramme-logo-forside` that closes issue #11.

## Boundaries & Constraints

**Always:**
- Every DESIGN.md frontmatter token (colors, typography roles, rounded, spacing) exists once as a CSS variable in `src/app/tokens.css`; components use only variables, never raw color values. System fonts only.
- Public pages: `lang="nb"`, header/nav/main/footer landmarks, exactly one `h1`, skip links «Hopp til innhold» and «Hopp til bestilling» first in tab order, no cookies, no `localStorage`/`sessionStorage`.
- Menu labels exactly: Forside, Tjenester, Galleri, Om, Kontakt (routes `/`, `/tjenester`, `/galleri`, `/om-oss`, `/kontakt`). UI texts come from `content.json` (AD-6); phone from `getPublicContact()` (AD-7).
- Layer rules from Story 1.1 (ESLint, `server-only`) stay green; Client Components only where needed (menu toggle, current-page marking).
- Works without JavaScript: links readable, mobile panel open by default and hidden by JS on mount.

**Never:**
- No hero film, service rows, trust line, facts or drone animation (Epic 6/7); no contact form or FAQ content (Epic 2), only reserved space; no booking form (1.3).
- No placeholder links (`href="#"`, empty `tel:`). No web fonts, no `next/font/google`. No serif or italic headings (style D).
- Do not change Story 1.1 server code beyond what this frame needs.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| FR-1 mobile | `/` at 390 × 844 | «Dimmen Dronefoto», the content.json sentence and «Bestill tjeneste» visible without scrolling | N/A |
| desktop nav | ≥ 900 px | top bar 68 px fixed with logo, five links, «Bestill tjeneste»; current link `aria-current="page"` | N/A |
| mobile menu | < 900 px, Enter on «Meny» | panel opens, `aria-expanded="true"`; Esc closes and focus returns to button | N/A |
| no JS | JS disabled, < 900 px | panel visible, all links reachable | N/A |
| order dock | any public page < 900 px, scrolled | full-width «Bestill tjeneste» fixed at bottom, linking `/bestill`, not covering focused element | N/A |
| hidden button | `/bestill` or `/admin` | no order button rendered | N/A |
| 404 | unknown URL | frame + short message + links to `/` and `/bestill` | N/A |
| reflow | 320 px wide, 200 % zoom | no horizontal scroll | N/A |

</frozen-after-approval>

## Code Map

- `src/app/layout.tsx` (Story 1.1) -- root `<html lang="nb">`; keep minimal (admin must not get the public frame).
- `src/app/page.tsx` (Story 1.1) -- placeholder front page; move into a public route group.
- `src/app/globals.css` (Story 1.1) -- placeholder; replace with base styles using tokens.
- `src/app/admin/page.tsx` -- stays outside the public frame.
- `src/content/schema.ts`, `src/content/content.json` -- extend with navigation labels, front-page lead, 404 texts, footer texts; keep the four services and AR-12 rules.
- `src/server/config.ts` -- `getPublicContact()` for the footer phone link (Server Component import allowed by AD-2).
- `eslint.config.mjs`, `src/lint-rules.test.ts` -- layer rules; new components must pass them.
- `e2e/smoke.spec.ts`, `playwright.config.ts` -- extend; `@axe-core/playwright` 4.14.1 is new (pin exactly).
- Prototype: `.working/design-1/forside.html` lines 25–31 hold the drone `<symbol>` (viewBox 0 0 64 64) and the brand/burger markup to reuse; `style.css` holds top bar, panel, dock and focus-ring rules.

## Tasks & Acceptance

**Execution:**
- [x] `src/app/tokens.css` -- all DESIGN.md tokens as CSS variables (`--color-*`, `--font-*`/`--text-*`, `--radius-*`, `--space-*`); imported once from `globals.css`
- [x] `src/app/globals.css` -- base styles: system fonts, two-tone focus ring on `:focus-visible`, 48 px minimum targets, `scroll-padding` top (68 px) and bottom (76 px below 900 px), 76 px bottom clearance below 900 px, no horizontal overflow at 320 px
- [x] `src/components/logo.tsx` + `public/logo/{farge-lys,farge-mork,svart-hvit,hvit-svart}.svg` -- drone symbol + «DIMMEN»/«Dronefoto» (≥ 12 px), four variants (last two without accent)
- [x] `src/components/site-header.tsx`, `src/components/nav-links.tsx` (client, `usePathname` for `aria-current`), `src/components/mobile-menu.tsx` (client toggle, Esc, focus return, open without JS)
- [x] `src/components/order-button.tsx` -- link to `/bestill`, in the DOM between `</main>` and `<footer>`, top-bar placement ≥ 900 px, fixed dock < 900 px
- [x] `src/components/site-footer.tsx` -- `footer` color, link row to all pages, phone link from `getPublicContact()`, © linking `/personvern`, empty reserved regions for contact form and FAQ
- [x] `src/components/public-frame.tsx` -- skip links, header, `<main id="innhold" tabIndex={-1}>`, optional order button (`showOrderButton` prop), footer
- [x] `src/app/(public)/layout.tsx`, `src/app/(public)/page.tsx` -- frame with order button; simple front page: h1 «Dimmen Dronefoto», lead sentence and «Bestill tjeneste» from content.json; `metadata.title` contains «Dimmen Dronefoto»
- [x] `src/app/not-found.tsx` -- 404 inside `PublicFrame`, short message, links to `/` and `/bestill`
- [x] `src/content/{schema.ts,content.json}` + tests -- new text fields validated
- [x] `e2e/frame.spec.ts` -- FR-1 at 390 × 844, skip links first in tab order, mobile menu by keyboard (open, Esc, focus back), no cookies/storage, axe (no serious/critical) on `/` and a 404 URL, no horizontal scroll at 320 px
- [x] `package.json` -- add `@axe-core/playwright` 4.14.1 (dev)

**Acceptance Criteria:** all criteria of Story 1.2 in `epics.md`, plus:
- Given `/admin`, when it renders, then it has no public header, footer or order button.
- Given any component file, when searched for `#` + hex color, then only `tokens.css` contains raw colors.

## Implementation Notes

## Spec Change Log

## Review Triage Log

| # | Layer | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | blind, edge | panel is server-rendered open, so every page load flashes the full menu (layout shift, FR-1) and without JS the open panel sits inside the sticky header and covers most of the screen | high | `expanded = !hydrated \|\| open`; panel is a child of the sticky `.header` | patch (hidden by default, `<noscript>` style shows it, makes header static) |
| 2 | blind, edge | without JS two filled order buttons show (dock + panel button) | medium | `data-menu-open` only set when hydrated | patch (same `<noscript>` style hides the dock) |
| 3 | blind, edge | menu stays open after back/forward navigation | low | only link clicks call `close`; layout keeps state | patch (close on pathname change) |
| 4 | edge, verif | with `withOrderButton=false` the mobile panel still renders «Bestill tjeneste»; nothing passes `false` yet | medium | `SiteHeader` always passes `orderLabel` to `MobileMenu` | patch (panel button only when `withOrderButton`); `/bestill` placement noted for Story 1.3 |
| 5 | blind, edge | at 900–1000 px logo + five links + fixed 200 px room may wrap the bar past 68 px or let the button cover «Kontakt»; untested | maybe-false | tests run at 1440 px only | patch (e2e at 900 px; fix CSS if it fails) |
| 6 | blind, edge, verif | comment in `schema.ts` names `nav-items.ts` (file is `routes.ts`); focus comment in `globals.css` mentions a script | low | direct comment errors | patch |
| 7 | verif | «Hopp til innhold» never activated in tests | gap | only the text is asserted | patch |
| 8 | verif | `tel:` test accepts spaces | gap | `^tel:+` prefix match | patch (exact href) |
| 9 | verif | panel link click closing the panel untested | gap | no click inside the panel | patch |
| 10 | verif | `aria-current="true"` on sub-pages untested | gap | no sub-page routes yet | defer |
| 11 | blind | unknown `/admin/...` URL gets the public frame | low | only Andreas uses /admin; Epic 5 builds admin layout | reject |
| 12 | blind | most frame links 404 today | false | expected until Epics 2–4 (spec Intent) | reject |
| 13 | blind | route paths split between `ROUTES` and `NAV_ROUTES` | low | no drift today | reject |
| 14 | blind | hard-coded sizes (200 px, 14 px) besides tokens | low | AR-24 binds colours and tokens; layout px are local | reject |
| 15 | blind | coordinates read symbol by symbol | low | still understandable; Epic 6 owns the hero | reject |
| 16 | blind | logo SVG text not outlined, duplicate `id="t"` | low | files not inlined; outlining is a design task | reject |
| 17 | blind, edge | raw-colour test misses named colours / oklch | low | adds complexity | reject |
| 18 | blind | `telHref`/`NavLinks` lack unit tests | low | covered by e2e on `/` | reject |
| 19 | blind | copyright year hard-coded | low | correct for 2026 delivery | reject |
| 20 | blind | duplicated `color-scheme`, `home.title` = `site.name`, empty footer band | low | cosmetic | reject |
| 21 | edge | `:has()` unsupported browsers show two buttons | low | supported in all current majors | reject |
| 22 | edge | logo split on odd `site.name` | false | name fixed in content.json | reject |
| 23 | edge | phone without country code | low | `.env.example` has +47 | reject |
| 24 | edge | resize to ≥ 900 px while open loses focus | low | rare | reject |
| 25 | edge | `/admin` `<main>` lost padding | low | placeholder replaced in Epic 5 | reject |

## Verification

**Commands:**
- `npm run lint` -- no errors
- `npm run format:check` -- clean
- `npm run typecheck` -- no errors
- `npm test` -- all green
- `npm run build` -- succeeds; `/` and 404 prerendered
- `npm run test:e2e` -- all green (needs build first)

**Manual checks:**
- Compare `/` at 390 px and 1440 px with `.working/design-1/forside.html` header, menu and footer.
