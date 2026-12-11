---
title: 'Story 5.6: Bekrefte bestilling med dato'
type: 'feature'
created: '2026-12-11'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-5-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The customer's first e-mail says Andreas will confirm the booking within 24 hours, but there is no way to do it from `/admin`. Andreas must write the confirmation by hand.

**Approach:** The user asked for a confirm button, and chose (after a question) that Andreas picks an agreed **date**, with no time of day, because the time is agreed with the customer afterwards. On a booking that is not confirmed, «Bekreft bestilling» opens a small form with «Avtalt dato» (starting at the wanted date, never before today) and «Send bekreftelse». The customer gets a fixed e-mail with service, address, date and price, and the row shows «Bekreftet». Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- Migration `0003_booking_confirmed.sql` adds `confirmed_at` and `confirmed_date`, both nullable, so it is safe on existing data.
- `confirmBooking` (`services/confirm-booking.ts`) claims the row first (`confirmed_at` set only where empty), so two presses send one e-mail. If the e-mail fails, the claim is released and the row is not marked; the log has only `BOOKING_CONFIRM_FAILED` and the id.
- `confirmBookingAction(id, date)` in `admin-actions.ts` calls `requireAdmin()` first, validates with Zod (`z.iso.date()`), and refreshes `/admin`.
- The customer's first e-mail now says «bekreftelse på datoen» instead of «på tidspunktet», since the confirmation has a date, not a time.
- The result is said in the shared status region («Bekreftelsen er sendt til kunden.»). A date before today gives «Velg en dato fra og med i dag.»
- Checks: lint, format:check, typecheck, test (454), build and test:e2e green.

## Review Triage Log

Inline review by the implementer (no subagents, because the Agent tool is used only when the user asks).

- `requireAdmin()` before any `try`: covered by a test that also shows nothing is sent or changed without a session. No change.
- A booking is never marked «Bekreftet» without the e-mail having been sent: the claim is released on failure (test). No change.
- Deferred: once confirmed, the date cannot be changed from the panel; Andreas uses «Svar» for a change. The confirmation is a fixed text; free-text replies from the panel need a real e-mail provider (see 5.5).
- Deferred: with a real e-mail provider the confirmation is only as reliable as the sender domain set up at launch.
