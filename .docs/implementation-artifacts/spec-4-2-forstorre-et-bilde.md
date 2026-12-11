---
title: 'Story 4.2: Forstørre et bilde'
type: 'feature'
created: '2026-12-11'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-4-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** A picture in the gallery opens only as a bare image file. A customer on a phone cannot enlarge it and then go back to the grid in one step.

**Approach:** Build Story 4.2 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): with JavaScript, a tap, Enter or Space on a picture opens a native `<dialog>` lightbox with the picture, «Lukk», the caption and the credit; Esc, «Lukk» and the backdrop close it and focus returns to the picture. Without JavaScript the pictures stay plain links to the image file (Story 4.1). Paging between pictures and the counter are Story 4.4 (cut). Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- `GalleryGrid` is now a Client Component (it holds the open picture and drives the dialog). It is still prerendered, so without JavaScript the pictures stay plain links to the image files. After hydration each link gets `role="button"` and a label («Forstørr bilde: …»), and Space also opens it (a link only reacts to Enter). A click with Ctrl, Cmd, Shift or the middle button is left alone, so «open in new tab» still works.
- The service name is looked up in the page and passed in, so the Client Component does not pull in the whole of `content`.
- The dialog is opened directly in the click handler. A first version used an effect and could get out of step with the state when Esc and a quick new press came close together; a late `close` event is now ignored if the dialog was opened again.
- The page behind is locked with `body:has(dialog[open])` (the browser does not do it) and `scrollbar-gutter: stable`, so the page does not jump sideways.
- The dark background is 96 % opaque as in DESIGN.md, so the page behind showed faintly through; a 14 px blur hides it.
- Picture and text get `max(100dvh − 12rem, 16rem)` of height. On a phone on its side the dialog scrolls and «Lukk» stays in view (sticky).
- Not built (Story 4.4, cut): counter, previous and next, swipe. The lightbox has no service link; the story does not ask for one.

## Review Triage Log

Blind Hunter, 2026-12-11.

1. Page jumps sideways when the scrollbar disappears — low, patched (`scrollbar-gutter`).
2. Fixed `12rem` fails in landscape and with large text; «Lukk» can scroll away — medium, patched (min size, sticky «Lukk»), landscape test added.
3. No test of the no-JavaScript path in the 4.2 change — low, patched: the existing no-JavaScript test now also checks that there is no role and no label.
4. The lightbox picture has no loading state — low, partly patched: it now holds its shape (aspect ratio). Preloading and a failure state rejected: the picture is already in the cache from the grid in most cases, and the fix adds more than it is worth.
5. The colon is stored in `enlarge` — low, rejected: one language, and the schema comment says so.
6. Dragging to select the caption can close the lightbox — low, rejected: rare, and the fix needs extra pointer tracking.
7. Tab inside the dialog and a second picture after closing — low, rejected: the native modal dialog traps focus. The second-picture case is covered by the keyboard test (Enter and Space on the same picture).
8. «44 px» in the test and comment against the 48 px token — low, rejected: the story asks for at least 44 px, and the comment now names the token.
9. Test ignores alpha in the contrast check — low, rejected: the border is opaque; only the dark background is almost opaque.
10. Paperwork (spec notes, sprint status, session log) — false: done at the end of the workflow.

Found while repeating the tests: a keyboard test failed one run in four under load. The cause was a real race in the first version (see above), not the test.

