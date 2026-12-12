---
title: 'Story 6.4: Innleveringssjekk'
type: 'chore'
created: '2026-12-12'
status: 'done'
baseline_commit: '53126cdfb8d5ce627d75f8ae36b10f0b203c58ee'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-6-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The examiner must start and judge the site alone, but the README is outdated (it says the admin page only counts bookings and that the login page does not exist), and several submission checks have never been run.

**Approach:** Bring the README up to date, add the missing automatic checks, rehearse the setup from a fresh clone, run the site in three browser engines, and list what Andreas has not approved.

## Boundaries & Constraints

**Always:**
- Every public page, one service page, the 404 page and `/admin/logg-inn`: no serious axe violation. Every public page has its own title and description, and at most one filled button on screen (none on `/bestill`).
- Chromium, Firefox and WebKit run the smoke test and the booking; `npm run setup` and `npm run test:e2e` stay Chromium only.
- Only what was actually run is reported as checked; results of manual checks come from the user.
- A failed check is fixed here if the fix is small, otherwise told to the user.
- Lighthouse is run by the user in Chrome DevTools from written steps (decided 12 Dec); the README gets the numbers the user reads.
- The 12-month deletion promise stays on the page; the README and the list for Andreas say that nothing deletes automatically and it must be done by hand (decided 12 Dec).

**Never:** new features, also no delete command; new dependencies; real contact details or secrets in the repository; rewriting git history.

</frozen-after-approval>

## Code Map

- `README.md` -- sections «Adminsiden» (curl login, «only counts») is wrong; `/admin/logg-inn` and the whole admin page exist.
- `.env.example`, `scripts/setup.ts` -- test admin and setup; already work, do not change.
- `e2e/*.spec.ts` -- axe runs per page are spread over the specs; titles and filled buttons are only checked in places. `filledButtonsOnScreen` in `e2e/home.spec.ts`.
- `e2e/smoke.spec.ts`, `e2e/booking-submit.spec.ts` -- the tests for the other engines.
- `playwright.config.ts` -- Chromium only; Firefox and WebKit are not installed on this machine.
- `.github/workflows/ci.yml` -- runs on pull requests only, so `main` has no CI run.
- `src/content/content.json` -- `draft: true` marks texts waiting for Andreas; `storageTime` holds the 12 months.
- `.docs/samtykke-galleri.md` -- consent per picture. PRD §8 B and Q-4, Q-15, Q-16 list what waits for Andreas.

## Tasks & Acceptance

**Execution:**
- [x] `e2e/submission.spec.ts` (new) -- one table of pages: axe, unique title and description, filled buttons at top and bottom -- AR-27 in one place
- [x] `playwright.browsers.config.ts` (new), `package.json` -- `test:browsers` runs smoke and booking in the three engines
- [x] `.github/workflows/ci.yml` -- also run on push to `main` -- «CI is green on main»
- [x] `README.md` -- examiner walkthrough (start, send a booking, log in, `mail-out/`, `npm run unsent`), admin page, browsers, Lighthouse table, known limitations; remove the curl section
- [x] `.docs/venter-pa-andreas.md` (new) -- texts on front page and «Om», FAQ answers, storage time, right of use, consent per gallery picture, movement on the site
- [x] Rehearsal -- fresh clone in a temporary folder, follow only the README, send a booking, see it in `mail-out/` and on the admin page
- [x] Repository check -- Gitleaks over the whole history; no `.env`, database or originals tracked

**Acceptance Criteria:**
- Given `npm run test:e2e`, when it runs, then the page table passes.
- Given `npm run test:browsers`, when it runs, then smoke and booking pass in Chromium, Firefox and WebKit.
- Given a fresh clone and Node 24.15, when only the README is followed, then a booking can be sent and found in `mail-out/` and on the admin page.
- Given Lighthouse on mobile against the built site, when front page and gallery are measured, then LCP is at most 2.5 s and CLS at most 0.1, and the numbers are in the README.
- Given the repository before submission, then no secret is found and the list for Andreas exists.

## Implementation Notes

- Agreed with the user (12 Dec): one review subagent after the build; implementation without subagents.
- Implemented 12 Dec. `filledButtonsOnScreen` moved to `e2e/filled-buttons.ts`, shared with `home.spec.ts`.
- «none on `/bestill`» is checked as: no «Bestill tjeneste» button there. The form's own submit button stays filled, as before (`booking-page.spec.ts`).
- Playwright's Firefox crashes when axe runs on the booking confirmation (the page itself works; axe on the empty form works). That axe check is skipped in Firefox only.
- `npm run build` fails while `npm run dev` holds the database (`/admin` opens it during page data collection). Documented in the README, code not changed.
- The story lists the right-of-use wording as waiting for Andreas; PRD Q-3 says it was approved on 1 Dec. The list shows it as approved.
- One Vitest test failed once in the first run (1 of 495, name not captured); the next 8 runs passed.
- Open until the user has done it: Lighthouse numbers (AC 4), Edge, Opera and phone, CI on `main` after the merge.

- Lighthouse run by the user 12 Dec: front page LCP 3.47 s with WebP, 3.02 s after adding AVIF in `next.config.ts`; gallery 2.41 s; CLS 0.00 on both. AC 4 is not met for the front page.

- Merged as PR #35 by the user; CI on `main` is green. Accepted with two gaps: front page LCP 3.0 s, and Opera and phone not checked by hand.

## Spec Change Log

## Review Triage Log

One combined review subagent (as agreed). 12 Dec.

| Finding | Verdict | Evidence | Route |
|---|---|---|---|
| Insurance listed as waiting | medium | PRD FR-5: decided by Andreas 1 Dec | patch |
| List points only to content.json | low | customer e-mails are in messages.ts | patch |
| Front page texts missing from list | medium | content.json has them; FR-2 requires approval of the company text | patch |
| Launch items missing (contact, host, legal basis, Datatilsynet) | medium | .env.example, PRD Q-4/Q-7/Q-10, deferred-work | patch |
| Two contact area wordings not flagged | false | ML decided on 11 Dec that both stay; the contact page text is on the list | reject |
| «Has not seen the movement» overstated | low | PRD Q-16 says not confirmed | patch |
| Manual deletion has no steps | low | no script or command exists | patch |
| axe claim not true for two service pages | medium | the spec filtered them out | patch |
| «One filled button» overstated | low | only top and bottom are sampled | patch |
| Linux install note incomplete | low | --with-deps covered two engines only | patch |
| Not all pictures are 1600 × 900 | low | andreas-drone.jpg is 1000 × 1250 | patch |
| Stale «sending» row has no resend button | medium | resendFor covers failed and pending; older than this story | patch (README) + defer |
| Admin section lacks context | low | two lists and log out not named | patch |
| deferred-work has outdated points | low | e.g. the 404 note on the gallery | patch |
| Login page test passes with no button | low | toBeLessThanOrEqual(1) | patch |
| Firefox skip not shown in the report | low | documented in code and README | reject |
| Old server on port 3100 reused | low | behaviour older than this story | reject |
| CI on main cancels earlier runs | low | same concurrency group per ref | patch |
| test:browsers not in CI | low | the story asks for one run; README dates it | reject |
| Lighthouse, Edge, Opera, phone not done | medium | manual checks for the user; story stays open | open |
| One Vitest failure | maybe-false | name not captured; 8 later runs passed | defer |
| sprint-status time goes backwards | low | earlier value was ahead of the clock | reject |

## Verification

**Commands:**
- `npm run lint && npm run format:check && npm run typecheck && npm test` -- expected: all pass
- `npm run build && npm run test:e2e && npm run test:browsers` -- expected: all pass
- `gitleaks git --redact` -- expected: no real secret

**Manual checks (the user):**
- Follow the README once in a fresh folder; look at the site in Edge and Opera; try it on a phone.
