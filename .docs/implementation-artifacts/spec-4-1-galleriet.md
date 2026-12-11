---
title: 'Story 4.1: Galleriet med bildetekst og kreditering'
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

**Problem:** The menu and the front page link to `/galleri`, which gives the 404 page. A realtor judging Dimmen has no place to see the pictures and what kind of job each is from.

**Approach:** Build `/galleri` as in Story 4.1 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): a prerendered grid from `content.json` where each picture links to its image file and has a description, a link to the service page and the credit; plus a consent list per file and tests. The lightbox is Story 4.2. Show the page to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- All eight pictures in `public/bilder/` go in. The gallery uses three services only (Boligfoto, Tomt/næringsbygg, Annet dronefoto), matching the filter buttons planned in 4.3, so `bilde-16` (the video service's picture) is listed under Boligfoto.
- The consent list follows the PRD decision on Q-4 (10 Dec): six pictures are «anonymt» with a reason. The review found two people in `bilde-02` and what looks like a house number in `bilde-16`, so those two were blurred (user agreed, 11 Dec): the original in `bilder-original/` was edited and `npm run images` rebuilt `public/bilder/`. Only those two files changed. The first draft of the list had overlooked the decision.
- The page header has only the title (no eyebrow or lead): the user wants little text, and `PageHeader` allows it.

## Review Triage Log

Blind Hunter, 2026-12-11. 362 unit tests and 163 browser tests pass after the patches.

1. People in `bilde-02` — medium, confirmed by enlarging (one on a terrace, one in a garden; no face recognisable). Fixed: blurred, with the user's agreement.
2. House number in `bilde-16` — medium, confirmed by enlarging (small characters on the gable wall). Fixed the same way.
3. Consent list ignored the PRD decision of 10 Dec — medium, patched.
4. Consent test accepted «anonymt» without a reason — low, patched.
5. FR-16 test checked only captions, with a dead pattern — low, patched (all gallery strings).
6. No test that a single picture is not stretched — low, patched.
7. Pictures 2 and 3 are lazy on wide screens — low, rejected: lazy pictures in view still load at once, and loading three eagerly would fetch pictures below the first screen on a phone.
8. No eyebrow or lead in the page header — false: `PageHeader` allows leaving them out, and the user wants little text. Noted above.
9. Schema allows `video` in the gallery — low, rejected: the story asks for any valid service slug, and the filter (4.3) is cut.
10. `bilde-16` listed as Boligfoto although it is the Video service's picture — low, rejected: it is a still picture of a house.
11. Duplicate pictures do not stop the build — low, rejected: the unit test catches it in CI.
12. Alt text for one file is typed in several places — low, rejected: the copies are equal today.
