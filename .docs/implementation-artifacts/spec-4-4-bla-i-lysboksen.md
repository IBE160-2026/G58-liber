---
title: 'Story 4.4: Bla mellom bildene i lysboksen'
type: 'feature'
created: '2026-12-13'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-4-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** To see the next picture, a customer has to close the lightbox, find it in the grid and open it again. Story 4.4 was cut until after submission; on 2026-12-13 the user asked for it now.

**Approach:** Build Story 4.4 in `.docs/planning-artifacts/epics.md`: a counter («3 av 8») at the top, previous and next buttons beside the caption, paging with arrow keys and swipe, wrapping round at both ends, and one polite live region that reads the counter and caption. The gallery filter (Story 4.3) is not built, so paging covers all pictures. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- All in `gallery-grid.tsx` and its CSS module; three new texts in `content.json` (`previous`, `next`, `of`), required by the schema.
- The counter and «Lukk» share one sticky row. The arrows sit beside the caption, which has a fixed flex basis, so they do not move sideways between pictures.
- The live region is inside the dialog (content outside a modal dialog is not read) and is empty on opening.
- Swipe uses touch events, at least 50 px and more sideways than vertical. Two fingers or a zoomed page do not page.
- Arrow keys with Alt, Ctrl, Cmd or Shift are left to the browser.
- Focus on closing still goes to the picture that opened the lightbox, not the one shown last (EXPERIENCE).
- The picture element is keyed by file name, so the old picture never stands over the new caption.
- Verified 2026-12-13: lint, typecheck, format, 495 unit tests, build and 291 browser tests passed. Swipe is tested with simulated touch in Chromium only, not on a real phone.

## Review Triage Log

No code review was run: the user approved the page in the browser and asked for the commit.
