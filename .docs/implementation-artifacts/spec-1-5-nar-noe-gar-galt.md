---
title: 'Story 1.5: When something goes wrong'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '3ff33eb301eab7532393d586736e0248c0ec181c'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-1-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** On `/bestill` every failure shows one general sentence: no message at the invalid field, no phone or e-mail to fall back on, and a spam stop looks the same as nothing. Andreas has no way to see bookings whose e-mail never reached him, and a row stuck in `sending` after a crash can never be sent again.

**Approach:** Build Story 1.5 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 1.5: Når noe går galt») state: field errors in the shared form component, the send-failure message with contact links, a stale-`sending` reclaim in `notifyOwner`, `npm run unsent`, and the tests (Vitest, Playwright incl. keyboard-only and no-JS). One PR from `story/1-5-nar-noe-gar-galt`.

## Boundaries & Constraints

**Always:**
- Field errors (`VALIDATION`): message under each invalid field with the exact text from `fieldErrors`, in an element with an id; the field gets `aria-invalid="true"` and the id added to `aria-describedby` (the address keeps its hint id too); border and text in `--color-error`, never colour alone. With JS, focus moves to the first invalid field in form order. A field's message disappears as soon as its value is valid in the browser (`checkValidity()`), and `aria-invalid` goes with it. Alert region stays empty for `VALIDATION`. All values stay. Works without JS too (errors and values rendered in the reloaded page).
- `SEND_FAILED` and `SPAM` show the same text in the alert region: «Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.», followed by a `tel:` link and a `mailto:` link built from `getPublicContact()` (passed from the page). No «sendt», button active, focus on the send button. Nothing reveals the spam check.
- Retry with the same `submissionId` keeps the Story 1.4 behaviour (no new row, `notifyOwner` again, at most one customer e-mail).
- One migration: nullable `sending_since timestamptz` on `booking` and `contact_message`. `notifyOwner` sets it when it claims a row and also claims `sending` rows whose `sending_since` is older than 10 minutes. It stays the only code that changes `email_status`.
- `npm run unsent` (`scripts/unsent.ts`): lists bookings and messages with `pending`, `failed`, or `sending` older than 10 minutes (by `sending_since`, or `created_at` if null) with type, id, time (Europe/Oslo), service slug (`-` for messages) and status, oldest first; never name, e-mail, phone, address or message. Prints a clear Norwegian line when there are none.
- Dev-server guard: opening the database takes a lock file beside `DATA_DIR` (`<DATA_DIR>.lock` with the pid). If another live process holds it, opening fails with a clear Norwegian message telling ML to stop `npm run dev`; a lock from a dead process is taken over. Released on `closeDb()` and on exit. Applies to every script.
- Texts the customer sees live in `content.json` (`booking`), not in components.

**Never:**
- No new spam text, no client-side copy of the Zod rules (browser validity only clears messages; the server decides). No real e-mail provider. No admin UI. No personal data in terminal output or logs. No change to the confirmation wording from Story 1.4.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| bad phone | phone «12», rest valid | message «Telefonnummeret ser ikke riktig ut.» under phone, `aria-invalid`, focus on phone, values kept | N/A |
| two invalid | name empty (browser check bypassed) and bad e-mail | two messages; focus on name (first in order) | N/A |
| corrected | user fixes phone | phone message and `aria-invalid` gone; other messages stay | N/A |
| owner mail fails | sender throws | row `failed`; alert text + tel/mailto links; button active and focused | N/A |
| spam | `website` filled | same alert as send failure; nothing stored | N/A |
| stale sending | row `sending`, `sending_since` 11 min ago | `notifyOwner` claims and sends; `unsent` lists it before | N/A |
| fresh sending | `sending_since` 2 min ago | `notifyOwner` → `busy`; `unsent` does not list it | N/A |
| no JS | submit with JS off | server answer after reload: confirmation, or errors and values | honeypot only |
| dev server on | lock held by live pid | `npm run unsent` exits 1 with the stop-the-dev-server message | N/A |

</frozen-after-approval>

## Code Map

- `src/components/action-form.tsx` -- shared form; add `fieldErrors` to `ActionFormState`, focus-first-invalid and focus-submit effects, alert content (text + links) via `texts`/new `contact` prop; keep regions always rendered.
- `src/components/booking-form.tsx` -- render per-field messages and aria; clear on `input`/`change` when valid; pass contact.
- `src/components/booking-form.module.css` -- error border/text with `--color-error`.
- `src/app/(order)/bestill/page.tsx` -- pass `getPublicContact()` to the form.
- `src/content/content.json` + `src/content/schema.ts` -- extend `booking.sendFailed`; add link labels if needed.
- `src/server/db/schema.ts` + `drizzle-kit generate` -- `sendingSince`; never hand-write SQL.
- `src/server/services/notify.ts` (+ test) -- stale reclaim, set `sendingSince`.
- `src/server/services/unsent.ts` (+ test) -- `listUnsent(db, now)` returning PII-free rows; `scripts/unsent.ts` formats and prints; `package.json` `unsent` script (same `tsx --conditions=react-server` form as `setup`).
- `src/server/db/client.ts` (+ test) -- lock file in `getHolder`, release in `closeDb`.
- `src/server/messages.ts` -- `fieldErrors` texts already exact; reuse `todayInOslo`-style Oslo formatting for the script.
- `e2e/booking-submit.spec.ts` / new `e2e/booking-errors.spec.ts` -- `SPAM_MIN_MS=0`, mail dir `mail-out/e2e` from `playwright.config.ts`.
- `README.md` -- document `npm run unsent` and the lock.

## Tasks & Acceptance

**Execution:**
- [x] `src/server/db/schema.ts`, migration -- add `sendingSince` via `npm run db:generate`
- [x] `src/server/services/notify.ts`, `notify.test.ts` -- stale reclaim + timestamp; tests for stale/fresh/`failed`
- [x] `src/server/services/unsent.ts`, `unsent.test.ts` -- listing rules and no PII fields
- [x] `src/server/db/client.ts` + test -- lock file acquire/takeover/release
- [x] `scripts/unsent.ts`, `package.json`, `README.md` -- the command
- [x] `src/content/*` -- texts
- [x] `src/components/action-form.tsx`, `booking-form.tsx`, CSS, `page.tsx`, component tests -- field errors, alert with links, focus rules
- [x] `e2e/booking-errors.spec.ts` -- field errors with focus; keyboard-only booking start to finish; booking with JS disabled (success, and errors with values); axe on the error state

**Acceptance Criteria:** all criteria of Story 1.5 in `epics.md`.

## Implementation Notes

- Migration `0001_sending_since.sql` generated with `drizzle-kit generate --name sending_since`.
- `notifyOwner` finishes only its own claim (`sending_since` = its claim time), so a call whose claim was taken over after 10 minutes cannot overwrite the newer result. Rows in `sending` without `sending_since` (from before the migration) count as stale by `created_at`.
- Radios cannot take `aria-invalid` (jsx-a11y), so a service error puts `aria-describedby` and `data-invalid` on the fieldset; `ActionForm` focuses the checked (or first) radio in it.
- Clearing a field message is generic in `ActionForm` (`onInput`/`onChange` + `checkValidity()`), so the Epic 2 contact form gets it too.
- `telHref` moved from `site-footer.tsx` to `src/components/contact-links.ts` (shared with the alert links). New content keys `booking.callLink` («Ring») and `booking.emailLink` («Send e-post til»).
- Lock: `acquireDbLock`/`releaseDbLock` in `client.ts`; the message also names the lock file (relative path) in case a reused pid looks alive. All scripts end through `scripts/lib/fail.ts`, which prints only the message for `DbLockedError`. `npm run unsent` formatting is in `scripts/lib/format-unsent.ts` (tested).
- E2E keyboard test: Chromium's date field can take extra Tab stops, so the test tabs until «Navn» has focus (at most 4).

## Spec Change Log

## Review Triage Log

| # | Layer | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | blind, edge | phone message hides after one keystroke because `type="tel"` without `pattern` is browser-valid while the server still rejects it | low | real, but the server shows the message again at the next send and nothing is lost; the frozen rule names `checkValidity()`, and a `pattern` would swap our text for the browser's own bubble | reject (raised with ML) |
| 2 | blind, edge | `VALIDATION` with errors only on hidden fields (bad `submissionId`) shows nothing | low | only reachable by tampering: the page and the browser both make valid UUIDs | reject |
| 3 | blind, edge | two processes reading the same dead pid can both take the lock | low | needs two processes starting in the same instant after a crash; fix needs atomic rename logic | reject |
| 4 | blind, edge, verif | reused pid (Windows) makes a stale lock look alive | low | message already says to delete the file; README claims automatic takeover | patch (README) |
| 5 | blind | README says the lock is removed when the process ends; a killed process can leave it | low | `process.once('exit')` does not run on every kill | patch (README, with #4) |
| 6 | blind, edge | a send slower than 10 minutes can be taken over and sent twice; final update matching no row still returns `sent` | low | file sender is instant; architecture fixes 10 minutes; rule is unwritten for a future real sender | patch (comment on `STALE_SENDING_MS` and `EmailSender`) |
| 7 | edge | lock is taken on the first `getDb()`, so a dev server that has not touched the database yet does not stop `npm run unsent` | low | no damage: dev cannot open the folder while the script holds it, and the script runs for seconds; eager opening needs new startup code | reject (raised with ML) |
| 8 | blind | `unsent` only lists; nobody is alerted and nothing resends | false | spec and AD-4 define a listing command; resending belongs to the admin page (Epic 5) | reject |
| 9 | blind | `contact` optional although the text promises links | low | page always passes it; Epic 2 reuse could forget it | patch (make required) |
| 10 | blind | README quotes the empty-list text without its second sentence | low | `format-unsent.ts` prints two sentences | patch |
| 11 | blind | address error shown before the hint but read after it | low | `aria-describedby` is `hint error` | patch (error id first) |
| 12 | blind | `onInput` and `onChange` both run `handleFieldEdit` | low | React `onChange` already fires per input; names can repeat | patch |
| 13 | blind | `client.test.ts` relies on per-file config cache isolation | low | Vitest isolates files by default; no shared config read | reject |
| 14 | blind | no test for `failScript`, no-JS service error, stale `sending` contact message | low | verification layer found no gap; logic shared with tested paths | reject |

## Verification

**Commands:**
- `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e` -- all green

**Manual checks:**
- `npm run dev` + `npm run unsent` in another terminal → refused; stop dev → list printed without personal data.
- ML: NVDA on `/bestill` — field errors read with the field, confirmation not read twice (deferred from Story 1.4).
