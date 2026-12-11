---
title: 'Story 4.5: Om oss'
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

**Problem:** «Om» in the menu leads to the 404 page. A customer who has never heard of Dimmen cannot see who Andreas is or what he can do, and there are no reviews to build trust on.

**Approach:** Build Story 4.5 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): the prerendered page `/om-oss` with the page head «Om Andreas», a profile (4:5 picture, left out when `content.json` has none), three big numbers, a fact list, a four-picture mosaic and a closing band with an unfilled link to `/bestill`. The big numbers, mosaic and closing band from the front page (Story 6.3) are reused, not copied. All text is a draft for Andreas to approve (`about.draft`). Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- Texts live in a new `about` block in `content.json`, checked by `aboutSchema`. `profile.image` is optional: without it the page shows the profile without a picture and without a placeholder, as the story says (covered by the component test).
- The profile picture is `andreas-drone.jpg` from the design proposal (already in the repository, 1000 × 1250 = 4:5). It went through `npm run images` (no metadata). Andreas must approve it with the text (Q-15).
- `BigNumbers`, `PhotoExamples` and `ClosingBand` now take their texts as props; the front page passes `content.home.*`, so it looks the same. `ClosingBand` takes the button as `children`: the front page passes the filled `PageOrderButton`, «Om oss» an outlined link, so «Bestill tjeneste» stays the only filled button.
- Section backgrounds alternate (mosaic, fact list, closing band), so the two alt-coloured sections never touch.

## Review Triage Log

Blind Hunter, 2026-12-11 (12 findings, floor 6).

1. «4K – video i opptil 60 bilder per sekund» sits badly next to «Sakte film: 4K i 100» on the Video page — low, patched: the big number now says «Video i opptil 4K-oppløsning». The video fact row is copied from `videoSpecs`, so a test now checks that the two are equal.
2. The same facts (over four years, A1/A3, DJI Mini 4 Pro) are repeated up to four times — low, rejected: the story asks for them in the profile, the figures and the fact list; the repetition is the content, and it is a draft for Andreas.
3. Tests hard-code the draft wording — low, rejected: they check what the acceptance criteria require (name, over four years, A1/A3, DJI Mini 4 Pro, «Om Andreas»), so a rewording that drops them should fail.
4. Missing-field tests skip `description` and `draft` — low, patched (both added to the list). `closing.link`, empty lists and the exact error format: rejected, the schema does the checking and the pattern matches the other content tests.
5. `toBeCloseTo(4 / 5, 1)` is too loose for a 4:5 check — low, patched (2 digits). The no-picture variant in e2e: rejected, `content.json` has a picture, so only the component test can cover it.
6. The section number is hard-coded in the caller and only the mosaic has one on «Om oss» — low, rejected: same pattern as the front page; the fact list is a bare eyebrow as on the service pages.
7. The prop `id` could be called `headingId`; duplicate ids would break names — low, rejected: no duplicates exist, and a rename adds nothing.
8. The doc comment of `PhotoExamples` is front-page worded, and the fourth picture is hidden on a phone — low, rejected: the comment says it is also used on «Om oss», and the hidden fourth picture is the same design as the front page (UX-DR23).
9. First person against third person on other pages; «Om oss» against «Om Andreas» — false: the story asks for the presentation in the first person and for the heading «Om Andreas».
10. NFR-7 and NFR-8 are enforced only by a test over the draft text, not by the schema — low, rejected: the other pages do the same, and a schema pattern for words would reject legitimate edits.
11. No test that the picture of Andreas has no metadata — false: `scripts/lib/images.test.ts` («public/bilder») checks every file in `public/bilder/`, and the picture went through `npm run images`.
12. No component test of the new props or of `children` in `ClosingBand`; `key` from text — low, rejected: `e2e/home.spec.ts` covers the front page bands (it passed unchanged), and duplicate texts do not occur in content.
