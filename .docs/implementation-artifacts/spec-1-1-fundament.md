---
title: 'Story 1.1: Foundation – the project can be started, tested and built on'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '3499bf308aec2c64e1e996df6983b324dd5dfb67'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-1-context.md'
  - '{project-root}/.docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/ARCHITECTURE-SPINE.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** There is no application yet. Every later story depends on one shared foundation (AD-17): project skeleton, database with all tables, login, the shared server files and CI. Two technical bets (PGlite inside Next.js, Better Auth against PGlite) are unproven.

**Approach:** Build Story 1.1 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 1.1: Fundament») state, prove both bets early, record the outcomes in the architecture `.memlog.md`, and deliver it as one PR from `story/1-1-fundament` that closes issue #9.

## Boundaries & Constraints

**Always:**
- Versions exactly as the spine's Stack table; `drizzle-orm` 0.45.4 and `drizzle-kit` 0.31.11 pinned without `^`.
- Layer rules AD-2: `import 'server-only'` in every `src/server` file except `db/schema.ts`, `auth/config.ts` and `*-actions.ts`; `'use server'` only in `*-actions.ts`; ESLint `no-restricted-imports` enforces that `src/components` imports nothing from `src/server` except `src/server/actions/*-actions`.
- Fixed field names, `ActionResult` shape, `email_status` values and slugs exactly as in epic-1-context.
- Services take `deps` (`db`, `email`) and use no Next.js APIs. `notifyOwner` is the only code that changes `email_status`.
- No personal data in logs; no network in tests; no secrets in the repo; Norwegian for every user-visible string, English for code.
- Decision gates: if PGlite cannot be read from a server page in both `next dev` and `next build`+`next start`, STOP and report (ML runs `bmad-correct-course`). If Better Auth cannot sign in against PGlite after reasonable effort, STOP and ask ML before switching to `iron-session` (same `requireAdmin()` contract).

**Never:**
- No real UI beyond placeholders: page frame, tokens, logo and front page are Story 1.2; booking form is 1.3–1.5; admin UI and login page are Epic 5.
- No Tailwind, no web fonts, no Cache Components, no Docker, no third-party services.
- No `'use server'` in `schemas.ts`, `result.ts`, `spam.ts` or helpers.
- No push to `main`; no merge (ML merges).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| notify ok | booking row `pending`, fake sender ok | status `sent`, one owner e-mail | N/A |
| notify fails | fake sender told to fail | status `failed`, no throw to caller | `console.error('EMAIL_SEND_FAILED', id)` |
| concurrent notify | two `notifyOwner` calls on same `pending` row | exactly one e-mail, final `sent` | loser of conditional update returns without sending |
| retry after fail | row `failed`, sender ok | `sent`, one e-mail | N/A |
| spam honeypot | `website` non-empty | rejected as `SPAM` | nothing stored |
| spam too fast | `now - startedAt < SPAM_MIN_MS` | rejected as `SPAM` | nothing stored |
| schema invalid | bad e-mail/phone/past date/unknown slug | `fieldErrors` with Norwegian messages | N/A |
| content invalid | `content.json` breaks schema (e.g. 3 services, price not integer) | load throws clear error naming the path | build fails |
| requireAdmin | no session / user without role `admin` | rejected (redirect to `/admin/logg-inn`) | N/A |

</frozen-after-approval>

## Code Map

- Repo root today: only docs and tooling (`.docs/`, `.logs/`, `_bmad/`, `.claude/`, `CLAUDE.md`, `README.md`, `.gitignore`, `.gitattributes`, `skills-lock.json`). No `package.json`, no `.github/workflows/`.
- `create-next-app` refuses a non-empty folder and the folder name «Dimmen Dronefoto» is not a valid npm name → scaffold in scratch folder `dimmen-dronefoto/` with the exact AD-1 command, then copy the result into the repo root; package name `dimmen-dronefoto`.
- `.gitignore` -- keep everything; add `data/`, `mail-out/`, `bilder-original/`. It already ignores `next-env.d.ts`, so CI must run `next typegen` (or build) before `tsc --noEmit`.
- `core.autocrlf=true` on ML's machine → Prettier `endOfLine: "auto"`; `.prettierignore` excludes `.docs/`, `.logs/`, `_bmad/`, `.claude/`, migrations.
- `README.md` -- keep the existing planning sections; replace «Status per 29. november» with a «Kjøre appen» section (Node ≥ 24.15, the four commands, admin test login, expected ESLint peer warnings, «send en bestilling før adminsiden viser noe»).
- `.docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/.memlog.md` -- append `(event)` lines with PGlite and Better Auth outcomes.
- Prices (PRD FR-4): Boligfoto 2000, Video 3000, Tomt/næringsbygg 2000, Annet dronefoto 2000; service names exactly as written there.

## Tasks & Acceptance

**Execution:**
- [x] scaffold -- run AD-1 command in scratch folder, copy in, pin Stack versions, `engines.node >=24.15`, `.nvmrc` = `24.19.0` -- AD-1, AD-11
- [x] `next.config.ts` -- `serverExternalPackages: ['@electric-sql/pglite']` -- AD-3
- [x] `src/server/config.ts` -- Zod env (`DATA_DIR`, `EMAIL_MODE`, `MAIL_OUT_DIR`, `SPAM_MIN_MS`, `CONTACT_EMAIL`, `CONTACT_PHONE`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`), `getPublicContact()` -- AD-7, AD-11
- [x] `src/server/db/{schema.ts,client.ts,migrations/}`, `drizzle.config.ts` -- tables per AR-8 incl. Better Auth tables with `role`; one PGlite on `globalThis`; first migration via `drizzle-kit generate`; `migrate()` helper -- AD-3
- [x] `src/server/auth/{config.ts,index.ts}`, `src/app/api/auth/[...all]/route.ts` -- Better Auth per AD-9; `requireAdmin()` built on an injectable session lookup so it is unit-testable -- AD-9
- [x] `src/server/email/{types.ts,file-sender.ts,index.ts}`, `src/server/messages.ts` -- `EmailSender`, file mode writes `.eml` + one log line without personal data -- AD-5
- [x] `src/server/services/notify.ts`, `src/server/test-deps.ts` -- `notifyOwner(deps, kind, id)` with conditional claim; `createTestDeps()` (in-memory PGlite + migrations + fake sender) -- AD-4, AD-12
- [x] `src/server/actions/{result.ts,schemas.ts,spam.ts}`, `src/components/spam-fields.tsx` -- AD-8
- [x] `src/content/{schema.ts,index.ts,content.json}` -- AR-12 schema; four services; invalid file throws -- AD-6
- [x] `src/app/page.tsx`, `src/app/admin/page.tsx` -- placeholder front page (Norwegian, «Bestill tjeneste» not required yet); `/admin` calls `requireAdmin()` then shows booking count (proves DB read per request and auth)
- [x] `scripts/{setup.ts,create-admin.ts}`, npm scripts `setup`, `create-admin`, `db:generate`, `db:migrate`, `test`, `test:e2e`, `format`, `format:check`, `typecheck` -- scripts via `tsx --conditions=react-server`; setup creates `.env` secret ≥ 32 chars if missing -- AD-11
- [x] `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `vitest.config.ts`, `playwright.config.ts`, `e2e/smoke.spec.ts` -- `no-restricted-imports`, `eslint-config-prettier`, `server-only` alias to empty module, Playwright on `next build`+`next start` with own `DATA_DIR` and `SPAM_MIN_MS=0`
- [x] `*.test.ts` next to code -- all I/O matrix rows
- [x] `.github/workflows/ci.yml` -- on PR to `main`: `npm ci`, ESLint, Prettier check, typegen + `tsc --noEmit`, Vitest, `next build`, Playwright -- AD-13
- [x] `.env.example`, `.gitignore`, `README.md`, `.memlog.md` -- as in Code Map

**Acceptance Criteria:** all criteria of Story 1.1 in `epics.md`, in particular:
- Given a fresh clone with Node ≥ 24.15, when `npm install`, `cp .env.example .env`, `npm run setup`, `npm run dev` run, then the app starts on localhost without Docker or accounts.
- Given the admin from `create-admin`, when signing in via `/api/auth/sign-in/email`, then `/admin` shows the booking count in both `next dev` and `next start`.
- Given a file in `src/components` importing `@/server/db/client`, when ESLint runs, then it fails.
- Given the PR, when CI runs, then all six checks are green.

## Implementation Notes

- Both bets hold: PGlite read per request in `next dev` and `next build`+`next start`; Better Auth sign-in against PGlite works (also proven in Vitest and Playwright). Outcomes in `.memlog.md`.
- `getDb()` and `getAuth()` are lazy (first use), so `next build` never opens the database while loading route modules. The auth route wraps `getAuth().handler`.
- `Deps = { db, email, ownerEmail }` (`src/server/deps.ts`, `getDeps()`); `ownerEmail` = `CONTACT_EMAIL`, so services and tests read no env.
- `notifyOwner` returns `'sent' | 'failed' | 'already-sent' | 'busy' | 'not-found'`; `'sent'` marks the first successful send (Story 1.4 sends the customer confirmation only then). It sends only the owner e-mail.
- `submission_id` is `NOT NULL`; `schemas.ts` allows a missing `submissionId`, so the no-JS path (1.5) must generate one on the server.
- Better Auth tables (`user`, `session`, `account`, `verification`) hand-written to match Better Auth's own generator, with uuid ids and `timestamptz`; `verification` is required by Better Auth core.
- Extra: `scripts/migrate.ts` (for `db:migrate`), `scripts/lib/*`, `services/admin.ts` (`getBookingCount`, the reader `/admin` uses), `src/server/layer-rules.test.ts` (server-only / 'use server' rules), ESLint layer rules also for `src/app` and `src/content`. `src/app` may import `@/server/messages` (admin texts, AD-6) – not named in AD-2.
- Playwright: Chromium only, port 3100, `data/e2e`, `mail-out/e2e`, own e2e admin created by `npm run create-admin` in the webServer command; tests front page, `/admin` redirect, and sign-in + booking count. `npm run test:e2e` needs a prior `npm run build`.
- CI: six separate jobs (ESLint, Prettier, TypeScript, Vitest, next build, Playwright) so the PR shows six checks.

## Spec Change Log

## Review Triage Log

| # | Layer | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | blind, edge | `notifyOwner` row stuck in `sending` after a crash; retries return `busy` forever | medium | `CLAIMABLE` is `pending`/`failed` only and no claim timestamp exists; `createdAt` cannot stand in (an old `failed` row retried twice would be double-claimed) | defer (Story 1.5 owns stale `sending`, needs a claim timestamp) |
| 2 | blind, edge | final status update in `notifyOwner` is outside `try`; a DB error after sending throws and leaves `sending` | low | notify.ts last `update` unguarded, contradicts the «never throws» doc | patch |
| 3 | blind, edge | spam time check compares browser clock with server clock; device clock ahead rejects real customers | medium | `startedAt` from client `Date.now()`, `now` from server; elapsed goes negative when skew exceeds real time | patch (negative elapsed is not spam) |
| 4 | blind, edge | `ensureAdmin` exits 0 when the user exists without role `admin` | low | tasks.ts only logs; setup looks successful but `/admin` never opens | patch (throw) |
| 5 | edge | changed `ADMIN_PASSWORD` after first setup is ignored | low | existing user is never updated; fix (password update) adds logic | patch (README note only) |
| 6 | blind, verif | ESLint `src/app` rule allows all of `@/server/config` (incl. `getConfig`) and `auth/*` | medium | verified by verification layer: importing `getConfig` in `src/app` lints clean | patch |
| 7 | blind | no lint rule stops `src/server` importing `src/app`/`src/components` | low | nobody does it today; fix adds a rule block | reject |
| 8 | blind | `auth/config.ts` server-only exemption comment is misleading (db/client has server-only) | low | exemption is mandated by AD-2; comment wrong about tools working | patch (comment) |
| 9 | blind | header injection via CR/LF in name/address | false | non-ASCII/control subjects are base64 encoded by `encodeHeader`; `To` is config, `Reply-To` passes `z.email()` | reject |
| 10 | blind | `messages.ts` formatters (`formatOsloDateTime`, DST) untested | low | only price/date covered indirectly in notify.test | patch (tests) |
| 11 | blind | jsdom/testing-library installed but unused | false | required by the spine Stack table for later component tests | reject |
| 12 | blind | migration `meta/` and lockfile missing from diff | false | excluded from the review diff on purpose; files exist and are not ignored | reject |
| 13 | blind | `service_slug` has no DB constraint | low | spine ERD fixes `text`; Zod enforces slugs; fix adds schema surface | reject |
| 14 | blind | `/admin` looks up the session twice | low | placeholder page replaced in Epic 5 | reject |
| 15 | blind | CI only on PR, actions pinned by tag, no browser cache | low | AD-13 asks for PR checks only | reject |
| 16 | blind | AD-2 not updated for `messages.ts` import and `Deps.ownerEmail`; only memlog | medium | ESLint allows it, architecture doc does not say so; later stories read AD-2 | defer (ML decides AD-2 wording) |
| 17 | edge | non-UUID id to `notifyOwner` throws instead of `not-found` | low | no caller passes untrusted ids yet | reject |
| 18 | edge | honeypot `website` may be autofilled | maybe-false | field name fixed by conventions; autofill with `autoComplete=off` unproven | reject |
| 19 | edge | phone has no max length | low | only bots meet it; adds a guard | reject |
| 20 | edge | empty `submissionId` ('' from a hidden input) fails validation | medium | `z.uuid().optional()` rejects ''; no-JS path in 1.4/1.5 would get VALIDATION on an invisible field | patch |
| 21 | edge | far-future desired date accepted | low | product rule not in spec | reject |
| 22 | edge | `SPAM_MIN_MS= ` (whitespace) becomes 0 | false | `process.loadEnvFile` and Next's loader trim values (checked: gives "") | reject |
| 23 | edge | `ADMIN_PASSWORD` > 128 chars | low | unlikely; adds a guard | reject |
| 24 | edge | second process on same `DATA_DIR` can corrupt PGlite | maybe-false | README warns; unknown whether PGlite locks the folder | defer (unverified, would be medium) |
| 25 | edge | `getAuth()` after `closeDb()` | false | scripts exit right after `closeDb()`; unreachable | reject |
| 26 | edge | .eml lines > 998 octets / long encoded-word | low | test mode only | reject |
| 27 | edge | dynamic `import()` bypasses layer rule | low | unlikely; adds a rule | reject |
| 28 | edge | `social[].url` accepts `javascript:` | low | `z.url()` allows any scheme; direct fix | patch |
| 29 | edge | spec says `vitest.config.ts`, file is `.mts` | low | fix would edit this spec | reject |
| 30 | verif | `countBookings` never asserted against data | gap | e2e sees 0 on an empty DB only | patch |
| 31 | verif | ESLint layer rules have no test | gap | regex typo would pass lint silently | patch |
| 32 | verif | max lengths in form schemas untested | gap | dropping `.max` passes all tests | patch |
| 33 | verif | «already exists» path of setup/create-admin never runs in CI | gap | CI runs each once on a fresh folder | patch |
| 34 | verif | `SpamFields` names not tied to server check | gap | no consumer until 1.3/1.4 | defer |

## Verification

**Commands:**
- `npm run lint` -- no errors
- `npm run format:check` -- clean
- `npm run typecheck` -- no errors
- `npm test` -- all green
- `npm run build` -- succeeds
- `npm run test:e2e` -- smoke test green

**Manual checks:**
- `next dev` and `next start`: sign in with curl, open `/admin` with the cookie, see the count; without cookie, redirected.
- `mail-out/` gets an `.eml` from a test-mode send; terminal line has no name, e-mail or phone.
