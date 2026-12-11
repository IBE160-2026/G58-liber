---
title: 'Story 5.2: Se bestillinger og meldinger'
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

**Problem:** `/admin` only shows the number of bookings. Andreas cannot see who has ordered or written, or whether the e-mail to him arrived, so a customer can be forgotten when an e-mail fails.

**Approach:** Build Story 5.2 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): admin readers in `services/admin.ts` that call `requireAdmin()` first, and `/admin` with two lists (bookings, messages), newest first, each row a `<details>` with the time in Europe/Oslo, service or «Melding», name and the e-mail status as text, marked «Ikke sendt» by the same rule as `npm run unsent`. The placeholder booking count goes away. The resend button is Story 5.3. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- `listBookings` and `listMessages` in `src/server/services/admin.ts` take `deps` (so Vitest can use in-memory PGlite) and sort with `createdAt` descending, then `id`. `getBookings` and `getMessages` call `requireAdmin()` first and only then `getDeps()`; a test shows the database is not touched without admin. The placeholder `getBookingCount` and `countBookings` are removed, and the smoke and login e2e tests now check the «Bestillinger» heading.
- «Ikke sendt» uses `isUnsent()`, added to `services/unsent.ts` next to the SQL of `listUnsent`. A test puts one row of every kind in both tables and checks that the flagged ids equal the ids of `listUnsent`, so the two rules cannot drift apart.
- The page maps rows to ready strings (time with `formatOsloDateTime`, status text, links) and `src/components/admin-list.tsx` only draws them, because components may not import from `src/server`. A service slug that is no longer in the content falls back to the slug itself.
- Each row is a `<details>` inside a `<li>`; the summary is at least 48 px tall and stacks on a phone. The status badge is always text; «Ikke sendt» also gets the error colour.
- The e2e test (`e2e/admin-list.spec.ts`) makes its rows through the real forms and checks the order against a second booking it made itself, so other tests running at the same time cannot break it.

## Review Triage Log

Inline review by the same session, 2026-12-11 (no reviewer subagent; the user did not ask for one).

1. The lists load every row with no paging — low, deferred (a few dozen rows is the expected size; the e2e database has several hundred and the page still renders fast).
2. Column widths differed from row to row on a wide screen — low, patched (fixed width for the title column), seen in a screenshot.
3. The old first Tab after sign-in now lands on a row instead of «Logg ut» — low, already deferred in Story 5.1; the entry now says so.
