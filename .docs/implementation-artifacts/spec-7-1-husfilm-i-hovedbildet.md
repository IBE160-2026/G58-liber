---
title: 'Story 7.1: Husfilm i hovedbildet'
type: 'feature'
created: '2026-12-12'
status: 'done'
baseline_commit: 'd0e6ea464b8c4b9fc8779c5cbac352e7b4578e4d'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-7-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The top of the front page is one still picture, so the customer does not see the house from several angles, as from a drone (FR-32, UX-DR35).

**Approach:** Four stills of the same house (`bilde-03`, `16`, `04`, `02`) cross-fade every 6 seconds with a slow zoom, with a pause button. Show it in the browser to the user before committing.

## Boundaries & Constraints

**Always:**
- Only the first picture is in the server HTML and loads with priority; the other three are added a short while after the page has loaded, so LCP and the drone transition (which waits for visible pictures) are not slowed.
- The pause button is round, 48 px, top right in the picture, first in the hero in the DOM, background opacity at least 0.8, border contrast at least 3:1, fixed label «Pause bildeserien» with `aria-pressed`. It never covers the text.
- Without JavaScript or with `prefers-reduced-motion`: only the first picture, no zoom, no button.
- The scroll lag (Story 7.4) still works and no gap or background shows during a cross-fade.
- Colours and sizes from `tokens.css`; texts and pictures from `content.json`.

**Never:** video files or video services; a text that calls the film video; new dependencies; browser storage; changes to the hero text, order button or toning; a video effect on the picture of the Video service (decided 12 Dec: its own change after 7.1).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Playing | page loaded | next picture every 6 s, round after round | N/A |
| Paused | press or Space/Enter on the button | stops on the picture shown, zoom too; `aria-pressed="true"`; a new press starts it | N/A |
| Tab hidden | `visibilitychange` | stops; goes on when visible, unless paused by the customer | N/A |
| Reduced motion switched on | while the page is open | first picture, no zoom, no button; switched off again, it starts | N/A |
| Slow or failed picture | next picture not loaded | stays on the current picture | skip the failed one |

</frozen-after-approval>

## Code Map

- `src/components/hero.tsx` -- server component, one `<Image fill>`; the picture part moves to the new client component, text and trust line stay.
- `src/components/hero.module.css` -- `.image` (z-index -2, `object-position: 45% 50%`, `transform` with `--scroll-lag`), toning in `.hero::after` (z -1). Zoom must not use `transform` on the element that has the lag.
- `src/components/scroll-effects.tsx` -- sets `--scroll-lag` on the first `img` in `[data-hero]`; must move all four together.
- `src/components/drone-transition.tsx` -- `picturesAtTopReady()` decodes every visible image; do not change.
- `src/content/content.json` `home.image`, `src/content/schema.ts` `homeSchema`/`imageSchema` -- where the three extra pictures and the label go; `home.image` stays the first picture.
- `src/content/home.test.ts` -- checks that pictures exist with the given size.
- `e2e/home.spec.ts` -- white-picture contrast test routes all `_next/image`, so it covers all four; locators like `hero img` must still match one picture where they assume one.
- `e2e/scroll.spec.ts` -- reads the transform of `[data-hero] img`.
- Sketch `forslag-b.css` lines 368-384 -- order and per-picture mobile crop: 46 %, 43 %, 43 %, 40 % (below 640 px).

## Tasks & Acceptance

**Execution:**
- [x] `src/content/content.json`, `src/content/schema.ts`, `src/content/home.test.ts` -- add `home.film` (label and three pictures) with validation and tests -- content stays in one place
- [x] `src/components/house-film.tsx` (new), `src/components/house-film.module.css` (new) -- client component with the pictures, timer, cross-fade, zoom and pause button -- the film
- [x] `src/components/hero.tsx`, `src/components/hero.module.css` -- use the component; lag on the wrapper of the pictures
- [x] `src/components/scroll-effects.tsx`, `e2e/scroll.spec.ts` -- set and test the lag on the wrapper
- [x] `e2e/film.spec.ts` (new) -- cover the matrix, keyboard, no JavaScript and reduced motion (use `page.clock` for the 6 s)

**Acceptance Criteria:**
- Given the front page with JavaScript, when it has loaded, then four pictures of the same house cross-fade every 6 s and no text says «video».
- Given the pause button, when pressed with the keyboard, then the film stops on the picture shown.
- Given `reducedMotion: 'reduce'` or no JavaScript, when the page is shown, then there is neither film nor pause button.
- Given any of the four pictures, when contrast is measured, then heading, lead and eyebrow are at least 4.5:1.
- Given 320 × 640 and 1440 × 900, when the page is shown, then the button covers no text and nothing scrolls sideways.

## Implementation Notes

- Implemented directly, without a subagent: the user agreed to a subagent for the review only.
- `src/components/house-film.tsx`: the extra pictures, the zoom and the button come 1.5 s after `load`. The lag is now on the wrapper `[data-film]`.
- A crossfade is an animation on the incoming slide while the one before stays opaque underneath. Pause stops the zoom; a fade already under way (1.2 s) finishes.
- Pictures 2-4 had the house behind the text, so each is enlarged and moved (`house-film.module.css`). Checked on screenshots at 1440 × 900 and 390 × 844.
- The label is in the server HTML as data for the client component, but no button is.
- Checks: lint, format:check, typecheck, test (495), build, test:e2e (237, after the review fixes) green. Film, scroll, home and transition specs also green with `--repeat-each=3` (before the reframing). Lighthouse not measured (Story 6.4).

## Spec Change Log

## Review Triage Log

One reviewer (blind hunter), as agreed with the user.

| Finding | Verdict | Evidence | Route |
|---|---|---|---|
| Zoom ends early after a pause or hidden tab | low | The timer starts 6 s again while the 8 s zoom goes on from where it stopped | patched: 14 s zoom to 1.175, same speed |
| Film runs when the hero is scrolled away | low | The sketch stopped it; no requirement does, and nobody sees it | rejected: needs an observer |
| Pause choice forgotten after leaving the page | low | `paused` is component state; WCAG 2.2.2 does not ask for more | rejected: adds state; told to the user |
| `sizes` ignores the enlargement | low | The source is 1600 px; screens of 1280 px and wider already get all of it | rejected |
| Framing tied to list position | low | `.slide:nth-child` while the pictures come from `content.json` | patched: warning in `schema.ts` |
| Alt texts of the three pictures never shown | low | `alt=""` for index above 0 | patched: said in `schema.ts` |
| Zoom does not restart with two pictures broken | low | Needs two of our own static files to fail | rejected |
| Server HTML test does not prove its name | false | «uten JavaScript» asserts one slide in the server HTML | rejected |
| Load order untested | medium | No test failed if the pictures came at once | patched: test with a paused clock |
| Fade and zoom hardly tested | low | Tests read only `data-state` | patched: zoom name and opacity underneath |
| No limit for Save-Data | low | Three more pictures for every visitor with motion | rejected: not asked for |

## Design Notes

Order: approach (03), other side (16), from above (04), far out (02). The label is fixed and only `aria-pressed` changes, so a screen reader hears one state (epics clarification 3). The icon switches between pause and play for sighted users.

## Verification

**Commands:**
- `npm run lint && npm run format:check && npm run typecheck && npm test` -- expected: all pass
- `npm run build && npm run test:e2e` -- expected: all pass

**Manual checks:**
- `npm run dev`: watch a full round on PC and narrow window; the house stays in view and the zoom is calm.
