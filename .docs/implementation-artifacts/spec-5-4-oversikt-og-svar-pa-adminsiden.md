---
title: 'Story 5.4: Oversikt og svar på adminsiden'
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

**Problem:** `/admin` lists every row alike, so Andreas must scan the whole list to see what needs attention, and he must copy the customer's address to answer.

**Approach:** Three small additions, agreed with the user after Story 5.2: (1) a summary line above the lists, with rows that are not sent first; (2) a «Svar» `mailto:` link in an opened row, with the subject filled in; (3) a coloured edge and a small icon per status. Status stays text. Not built: delete or archive (needs a retention period, Q-10), a «besvart» marker, search or filter, charts. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- `listBookings` and `listMessages` put `unsent` rows first and keep newest first inside each group (`unsentFirst`). The summary line is `adminSummary(unsent, bookings, messages)` in `messages.ts`: «2 ikke sendt · 4 bestillinger · 2 meldinger», or «Alt er sendt …».
- `mailtoHref(email, subject?)` encodes the subject. «Svar» sits inside the opened row, so a closed list stays calm.
- The edge is `border-left` on the row (error colour for not sent, accent for sent, line colour while waiting); the icon is inline SVG with `aria-hidden`, next to the status text.
- Checks: lint, format:check, typecheck, test (432), build and test:e2e (201) green.

## Review Triage Log

Inline review by the implementer (no subagents, because the Agent tool is used only when the user asks).

- Colour never carries the status alone: the text «Sendt», «Feilet» etc. is still in every row. No change.
- `mailto:` subject is encoded with `encodeURIComponent`; the e-mail address is the customer's own and is not logged. No change.
- Deferred: the summary counts all rows, not only the last 30 days, because there is no paging yet (already in `deferred-work.md`).
