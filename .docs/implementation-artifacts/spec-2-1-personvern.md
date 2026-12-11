---
title: 'Story 2.1: Privacy statement'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '8ba5b90ee0a062af504b59b8bb047841278367ad'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-2-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The footer and the booking form already link to `/personvern`, but it is a 404. A customer about to send name, e-mail and phone cannot read what happens to the data.

**Approach:** Build Story 2.1 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 2.1: Personvernerklæringen») state: a prerendered `/personvern` page in the public frame, built from a new `privacy` block in `content.json`, with a reusable sub-page header component (eyebrow, `h1`, ingress, divider). Built on `story/2-1-personvern` in a separate worktree, parallel to Story 1.5; one PR.

## Boundaries & Constraints

**Always:**
- Route `src/app/(public)/personvern/page.tsx`: Server Component, static (no `searchParams`, no `cookies()`), `generateMetadata` (or `metadata`) with its own title and description from content. Not added to `NAV_ROUTES`; the footer link stays as is.
- Shared component `src/components/page-header.tsx` (+ CSS Module): props `eyebrow`, `title`, `lead`; renders the only `h1`; divider as a bottom border in `--color-line`; spacing matches the existing `/bestill` head (`src/app/(order)/bestill/page.module.css` `.head`). Kontakt, Tjenester and Om will reuse it; do not refactor `/bestill` in this story.
- `h1` is a single text that may wrap (max-width ~20ch); no forced line break, no italic/serif or highlighted words (heading style D supersedes the older «two lines» wording; DESIGN says one line).
- All page text lives in `content.json` under `privacy`, validated by a new `privacySchema` in `src/content/schema.ts`: `description`, `eyebrow`, `title`, `lead`, a non-empty array of sections (`heading` + non-empty `paragraphs`), a separate `storageTime` text, and `storageTimeDraft: boolean` marking it as not approved by Andreas. Missing text or storage time fails the build (schema throws).
- Content must state: what is collected (booking: service, address, desired date, name, e-mail, phone; message: name, e-mail, message); used only to handle the booking or enquiry; Andreas receives it by e-mail and it is stored in a database; storage time; a logged-in admin can see it and the admin area uses one necessary login cookie; public pages set no cookies and use no analytics or tracking; how to contact Andreas about one's data.
- The contact e-mail is rendered as a `mailto:` link from `getPublicContact()` (pages may import it), never written in content or code.
- Text: short, bokmål, du-form, no «vi», no exclamation marks; no certificate number, private address or other personal data about Andreas.
- Section headings are `h2`; the page has exactly one `h1`.
- Decision (ML, 2026-12-10): the default storage-time text is «Opplysningene slettes senest 12 måneder etter at oppdraget eller henvendelsen er avsluttet.», with `storageTimeDraft: true`.

**Never:**
- No new route group, menu item, migration, client component, cookie, script or third-party embed.
- No visible «utkast» label on the page; the draft flag is for Story 6.4's approval list.
- Do not touch Story 1.5 files (`src/server/services/notify.ts`, `src/server/db/**`).

</frozen-after-approval>

## Code Map

- `src/content/schema.ts` -- add `privacySchema` (+ export `PrivacyTexts` type), include as `privacy` in `contentSchema`; reuse `nonEmpty`.
- `src/content/content.json` -- add the `privacy` block (Norwegian texts).
- `src/content/schema.test.ts` -- `RawContent` type gains `privacy`; add tests for required fields, storage time and the draft flag.
- `src/components/page-header.tsx` + `page-header.module.css` -- new shared header; uses global `.wrap`, `.eyebrow`, `.lead` from `src/app/globals.css`.
- `src/app/(public)/personvern/page.tsx` (+ `page.module.css` if needed) -- the page; reads `content.privacy` and `getPublicContact().email`.
- `src/app/(public)/layout.tsx` -- unchanged; gives frame, order button, footer.
- `src/components/routes.ts` -- `ROUTES.privacy` already exists; reuse.
- `e2e/frame.spec.ts` -- reuse `expectNoSeriousAxeViolations` pattern; footer link test exists at «bunnseksjonen har lenker …».
- `e2e/booking-page.spec.ts:144` -- existing check that `/bestill` links to `/personvern`.
- `.env.example` -- `CONTACT_EMAIL=andreas@example.test` is what Playwright sees.

## Tasks & Acceptance

**Execution:**
- [x] `src/content/schema.ts` -- add `privacySchema` and wire it into `contentSchema` -- build stops on missing privacy text or storage time.
- [x] `src/content/content.json` -- add the `privacy` block with the decided storage-time text and `storageTimeDraft: true` -- single source of text.
- [x] `src/content/schema.test.ts` -- test: real content parses; removing `privacy.storageTime`, emptying `sections` or a paragraph fails with a path naming `privacy`; no section text contains the word «vi» or «!» -- guards AC on schema and tone.
- [x] `src/components/page-header.tsx` + `.module.css` -- new header component -- reused by later sub-pages.
- [x] `src/app/(public)/personvern/page.tsx` -- page with header, sections, storage time and `mailto:` link -- FR-24.
- [x] `e2e/privacy.spec.ts` -- follow the footer link from `/` and the link from `/bestill` to `/personvern`; check title, one `h1`, `mailto:andreas@example.test`, not in the main menu, no `Set-Cookie` on the response, axe has no serious/critical violations -- AC on Playwright.

**Acceptance Criteria:**
- Given `npm run build`, when it finishes, then `/personvern` is listed as a static (prerendered) route.
- Given a viewport of 360 px, when `/personvern` is shown, then there is no horizontal scroll and the header, sections and link are readable.
- Given keyboard only, when tabbing through `/personvern`, then the `mailto:` link is reachable with the two-tone focus ring.

## Design Notes

Section shape in content (example):

```json
"sections": [
  { "heading": "Hva som samles inn", "paragraphs": ["Når du bestiller: …", "Når du sender en melding: …"] }
]
```

The storage-time text and the contact link are rendered by the page in fixed places (a «Hvor lenge» section and a «Kontakt om opplysningene dine» section), so the schema can require them separately and the e-mail never lives in content.

## Verification

**Setup:** this is a git worktree at `.claude/worktrees/story-2-1`; work only inside it (another session is editing the main checkout). Dependencies are installed. There is no `.env` yet: copy `.env.example` to `.env` and follow README for anything it still needs. Do not commit or push.

**Commands:**
- `npm run lint` -- expected: no errors
- `npm run format:check` -- expected: clean
- `npm run typecheck` -- expected: no errors
- `npm test` -- expected: all pass
- `npm run build` -- expected: success, `/personvern` static
- Playwright -- expected: all pass. The committed config uses port 3100 with `reuseExistingServer`, so it would silently test the other checkout's server. Run with a temporary, untracked config that imports `playwright.config.ts` and uses port 3121 (`use.baseURL`, `webServer.command`, `webServer.url`, `BETTER_AUTH_URL`, `reuseExistingServer: false`), then delete it. Do not change the committed config.

## Implementation Notes

- Besides the fields listed above, `privacy` has `storageHeading`, `contactHeading` and `contactText`, so the two fixed sections have no text in code.
- `h1` is «Slik behandles opplysningene dine» (same words as the link on `/bestill`); the eyebrow is «Personvern».
- Verified 2026-12-10: lint, format check, typecheck, Vitest (215), build (`/personvern` static) and Playwright (49, temporary config on port 3121, since deleted).
- Nothing in the code deletes old rows or e-mails; the storage-time promise has to be kept by hand until that exists.

## Spec Change Log

## Review Triage Log

Pass 1 (2026-12-11). Layers: blind (B), edge case (E), verification gap (V).

| # | Finding | Verdict | Route | Evidence |
|---|---------|---------|-------|----------|
| V1, B8 | Section paragraphs and contact text never asserted as rendered | medium | patch | Pre-verified: deleting the paragraph map left all tests green. Fixed in `e2e/privacy.spec.ts`. |
| V2 | Eyebrow and lead of the header never asserted | low | patch | Pre-verified. Fixed. |
| V3, B9 | Meta description never asserted | low | patch | Pre-verified: it would fall back to the site description. Fixed. |
| B1 | Page never says who is responsible; contact is a bare address | low | patch | `contactText` did not name Andreas, though the AC asks how to contact him. Text changed. |
| B5 | Tests break when the storage time is approved or changed | low | patch | e2e hardcoded the sentence; now read from content. The unit test still pins the decided text on purpose. |
| B11 | Tone guard only catches «vi» | low | patch | `oss`/`vår` passed. Regex widened. |
| V-other, B3 | 12-month deletion promise has no routine behind it | medium | defer | No code deletes rows; deletion is the open question Q-10, due before launch. |
| B2 | Legal basis, right to complain, processors, date missing | medium | defer | Not in the acceptance criteria; PRD Q-10 leaves the legal content open until launch. |
| B6 | Following the privacy link from a half-filled booking loses the input | medium | defer | Confirmed with a temporary Playwright test: name field empty after back. The same-tab link comes from Story 1.3, and Story 1.5 may be editing `booking-form.tsx`. |
| V4 | Static prerendering only checked by hand | low | defer | Build succeeds for dynamic routes too; one check for all static routes fits better later. |
| E1, B10 | Duplicate headings or paragraphs give duplicate React keys | low | reject | Needs faulty content that does not exist; the guard adds schema complexity. |
| E2 | Changed `CONTACT_EMAIL` needs a rebuild | low | reject | Intended: public pages are prerendered, and Story 2.4 specifies new values after rebuild. |
| E3 | e2e assumes the `.env.example` address | low | reject | Same convention as the phone check in `e2e/frame.spec.ts`; README setup copies the example. |
| E4, B4 | `storageTimeDraft` is read by nothing | low | reject | By design: Story 6.4 lists what Andreas has not approved. A launch check adds a concept the project does not have. |
| E5 | `metadata` instead of `generateMetadata` | false | reject | A static `metadata` export sets the same title and description, as the other pages do. |
| B7 | Page describes the message form before it exists | low | reject | The acceptance criteria require the message fields; Story 2.2 is next. |
