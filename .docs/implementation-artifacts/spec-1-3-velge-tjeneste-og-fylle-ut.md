---
title: 'Story 1.3: Choose a service and fill in the booking'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: 'ac418f077254d5152c2bb624d4e95571cd0ea061'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-1-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** «Bestill tjeneste» leads to a 404. A broker on mobile needs a booking page that opens with the right service chosen, shows what she orders and what it costs, and has the five fields.

**Approach:** Build Story 1.3 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 1.3: Velge tjeneste og fylle ut bestillingen») state, using the prototype `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/bestill.html` and `style.css` for look and layout. The form is not connected to the server yet (Story 1.4). Deliver as one PR from `story/1-3-velge-tjeneste-og-fylle-ut` that closes issue #13.

## Boundaries & Constraints

**Always:**
- `/bestill` uses the public frame with `showOrderButton={false}` (own route group, e.g. `src/app/(order)/`), so «Send bestilling» is the only filled button; it is rendered per request (reads `searchParams`).
- `?service=<slug>` preselects; missing or unknown → `boligfoto` (AD-15). Service names and prices come only from `content.json`; price text formatted on the server (`formatPriceNok`), so a changed price shows in both cards and summary after rebuild.
- Fixed field names: `service`, `address`, `desiredDate`, `name`, `email`, `phone`. Every field has a visible label tied with `for`/`id`, `required`, HTML-attribute validation only.
- Exact texts: hint «Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.», summary «Du bestiller <tjeneste> · <pris> kr per oppdrag», button «Send bestilling». No «vi» on the form (EXPERIENCE «Pronomen»); page texts in `content.json`.
- Date `min` = today in Europe/Oslo computed on the server. Move `todayInOslo` into `src/server/messages.ts` (pages may import it, AD-2) and import it from there in `schemas.ts`.
- The desktop summary card's four points: «Per oppdrag. Ingen mva. i tillegg.», «Alt er med i prisen», «Svar fra Andreas innen 24 timer», «Bildene på e-post 1–3 dager etter» (PRD FR-4, FR-5).
- Until Story 1.4 the form has `method="post"` (temporary: 1.4 removes it when it adds `action={...}`, React forbids both) and an `onSubmit` handler that calls `preventDefault()`, so the browser's own required-check still runs and personal data never lands in the URL. With JavaScript off a filled form POSTs to `/bestill`, the page reloads and nothing is stored; this is accepted until 1.4.
- Fields and radios are uncontrolled with server-provided defaults (`defaultChecked` from the resolved service, `defaultValue` from an optional `values` prop), so 1.4/1.5 can refill them from `ActionResult.values`; the summary follows the choice via `onChange`.
- `booking-form.tsx` holds only the service cards, the five fields, the summary and the button; Story 1.4 wraps it in the shared form component (status and alert regions, `ActionResult`). The service-choice announcement is its own single polite region (`role="status"` not used), empty on load, filled with the summary sentence only when the choice changes; neither the mobile line nor the desktop card is itself live.
- The client component imports nothing from `@/content` except types: the page passes services (slug, name, formatted price), all `booking` texts and `minDate` as props.

**Never:**
- No Server Function, no saving, no e-mail, no error texts or confirmation state (Stories 1.4/1.5); do not render `<SpamFields />` yet.
- No «Bestilling krever JavaScript» text. No raw colours outside `tokens.css`.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| preselect | `/bestill?service=video` (and each of the four slugs) | that service checked, summary shows it | N/A |
| default | `/bestill` | Boligfoto checked | N/A |
| unknown | `/bestill?service=droner` or `service` given twice (array) | Boligfoto checked | N/A |
| switch | arrow key / click on another card | radio moves, summary line and card update at once, polite region announces the choice | N/A |
| empty submit | press «Send bestilling» with nothing filled | button is enabled; browser's native required-check runs; nothing sent, URL unchanged | N/A |
| no JS | JS off, filled form submitted | page reloads, nothing stored, data not in URL; summary does not follow a changed choice (accepted) | N/A |
| no order button | `/bestill` at 390 and 1440 px | no `#bestill-tjeneste` link, no «Hopp til bestilling» | N/A |

</frozen-after-approval>

## Code Map

- `src/components/public-frame.tsx` -- has `showOrderButton`; `src/app/(public)/layout.tsx` always passes the default, so `/bestill` needs its own group layout passing `false`.
- `src/components/site-header.tsx` -- panel order button already hidden when `withOrderButton` is false.
- `src/content/index.ts` (`content`, `getService`, `SERVICE_SLUGS`), `src/content/schema.ts`, `content.json` -- add a `booking` section (eyebrow, title, intro, required note, field labels, hint, summary points, privacy link text, button text).
- `src/server/messages.ts` -- `formatPriceNok`; receives `todayInOslo` (moved from `src/server/actions/schemas.ts`, keep its tests passing).
- `src/app/globals.css`, `tokens.css` -- `.button-primary`, `.eyebrow`, `.lead`, `.wrap`; field tokens `--color-alt`, `--color-field-border`, `--color-placeholder`, `--radius-sm`, `--radius-md`.
- Texts: take eyebrow «Bestilling», h1 «Bestill tjeneste», intro «Fem felt, så er du ferdig. Andreas bekrefter tidspunktet og svarer innen 24 timer.», note «Alle felt må fylles ut.», legend «Tjeneste», labels «Adresse for oppdraget», «Ønsket dato», «Navn», «E-post», «Telefon» from prototype `bestill.html` (no placeholders needed). `autocomplete`: address `off`, `name`, `email`, `tel`. Summary stored as prefix «Du bestiller» and suffix «kr per oppdrag»; the four points as an array of exactly 4. Add a page description to `content.json`; static `metadata` is fine.
- `searchParams` is a Promise in Next 16 (await it). `(order)/layout.tsx` must not render `<html>`/`<body>` (root layout owns them). Privacy link uses `ROUTES.privacy`; `/personvern` arrives in Story 2.1, so tests check only the `href`.
- `todayInOslo`: move its test to `src/server/messages.test.ts`; `schemas.ts` imports it from `messages.ts`. `min` may go stale past midnight; the server check in 1.4 covers that.
- `e2e/frame.spec.ts`, `playwright.config.ts` -- patterns for viewport tests and axe.
- Prototype `bestill.html` lines 24–50: page head, choice cards, fields, summary card markup.

## Tasks & Acceptance

**Execution:**
- [x] `src/app/(order)/layout.tsx` -- `PublicFrame` with `showOrderButton={false}` and phone from `getPublicContact()`
- [x] `src/app/(order)/bestill/page.tsx` -- resolve `service` from `searchParams` (default `boligfoto`), compute `min` date and formatted prices, render page head and `<BookingForm>`; `metadata` title «Bestill tjeneste»
- [x] `src/components/booking-form.tsx` (+ CSS module) -- client component: fieldset «Tjeneste» with four native radio cards (two columns from 600 px; checked = `surface` + double `accent` border + filled check mark; focus ring visible via `:focus-visible` on the input, not `:has()`), the five fields (52 px, ≥ 16 px text, `placeholder` token, `color-scheme: dark` on the date), mobile summary line above the button, desktop sticky summary card with the four points, polite region announcing the chosen service, «Send bestilling», privacy link to `/personvern`
- [x] `src/server/messages.ts`, `src/server/actions/schemas.ts` -- move `todayInOslo`
- [x] `src/content/{schema.ts,content.json}` + tests -- `booking` texts; a unit test that the price shown for a service is derived from `content.json` (changing the price changes both card and summary data)
- [x] `e2e/booking-page.spec.ts` -- all four `?service=` slugs, default, unknown value, arrow-key switching updates summary, no order button, empty submit keeps URL, labels tied to fields, `min` date, axe on `/bestill` (mobile and desktop)

**Acceptance Criteria:** all criteria of Story 1.3 in `epics.md`, plus:
- Given JavaScript is off, when `/bestill?service=video` opens, then Video is checked and the summary shows Video's price (server-rendered).

## Implementation Notes

## Spec Change Log

## Review Triage Log

| # | Layer | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | blind, edge | back/forward or form restore re-checks another radio; summary shows the old service | medium | radios uncontrolled, `selected` only from `initialService` | patch (sync from the checked radio on mount and `pageshow`) |
| 2 | blind | «kr» stored in both `currency` and `summarySuffix` | low | duplicate source; direct fix | patch |
| 3 | blind | summary line can break between price and «kr» | low | normal space in JSX; direct fix | patch |
| 4 | blind | no `maxLength` matching the server limits (200/100/254) | low | direct attributes; avoids a server round-trip in 1.5 | patch |
| 5 | verif, blind | sticky summary test passes when the card is static | gap | verified by probe | patch |
| 6 | verif, blind, edge | no-JS filled submit untested; dropping `method="post"` would put personal data in the URL unnoticed | gap | only JS-on submit tested | patch |
| 7 | blind | spam/submission fields not rendered | false | spec defers them to 1.4 | reject |
| 8 | edge | `initialService` missing from services | false | `resolveServiceSlug` always returns a known slug | reject |
| 9 | edge | duplicate `summaryPoints` keys | low | content fixed | reject |
| 10 | edge | `min` stale past midnight | low | accepted in spec; server check in 1.4 | reject |
| 11 | edge | `+ span` selector parse error | false | tests ran and passed | reject |
| 12 | edge | min-date test flaky at midnight | low | rare | reject |
| 13 | blind | privacy link 404 | false | `/personvern` is Story 2.1; spec accepts | reject |
| 14 | blind | address `autocomplete="off"` | false | required by AC and EXPERIENCE | reject |
| 15 | blind | no-reload URL checks weak | low | covered by finding 6 and value check | reject |
| 16 | blind | unit test hard-codes formatted prices | low | other test covers `toBookingServices` | reject |
| 17 | blind | nested empty labels untested | low | schema uses the same `nonEmpty` | reject |
| 18 | blind | summary heading «Du bestiller» is a fragment | false | DESIGN.md order-summary specifies «Du bestiller» | reject |
| 19 | blind | `1.05rem`/`1.2rem` not tokens | low | sizes ≥ 16 px tested | reject |

## Verification

**Commands:**
- `npm run lint` -- no errors
- `npm run format:check` -- clean
- `npm run typecheck` -- no errors
- `npm test` -- all green
- `npm run build` -- succeeds; `/bestill` dynamic (ƒ)
- `npm run test:e2e` -- all green

**Manual checks:**
- `/bestill` at 390 px and 1440 px against `.working/design-1/bestill.html`.
