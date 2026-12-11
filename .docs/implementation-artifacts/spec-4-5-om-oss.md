---
title: 'Story 4.5: Om oss'
type: 'feature'
created: '2026-12-11'
status: 'in-review'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-4-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** «Om» in the menu leads to the 404 page. A customer who has never heard of Dimmen cannot see who Andreas is or what he can do, and there are no reviews to build trust on.

**Approach:** Build Story 4.5 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): the prerendered page `/om-oss` with the page head «Om Andreas», a profile (4:5 picture, left out when `content.json` has none), three big numbers, a fact list, a four-picture mosaic and a closing band with an unfilled link to `/bestill`. The big numbers, mosaic and closing band from the front page (Story 6.3) are reused, not copied. All text is a draft for Andreas to approve (`about.draft`). Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- Texts live in a new `about` block in `content.json`, checked by `aboutSchema`. `profile.image` is optional: without it the page shows the profile without a picture and without a placeholder, as the story says (covered by the component test).
- The profile picture is `andreas-drone.jpg` from the design proposal (already in the repository, 1000 × 1250 = 4:5). It went through `npm run images` (no metadata). Andreas must approve it with the text (Q-15).
- `BigNumbers`, `PhotoExamples` and `ClosingBand` now take their texts as props; the front page passes `content.home.*`, so it looks the same. `ClosingBand` takes the button as `children`: the front page passes the filled `PageOrderButton`, «Om oss» an outlined link, so «Bestill tjeneste» stays the only filled button.
- Section backgrounds alternate (mosaic, fact list, closing band), so the two alt-coloured sections never touch.
