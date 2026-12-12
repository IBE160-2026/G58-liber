---
title: 'Story 7.2: Droneovergang mellom sidene'
type: 'feature'
created: '2026-12-12'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '2b3e3d729824cadfa419b4893191db3ebb9bcc2c'
context:
  - '{project-root}/.docs/implementation-artifacts/epic-7-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Moving between public pages is an instant cut, so the site does not feel like flying over a property (FR-33).

**Approach:** One Client Component in the root layout catches clicks on internal links, covers the screen with the background colour and a flying drone, changes page with the router after 200 ms, and flies the drone out. Show it in the browser to the user before committing.

## Boundaries & Constraints

**Always:**
- Drone is 120 px with spinning propellers. Page changes 200 ms after the click (changed from 400 ms by the user, 2026-12-12). The drone flies out when the pictures at the top are ready, at the latest 0.6 s after the change. The veil is gone at the latest 4 s after the click.
- The veil has `aria-hidden`; `main` is `inert` while it covers. The first key press or focus move removes it at once (a pending page change then happens immediately).
- With `prefers-reduced-motion`, or without JavaScript, links behave as before.
- Back and forward show only the end of the animation, with no wait.

**Never:** cookies, `localStorage` or `sessionStorage`; new dependencies; a transition on first load or under `/admin`; landing lights (7.5) or logo/menu drone (7.3).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Internal link | Plain left click to another public path, also with `?service=` | Veil, push after 200 ms, veil leaves | N/A |
| Modified click | Ctrl, Cmd, Shift, Alt or middle button | Browser default, no veil | N/A |
| Special link | `target="_blank"`, `download`, other origin, `mailto:`, `tel:`, file path | Browser default, no veil | N/A |
| Same page | `#anchor`, or same path with another query | As before, no veil | N/A |
| Admin | From or to `/admin…` | No veil | N/A |
| Slow page | New page not there | Veil removed 4 s after the click | Navigation continues |

</frozen-after-approval>

## Code Map

- `src/app/layout.tsx` -- root layout (Server Component); render the component here, it covers `(public)`, `(order)`, 404 and admin.
- `src/components/public-frame.tsx` -- `MAIN_ID = 'innhold'`; `main` is remounted when going to or from `/bestill`, so `inert` must be set again after the path changes.
- `src/components/drone-symbol.tsx` -- the drone drawing used by the logo; reuse, add optional blades. The logo must look unchanged.
- `node_modules/next/dist/client/app-dir/link.js` (line 326) -- `<Link>` does nothing when `defaultPrevented`, but its own `onClick` still runs (the mobile menu closes). A `window` capture listener runs before React's.
- `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/style.css` (from line 369) and `script.js` (from line 144) -- approved keyframes and timing. Do not copy its `sessionStorage`.
- `src/app/tokens.css` -- `--color-background`, `--color-text`.
- `e2e/frame.spec.ts`, `e2e/home.spec.ts` -- existing tests click internal links and will now pass through the transition.

## Tasks & Acceptance

**Execution:**
- [x] `src/components/drone-link.ts` + `drone-link.test.ts` -- pure function deciding whether a click gets the transition; test every matrix row except the slow page.
- [x] `src/components/drone-symbol.tsx` -- optional propeller blades.
- [x] `src/components/drone-transition.tsx` + `.module.css` -- phases idle, leave, wait, arrive; click, popstate, keydown and focusin listeners; 200 ms, 0.6 s and 4 s timers; `inert` on `main`.
- [x] `src/app/layout.tsx` -- render it; add `data-scroll-behavior="smooth"` to `<html>` (Next 16 then skips smooth scrolling on page change).
- [x] `e2e/transition.spec.ts` -- veil appears and is gone within 4 s; Ctrl-click and anchor give none; `reducedMotion: 'reduce'` changes page without it; back shows it briefly; a key press removes it; no storage is written.

**Acceptance Criteria:**
- Given a first load of any page, when it opens, then there is no veil.
- Given a click on an internal link, when the veil covers, then the new page is not seen before the veil fades.
- Given the open mobile menu, when a link in it is clicked, then the menu closes and the transition runs.

## Implementation Notes

- Implemented directly; the user allowed a subagent for the code review only.
- New: `drone-link.ts` (rules), `drone-transition.tsx` + `.module.css`, `e2e/transition.spec.ts`. `DroneSymbol` got an optional `bladeClassName`; the logo renders as before.
- Next's focus handling after `router.push` does not fire `focusin`: the e2e test sees the phases leave, wait, arrive.
- Checks: lint, format:check, typecheck, test (490) and build green. After the review fixes and the 0.2 s change: test:e2e 217 of 217 with a fresh `data/e2e` folder, `transition.spec.ts` 33 of 33 with `--repeat-each=3`. With an old, large test database some admin tests time out (see `deferred-work.md`).

## Spec Change Log

- 2026-12-12: after trying it in the browser, the user asked for 0.2 s instead of 0.4 s from click to page change. Fly-in shortened to 0.2 s and fade-in to 0.15 s; fly-out unchanged. PRD FR-33/Q-22, AD-16, EXPERIENCE and the epics are updated to 0.2 s.

## Review Triage Log

One reviewer (edge case hunter), as agreed with the user; the other two layers were skipped.

| Finding | Verdict | Evidence | Route |
|---|---|---|---|
| Back during a flight to the same path or `/admin` did not cancel the pending push | low | `onPopState` returned before clearing `flight.current.href` | patched, with an e2e test |
| Veil could outlast 4 s when the page arrived just before the limit | low | The limit timer was cleared at `arrive`, which lasts 400 ms more | patched: the limit is 4 s minus the fade |
| Back to a page that must be fetched fades before the page is there | low | Possible, but looks like a page change without the veil; a fix would add a wait, against «no wait» | rejected |
| A second back during `arrive` does not restart the animation | low | Cosmetic, needs two presses within 0.4 s; a fix adds state | rejected |
| A link differing only by a trailing slash would hold the veil | false | All internal addresses come from `paths.ts`, none with a trailing slash | rejected |

## Design Notes

The veil is opaque after 150 ms, before the push at 200 ms, so the new page cannot flash. A click decides once; a second click cannot happen because the veil takes pointer events while leaving and waiting, and lets them through while arriving. Read the Next docs in `node_modules/next/dist/docs/` before writing code (`AGENTS.md`). Check that Next's focus handling after a push does not remove the veil early.

## Verification

**Commands:**
- `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` -- expected: green
- `npm run build` then `npm run test:e2e` -- expected: green, also with `--repeat-each=3` on `transition.spec.ts`

**Manual checks:**
- Click through the menu on desktop and narrow window; back and forward; system "reduce motion" on.
