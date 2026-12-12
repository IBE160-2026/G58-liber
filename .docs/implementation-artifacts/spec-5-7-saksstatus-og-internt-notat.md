---
title: 'Story 5.7: Saksstatus og internt notat'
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

**Problem:** `/admin` shows whether the e-mail arrived, but not where each booking stands for Andreas (contacted? agreed? done?), and he has nowhere to write his own notes.

**Approach:** From the user's wish list A: an own **case status** for bookings (`new`, `contacted`, `agreed`, `completed`, `declined`: «Ny», «Kontaktet», «Avtalt», «Fullført», «Avslått»), apart from the e-mail status, changed with a drop-down in the opened row; and an **internal note** on bookings and messages. One form with one «Lagre» button. The customer never sees either. Show the page to the user in the browser before committing.

Not in this story: error message and attempt count on «Feilet», archiving (needs a retention period, Q-10), statistics.

</frozen-after-approval>

## Implementation Notes

- Migration `0004_case_status_and_note.sql`: enum `case_status`, `booking.case_status` (not null, default `new`), `booking.internal_note` and `contact_message.internal_note` (nullable). Safe on existing rows: every booking starts as «Ny».
- `saveCase` (`services/case-state.ts`) saves status (bookings only) and note; an empty or blank note is stored as null. `saveCaseAction` calls `requireAdmin()` first, validates with Zod (status from the enum, note at most `NOTE_MAX_LENGTH` = 2000), and refreshes `/admin`.
- A badge with the case status shows in the row unless it is «Ny». The form is in the opened row, with the note hint «Kunden ser ikke dette.»
- Confirming a booking (Story 5.6) sets «Avtalt» when the status is «Ny» or «Kontaktet», after the e-mail has been sent (outside the `try`, so a failed status update never marks a sent e-mail as failed). It never moves a booking that is «Fullført» or «Avslått».
- The note is personal data: never logged (AD-10).
- Two axe e2e tests got a 90 second timeout, because axe scans every row and a full run leaves many rows in the e2e database.
- Checks: lint, format:check, typecheck, test (467), build and test:e2e (206) green.

## Review Triage Log

Inline review by the implementer (no subagents, because the Agent tool is used only when the user asks).

- `requireAdmin()` before any `try`: covered by a test that also shows nothing changes without a session. No change.
- Case status and e-mail status are separate columns; only `notifyOwner` changes `emailStatus`. No change.
- Found while writing: the status update after a confirmation was first inside the `try` that releases the claim; a failure there would have marked a sent e-mail as not sent. Moved outside the `try`. Rewritten, with a test.
- Deferred: every row renders its form even when closed, so the page gets heavier as rows grow. Paging is already in `deferred-work.md`.
