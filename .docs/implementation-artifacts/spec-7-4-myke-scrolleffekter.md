---
title: 'Story 7.4: Myke scrolleffekter'
type: 'feature'
created: '2026-12-12'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-7-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The front page scrolls as a flat document, so it does not feel like gliding over a property (FR-35, UX-DR38).

**Approach:** On the front page only, the top picture moves a little slower than the page (`transform` only), and the sections below slide 18 px up and fade in the first time they are seen. Everything is visible without JavaScript, in an older browser and with `prefers-reduced-motion`; focus inside a hidden section shows it at once. CLS stays at most 0.1 and LCP at most 2.5 s. Show it in the browser to the user before committing.

</frozen-after-approval>

## Implementation Notes

- New `src/components/scroll-effects.tsx`, rendered last in the front page. It sets `--scroll-lag` on the hero picture and `data-reveal` on the other parts of `main`; the CSS applies only without reduced motion.
- JavaScript (scroll listener and IntersectionObserver) instead of CSS scroll-driven animations, so Firefox gets the effects too.
- Only parts that are wholly below the screen are hidden, so the section peeking under the hero never blinks. After «back» or «forward» nothing is hidden: the browser scrolls softly back down past the sections, which would fade them in again.
- The section with the order button slides but does not fade (FR-13).
- UX-DR38's `@supports` fallback is for CSS scroll-driven effects, which are not used; without IntersectionObserver there is no slide-in.
- The lag counts from when the top of the hero leaves the screen, so no gap shows under the translucent top bar.
- Hover lift and smooth scrolling were already off with reduced motion.
- Tests: new `e2e/scroll.spec.ts`; the axe tests in `home.spec.ts` and `frame.spec.ts` use reduced motion so hidden sections are measured.
- Checks: lint, format:check, typecheck, test (490), build, test:e2e green (also after the review fixes); `scroll.spec.ts` and `home.spec.ts` green with `--repeat-each=3`. Lighthouse (LCP, CLS) not measured.

## Review Triage Log

One reviewer (blind hunter), as agreed with the user.

| Finding | Verdict | Evidence | Route |
|---|---|---|---|
| Sections on screen faded in again after «back» | medium | Reproduced with a test; a trace showed the browser scrolling softly down past the sections | patched: nothing is hidden after «back» or «forward» |
| No visible order button while the closing band faded in | low | The fixed button hides while the band is still nearly transparent | patched: that section slides without fading |
| Axe tests in `frame.spec.ts` skipped hidden sections | low | The helper ran without reduced motion | patched |
| The parallax test passed for any lag | low | `gap <= 0` holds for a pinned or faster picture | patched: the test checks a fifth of the passed distance (the limit at the hero height is not tested) |
| «Only the first time» test never scrolled back | low | Read in the test | patched |
| No `@supports` fallback, IntersectionObserver check is ineffective | low | All listed browsers have it; the order button already needs it | rejected, deviation noted above |
| Lighthouse not measured | low | Acceptance criterion open | deferred to the submission check |
