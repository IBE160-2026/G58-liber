---
title: 'Story 7.3 and 7.5: drones in logo and menu, landing lights at the order button'
type: 'feature'
created: '2026-12-13'
status: 'done'
route: 'dispatch'
baseline_commit: '726e3450c86f8fe01a8ade7a91de3beafadecbe5'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-7-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The logo and menu are still, and a press on «Bestill tjeneste» gives no sign that it was registered (FR-34, FR-37).

**Approach:** The logo's propellers spin while the pointer or a finger is on it, a 14 px drone stands before the current menu item, and small lights in `accent` come on around a pressed order button. The user asked for both stories in one go and sees them in the browser before any commit.

## Boundaries & Constraints

**Always:** Extra layer only: links work without JavaScript. The added drawings and lights are `aria-hidden`. `aria-current` stays; the underline under the current menu item goes (user, 2026-12-13, to try: drone only). Colours only from `tokens.css`. The still logo looks as today. Top bar stays 68 px, no horizontal scroll at 320 px.

**Decided by the user (2026-12-13):** the lights lie above the veil of the drone transition, so they are seen for about 0.4 s while the drone flies, with no extra wait.

**Never:** New dependencies, storage or cookies. No blinking. No longer wait before the page changes. No layout shift from the lights. Do not change the timing of the drone transition.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Hover logo | Pointer over the logo | Propellers spin until it leaves | N/A |
| Short press | Logo pressed under 0.5 s, or Enter | Goes to the front page as today | N/A |
| Long press | Held over 0.5 s | Spins; no navigation, no touch context menu | A cancelled touch stops the spin |
| Current page | Menu or mobile panel, `aria-current` set | Drone before that item only | N/A |
| Order press | Plain click or tap on a filled «Bestill tjeneste» | Lights on before the page changes | Ctrl, middle and right click: no lights |
| Come back | Back, or restore from the back/forward cache | Lights off | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | No spin; lights come on without transition; drone stays | N/A |

</frozen-after-approval>

## Code Map

- `src/components/drone-symbol.tsx` -- shared drawing; `bladeClassName` adds the blades. Reuse, do not redraw.
- `src/components/logo.tsx`, `logo.module.css` -- symbol (34 px) and words, no interaction today.
- `src/components/site-header.tsx`, `site-header.module.css` -- logo link `.brand`; `.menuLink[aria-current]` underline; `.panelLink`.
- `src/components/nav-links.tsx` -- menu items for both bar and panel; sets `aria-current`.
- `src/components/drone-transition.tsx` -- click listener in capture on `window`, runs before any element handler; veil z-index 200.
- `src/components/order-button.tsx`, `page-order-button.tsx`, `mobile-menu.tsx` -- the three filled order buttons; the panel one closes the panel on click. The footer link is not a button.
- `src/components/public-frame.tsx` -- frame of all public pages; `/bestill` has no order button.
- `e2e/filled-buttons.ts` -- counts `.button-primary`; the lights must not add one.

## Tasks & Acceptance

**Execution:**
- [x] `src/components/logo-link.tsx` (new), `site-header.tsx`, `logo.module.css` -- client link around the logo: blades shown and spinning on hover and hold, long press does not navigate
- [x] `src/components/drone-transition.tsx` -- skip an anchor marked as held
- [x] `src/components/nav-links.tsx`, `site-header.module.css` -- 14 px drone on the current item, without moving the items
- [x] `src/components/landing-lights.tsx` and css (new), `src/app/layout.tsx` -- one fixed layer placed from the pressed button's box; off on path change, `popstate` and `pageshow`
- [x] the three order button files -- mark the buttons with `data-order-button`
- [x] `e2e/logo-menu.spec.ts`, `e2e/landing-lights.spec.ts` -- cover the matrix

**Acceptance Criteria:**
- Given a screen reader, when the menu is read, then the current item is announced by `aria-current` only and names are unchanged.
- Given the front page with the new code, when the existing tests run, then they all pass.

## Implementation Notes

- Implemented directly: the user allowed a subagent for the review only.
- The lights are mounted in the root layout, because `/bestill` has its own frame and the pressed frame is unmounted on the way there.
- They go off at the page change, or 400 ms after the press while the veil is up, and after 4 s if the page never changes.
- Menu links have 18 px padding and no gap, so the drone fits without moving any item (same text-to-text distance as before).
- Checks: lint, format:check, typecheck, test (495), build, test:e2e (281) green; new specs 18 green after the last additions.

## Spec Change Log

- 2026-12-13: the user saw both marks and did not like drone and underline together. The frozen block was changed on the user's word: drone only, as a first try. The user kept it; `DESIGN.md`, `EXPERIENCE.md` and `epics.md` are updated.

## Review Triage Log

One reviewer (blind hunter), as agreed with the user.

| Finding | Verdict | Evidence | Route |
|---|---|---|---|
| Mouse held, off the logo and back, then released: navigates | medium | Reproduced by the reviewer; `pointerleave` cleared `data-held` | patched: leaving no longer clears it |
| Touch long press relied on the click coming before a re-render | medium | Read in `logo-link.tsx`: a timer and `pointerleave` both cleared `data-held` | patched: cleared by the click, next press, key or cancel |
| `pageshow` after the first load switched the lights off | medium | `pageshow` fires after `load` | patched: only when `persisted` |
| Tests would pass without the path-change effect | low | 5 s default timeout, 4 s safety timer | patched: 1.5 s timeout |
| Lights do not follow scroll or resize | low | Only visible with reduced motion on a slow load; Next scrolls to top on a page change, so a scroll listener would cut them short | rejected |
| Lights very short without the veil | low | Longer would put them over the next page's text | rejected |
| Slow press does nothing with reduced motion | low | True, and what the frozen matrix says for a long press | rejected, told to the user |
| Lights invisible in forced-colours mode | low | Decoration only | rejected |
| Menu key blocked after a touch on a touch laptop | low | `pointer` ref stayed `touch` | patched: a key press resets it |
| Current item in the mobile panel is indented | low | Seen in the screenshot | rejected: the user approved it as it is |

After the patches: lint, typecheck, test (495), build, test:e2e (286) green.

## Design Notes

A held press is signalled with `data-held` on the anchor: the transition returns early for it, and the link's own `onClick` calls `preventDefault()`, so Next does not navigate either.

## Verification

**Commands:**
- `npm run lint && npm run format:check && npm run typecheck && npm test` -- expected: green
- `npm run test:e2e` -- expected: green (builds the app; check first that nothing serves this folder)

**Manual checks:**
- With `npm run dev`: hover and hold the logo, change pages, press «Bestill tjeneste», go back.
