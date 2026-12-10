---
title: 'Story 1.4: Send the booking and get a confirmation'
type: 'feature'
created: '2026-12-10'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '58880ad1f2cb737e4363bfdd74fa9e8c8e502e5c'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-1-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The booking form on `/bestill` does nothing. A broker must be able to send it and see at once that it was received, and Andreas must get everything he needs by e-mail.

**Approach:** Build Story 1.4 exactly as its acceptance criteria in `.docs/planning-artifacts/epics.md` («Story 1.4: Sende bestillingen og få bekreftelse») state: a Server Function in `src/server/actions/booking-actions.ts`, a booking service that saves first and then calls `notifyOwner`, a customer confirmation e-mail, and a shared form component that later serves the contact form (Epic 2). Deliver as one PR from `story/1-4-sende-bestillingen` that closes issue #15.

## Boundaries & Constraints

**Always:**
- Save-then-send (AD-4): validate with `createBookingSchema` and `isSpam`; insert with `pending`, `service_slug`, `price_nok` looked up from `content.json` by slug (never from the form); then `notifyOwner(deps, 'booking', id)`; only when its outcome is `'sent'` (first successful send) send the customer confirmation. A failing customer e-mail is logged as `console.error('CUSTOMER_EMAIL_FAILED', id)` and the confirmation still shows.
- `submissionId`: generated in the browser (`crypto.randomUUID()`) in a hidden field; missing (no JS) → generated on the server. A repeated `submissionId` inserts no new row (`onConflictDoNothing` on the unique index) and calls `notifyOwner` for the existing row.
- `ActionResult` exactly as in `result.ts`: `{ ok: true, sentAt }` where `sentAt` is the ISO time the owner e-mail was sent (`already-sent` also returns ok); `VALIDATION` with `fieldErrors` and `values`; `SPAM` with nothing stored; `SEND_FAILED` when `notifyOwner` returns `failed` or `busy`. Exceptions never reach the browser.
- Customer e-mail text lives in `src/server/messages.ts`: summarises service, price, address, date; says Andreas confirms the time, the images come as a link by e-mail, and he replies within 24 hours; never says the time is agreed. «vi» is not used.
- UI (shared form component `src/components/action-form.tsx`, used by `booking-form.tsx`): `<form action>` via `useActionState` so it also posts without JS; empty status region (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) and alert region (`role="alert"`) present from page load and never `display: none`; while pending: button «Sender …», `aria-disabled="true"`, fields `readonly`, repeated clicks and Enter ignored; on success: button replaced by pill «Bestilling sendt kl. HH:MM» with check mark (same pill shape), status text «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.», focus to the confirmation box (`tabindex="-1"`, not itself `role="status"`), fields locked, text link «Ny bestilling» unlocks, clears and gets a new `submissionId`. HH:MM is `sentAt` in Europe/Oslo assembled by hand (`formatToParts`, not `toLocaleTimeString`).
- On any `ok: false` the form keeps its values and shows one general text in the alert region («Bestillingen ble ikke sendt. Det du har skrevet er beholdt, så du kan prøve igjen.»); field-level messages, contact links and no-JS details are Story 1.5.
- Remove Story 1.3's temporary `method="post"` and `preventDefault`. Render `<SpamFields />`.

**Never:**
- No field-level error UI, no `npm run unsent`, no retry UI (Story 1.5). No new migration. No real e-mail provider.
- Never write names, e-mail, phone or address to the terminal.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| happy path | valid Video booking | row `sent`, price 3000 from content; `.eml` to `CONTACT_EMAIL` with service, price and the five fields; second `.eml` to the customer; `{ ok: true, sentAt }`; UI shows «Bestilling sendt kl. HH:MM» | N/A |
| invalid | empty field, bad e-mail/phone, date before today (Oslo, incl. 23:30 UTC = next day), unknown slug — browser check bypassed | nothing stored or sent; `VALIDATION` + `fieldErrors` + `values` | N/A |
| spam | `website` filled, or sent faster than `SPAM_MIN_MS` | nothing stored or sent; `{ ok: false, error: 'SPAM' }` | N/A |
| price | form posts a price field or another price | stored price comes only from `content.json` | N/A |
| customer mail fails | owner send ok, customer send throws | `{ ok: true }`, row `sent`, log `CUSTOMER_EMAIL_FAILED` + id only | logged |
| owner mail fails | `notifyOwner` → `failed` | `SEND_FAILED`, row `failed`, no customer e-mail | logged by notify |
| same submissionId | second post with same id | no new row; `notifyOwner` called again; already sent → ok | N/A |
| double click | two quick clicks / Enter while pending | one request | N/A |

</frozen-after-approval>

## Code Map

- `src/server/actions/schemas.ts` -- `createBookingSchema(now)`, `toFieldErrors`; `submissionId` already optional and '' → undefined.
- `src/server/actions/spam.ts` -- `isSpam(fields, { minMs, now })`; `getConfig().SPAM_MIN_MS`.
- `src/server/actions/result.ts` -- `ActionResult`, `FieldName`.
- `src/server/services/notify.ts` -- `notifyOwner(deps, kind, id)` returns `'sent' | 'failed' | 'already-sent' | 'busy' | 'not-found'`; only code that changes `email_status`.
- `src/server/deps.ts` (`getDeps()`), `src/server/test-deps.ts` (`createTestDeps()`, fake sender with `fail`/`sent`).
- `src/server/messages.ts` -- add `customerBookingEmail(...)`; reuse `formatPriceNok`, `formatDesiredDate`.
- `src/content/index.ts` -- `getService(slug)` for name and `priceNok`.
- `src/components/booking-form.tsx` (Story 1.3) -- uncontrolled fields with `values` prop; TODO to remove `method="post"`/`preventDefault`; summary and live region stay.
- `src/components/spam-fields.tsx` -- `website` + `startedAt`.
- `eslint.config.mjs` -- components may import only `src/server/actions/*-actions` (value) and types; `booking-actions.ts` starts with `'use server'` and exports only the action.
- `playwright.config.ts` -- e2e server uses `MAIL_OUT_DIR=mail-out/e2e`, `SPAM_MIN_MS=0`.

## Tasks & Acceptance

**Execution:**
- [x] `src/server/services/booking.ts` + `booking.test.ts` -- `createBooking(deps, input, now)`: price lookup, insert with conflict handling, `notifyOwner`, customer e-mail; returns an outcome the action maps to `ActionResult`; tests for every matrix row (incl. Oslo midnight date, price from content, customer failure, same id)
- [x] `src/server/messages.ts` + test -- `customerBookingEmail`, plus the general error text and confirmation texts for the UI if they are system texts
- [x] `src/server/actions/booking-actions.ts` + test -- `'use server'`; parse `FormData`, spam check, schema, call the service via `getDeps()`; returns `ActionResult`; never throws to the browser
- [x] `src/components/action-form.tsx` (+ CSS) -- shared form: `useActionState`, status and alert regions, pending/locked/confirmation states, focus handling, double-submit guard, «Ny bestilling» reset; generic over the field set so Epic 2 reuses it
- [x] `src/components/booking-form.tsx` -- use `ActionForm` with `submitBooking`, hidden `submissionId`, `<SpamFields />`; remove the Story 1.3 TODO
- [x] `e2e/booking-submit.spec.ts` -- `/bestill?service=video` → fill → send → «Bestilling sendt kl. …» visible and focused; the e2e `mail-out` folder gets one `.eml` to the owner with all five fields and «Video» and one to the customer; pending state shows «Sender …»; «Ny bestilling» clears; axe after success

**Acceptance Criteria:** all criteria of Story 1.4 in `epics.md`.

## Implementation Notes

- UI texts («Sender …», «Bestilling sendt kl.», the note, «Ny bestilling», the general error) are page copy, so they live in `content.json` under `booking` (schema extended), not in `messages.ts`.
- `ActionForm` dispatches by hand in `onSubmit` (keeps `<form action>` for no-JS), so React does not auto-reset the fields after an answer; a ref blocks a second submit before the pending render.
- `submissionId`: the page makes one per request (so no-JS double submits and reloads are one booking); the client keeps it for retries and makes a new one on «Ny bestilling». If missing, the browser makes one at send, else the action does and returns it in `values`.
- A retry with the same id after a failed send updates the stored row (fields and price) while it is `pending`/`failed`; `sending`/`sent` rows are never touched.
- With JS the form dispatches through a client wrapper around the Server Function, so a failed request becomes `SEND_FAILED` instead of hitting the error boundary.
- `sentAt` for `already-sent` is the time of the answer: there is no column for when the owner e-mail went out, and no migration was allowed.
- «Ny bestilling» is a link to `/bestill` (works without JS); with JS it prevents navigation, resets in place and restarts `startedAt`.
- Radios are `disabled` while locked (radios cannot be `readonly`); text fields are `readonly`.

## Spec Change Log

## Review Triage Log

| # | Layer | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | blind, edge | corrections after `SEND_FAILED` are dropped: retry with the kept `submissionId` sends the old stored row | medium | `onConflictDoNothing` then select | patch (update fields while the row is `pending`/`failed`) |
| 2 | blind, edge | a failed network request rejects into the error boundary; form lost, `busyRef` stuck | medium | `startTransition(() => formAction(...))` unguarded | patch |
| 3 | edge | without JS every POST gets a new server id, so reload/double submit duplicates | medium | id made in the action when missing | patch (page renders a server-made id per request) |
| 4 | blind | «Ny bestilling» does nothing without JS | low | `type="button"` with `onClick` only | patch (link to `/bestill`, reset with JS) |
| 5 | blind, edge | «Ny bestilling» keeps the old `startedAt`, so the spam timer no longer applies | low | hidden input not reset | patch |
| 6 | verif | BookingForm error path (alert text, refilled values and service) untested | gap | mocked action never answers | patch |
| 7 | verif | lock asserted only on «Navn» | gap | other fields and radios unchecked | patch |
| 8 | verif | summary re-sync after «Ny bestilling» untested | gap | test never changes service | patch |
| 9 | verif | server-made id returned in `values` on failure untested | gap | tests send their own ids | patch |
| 10 | verif, blind | `busy`/`not-found` outcomes untested in `createBooking` | gap | only notify.test covers `busy` | patch |
| 11 | blind, edge | generic error text for `VALIDATION`/`SPAM` misleads; field messages missing | low | spec assigns field messages and SPAM wording to Story 1.5 | reject |
| 12 | edge | row stuck in `sending` makes every retry fail | medium | already deferred from Story 1.1 to 1.5 | defer (carried) |
| 13 | blind, edge | `already-sent` shows the retry time | low | no `sent_at` column; spec forbids a migration | reject |
| 14 | blind | confirmation may be announced twice | maybe-false | AC asks for both status text and focus; Story 1.5 has the NVDA check | defer |
| 15 | blind | confirmation pill looks like a button; radius comment | false | the pill is the inner `button-primary`; container radius is separate | reject |
| 16 | blind | customer e-mail lacks name, phone, reference | low | AC lists the required contents | reject |
| 17 | blind | disabled radios drop focus to body | low | rare; radios cannot be readonly | reject |
| 18 | edge | `min` date stale past midnight | low | accepted since Story 1.3; server rejects | reject |
| 19 | blind | `mail-out/e2e` never cleaned; duplicated e2e helper | low | test speed only | reject |
| 20 | edge | booking.test lacks the Oslo midnight case | false | covered in booking-actions.test | reject |

## Verification

**Commands:**
- `npm run lint` -- no errors
- `npm run format:check` -- clean
- `npm run typecheck` -- no errors
- `npm test` -- all green
- `npm run build` -- succeeds
- `npm run test:e2e` -- all green

**Manual checks:**
- Send a booking in `npm run dev`; open the two new `.eml` files in `mail-out/`; the terminal shows only `EMAIL_WRITTEN <file>` lines.
