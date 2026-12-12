# Epic 7 Context: Siden føles som å se boligen fra en drone

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

The public site should feel like looking at a home from a drone: a house film on the front page, a drone that flies the visitor between pages, spinning propellers in the logo and landing lights at the order button. All of it is an extra layer ("Should"): the site works fully without it, each story stands alone and can be cut, and everything is switched off by "reduce motion". Design matters in the course, so these were taken back in. Final deadline 15 Dec 23:59.

## Stories

- Story 7.1: Husfilm i hovedbildet
- Story 7.2: Droneovergang mellom sidene
- Story 7.3: Drone i logoen og menyen (only if time)
- Story 7.4: Myke scrolleffekter
- Story 7.5: Landingslys ved bestillingsknappen (only if time)

## Requirements & Constraints

- `prefers-reduced-motion: reduce` turns off the film, the page transition, slide-ins, hover lift and smooth scrolling.
- WCAG 2.1 AA: keyboard use, visible focus, a pause control for motion lasting more than 5 s.
- LCP at most 2.5 s and CLS at most 0.1 on the front page and gallery.
- Privacy: public pages set no cookies and use no browser storage; no third-party scripts.
- Public pages are prerendered and readable without JavaScript.
- Build order: 7.2, 7.4, 7.1. Cut order if time runs out: 7.5 and 7.3, then 7.1, then 7.4. 7.2 is kept.

## Technical Decisions

- `'use client'` only for menu, lightbox, filters, form state and motion.
- One component in the root layout handles the page transition; it applies only to navigation inside the site, never to first load or `/admin`.
- Colours and sizes come only from the CSS variables in `tokens.css`. No new dependencies are needed.
- One branch and PR per epic, at least one commit per story; the user merges.

## UX & Interaction Patterns

- Page transition: the screen fades to the background colour, a 120 px line-drawn drone with spinning propellers flies in, the page changes, and the drone flies out. The veil is decorative and never gets focus.
- No scroll-jacking; all content is visible without effects.
- Scrolling: the top picture of the front page moves a little slower than the page (`transform` only); sections further down slide 18 px up and fade in the first time they are seen, only with JavaScript; focus inside a hidden section shows it at once; older browsers get a fallback or no effect.
- Motion is calm; nothing blinks.

## Cross-Story Dependencies

- Epic 7 builds on the page frame and front page (epics 1 and 6).
- Landing lights (7.5) must not lengthen the wait of the page transition (7.2).
- The drone drawing is shared by the logo (7.3) and the transition (7.2).
