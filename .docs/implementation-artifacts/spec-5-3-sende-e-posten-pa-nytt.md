---
title: 'Story 5.3: Sende e-posten på nytt'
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

**Problem:** When the e-mail to Andreas fails, the row is stored and marked «Feilet» or «Venter» on `/admin`, but Andreas can only see it. The only way to send it again is a script, and the customer's confirmation is also waiting for that first successful send.

**Approach:** Build Story 5.3 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): a button «Send e-post på nytt» on rows with `failed` or `pending`, a Server Function in `admin-actions.ts` that calls `requireAdmin()` before any `try` and then `notifyOwner`, a status region with the result, and the customer confirmation on the first successful send only. The test-only failure is `EMAIL_FAIL_ONCE`, set only in the Playwright config. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- `resendEmail(kind, id)` in `admin-actions.ts` calls `requireAdmin()` first, validates input with Zod, calls `resendOwnerEmail` (`services/resend.ts`) and revalidates `/admin`. `notifyOwner` stays the only code that changes `emailStatus`, so two presses at once send one e-mail.
- The customer confirmation moved to `services/customer-confirmation.ts` and is used by `booking.ts`, `contact.ts` and `resend.ts`. It is sent only when `notifyOwner` returns `sent`, which can happen once per row.
- The button shows only for `failed` and `pending`. A page-level status region (`ResendProvider`) is always in the DOM, because the row loses its button after success.
- `EMAIL_FAIL_ONCE` (marker, fails the first send of each e-mail that contains it) is read in `config.ts` and set only in `playwright.config.ts`, not in `.env.example`.
- Checks: lint, format:check, typecheck, test (429), build and test:e2e (199) green; `admin-resend.spec.ts` stable at 12/12 with `--repeat-each=3`.

## Review Triage Log

Inline review by the implementer (no subagents, because the Agent tool is used only when the user asks).

- `requireAdmin()` before any `try`: checked in the action and covered by a test that also shows the database is not touched without a session. No change.
- Concurrency: two presses at once give one e-mail (unit test with `Promise.all` and an e2e check with one POST). No change.
- No personal data in logs: only `CUSTOMER_EMAIL_FAILED` and the id. No change.
- Test hook only in the Playwright config: grep of `.env.example` shows no `EMAIL_FAIL_ONCE`. No change.
- Deferred: no limit on how often Andreas can press the button; not a risk for one trusted admin. Not added to `deferred-work.md`.

