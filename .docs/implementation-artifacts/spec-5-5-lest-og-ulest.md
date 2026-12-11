---
title: 'Story 5.5: Lest og ulest'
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

**Problem:** Andreas cannot tell which bookings and messages he has already dealt with. «Sendt» only says that the e-mail to him went through.

**Approach:** The user asked for read and unread after seeing Story 5.4. Every booking and message gets `read_at` (empty means unread). An unread row shows the text badge «Ulest», and an unread row has a button «Merk som lest». A row that is read stays read: there is no way back (the user's own choice after seeing the first version). The summary line counts unread rows. Separate from the e-mail status, which only `notifyOwner` changes. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- Migration `0002_read_at.sql` adds two nullable columns only, so it is safe on existing data. Existing rows start as unread.
- `markRead(kind, id)` in `admin-actions.ts` calls `requireAdmin()` first, validates with Zod, and calls `markReadState` (`services/read-state.ts`). Only `readAt` changes.
- The result is said in the page's status region («Markert som lest.»), shared with «Send e-post på nytt».
- Opening a row does not mark it as read, so the state is always the one Andreas chose.
- Checks: lint, format:check, typecheck, test (440), build and test:e2e (202) green.

## Review Triage Log

Inline review by the implementer (no subagents, because the Agent tool is used only when the user asks).

- `requireAdmin()` before any `try`: covered by a test that also shows nothing changes without a session. No change.
- Unknown id or kind gives `VALIDATION`, not a silent success. No change.
- Deferred: replying from the admin panel needs a real e-mail provider (only file mode exists), a verified sender domain and a place to store replies. Not built.
