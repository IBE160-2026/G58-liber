# Deferred work

- source_spec: `.docs/implementation-artifacts/spec-1-1-fundament.md`
  summary: A row left in `sending` by a crash mid-send is never claimable again, so retries return `busy` forever; Story 1.5 must add a claim timestamp and let stale `sending` rows (older than 10 minutes, AD-4) be claimed.
  evidence: `notifyOwner` claims only `pending`/`failed`; there is no column recording when a row entered `sending`, and `createdAt` cannot stand in without breaking the one-e-mail guarantee for retried old rows.
- source_spec: `.docs/implementation-artifacts/spec-1-1-fundament.md`
  summary: Two processes opening the same `DATA_DIR` (e.g. `npm run setup` while `npm run dev` runs) may corrupt the PGlite database; only the README warns.
  evidence: Unverified (maybe-false, would be medium). Settle by checking whether PGlite 0.6.1 locks its data folder, or by trying it on a throwaway folder.
- source_spec: `.docs/implementation-artifacts/spec-1-1-fundament.md`
  summary: The `SpamFields` field names (`website`, `startedAt`) are not yet tied to the server spam check by any test; Stories 1.3/1.4 should test a filled honeypot gives `SPAM` and a normal submit passes.
  evidence: No form renders `SpamFields` yet, so no consumer exists in Story 1.1.
- source_spec: `.docs/implementation-artifacts/spec-1-1-fundament.md`
  summary: AD-2 did not list `messages.ts` among what pages may import.
  evidence: Resolved 2026-12-10: ML approved, AD-2 and AR-4 updated.
- source_spec: `.docs/implementation-artifacts/spec-1-2-ramme-logo-forside.md`
  summary: Test that a sub-page (e.g. `/tjenester/boligfoto`) gives its menu item `aria-current="true"` once the first sub-page exists.
  evidence: The branch in `src/components/nav-links.tsx` is unreachable in Story 1.2.
- source_spec: `.docs/implementation-artifacts/spec-1-2-ramme-logo-forside.md`
  summary: Story 1.3 must put `/bestill` where the frame gets `showOrderButton={false}` (e.g. its own route group), since `(public)/layout.tsx` always shows the button.
  evidence: A layout cannot read the pathname; nothing passes `false` yet.
- source_spec: `.docs/implementation-artifacts/spec-1-4-sende-bestillingen.md`
  summary: Check with NVDA that the booking confirmation is not announced twice (status region text plus focus on the confirmation box); adjust in Story 1.5 if it is.
  evidence: Unverified (maybe-false). Story 1.5 already requires the screen reader check.
- source_spec: `.docs/implementation-artifacts/spec-2-1-personvern.md`
  summary: Decide and document how bookings and messages are deleted within the 12 months the privacy page promises (database rows and e-mails), or change the text.
  evidence: No code deletes anything, and the tables have no "completed" date. Needed before real data is collected (PRD Q-10).
- source_spec: `.docs/implementation-artifacts/spec-2-1-personvern.md`
  summary: Before launch, decide whether the privacy page needs legal basis, the right to complain to Datatilsynet, data processors and a last-updated date.
  evidence: GDPR art. 13 normally expects these; the story's acceptance criteria do not ask for them.
- source_spec: `.docs/implementation-artifacts/spec-2-1-personvern.md`
  summary: Keep the booking input when the customer opens the privacy link, for example by opening it in a new tab.
  evidence: Confirmed 2026-12-11: after filling in name, following the link and going back, the field is empty. The link in `booking-form.tsx` is from Story 1.3; fix after Story 1.5 is merged. Resolved 2026-12-11: the link next to the form opens in a new tab.
- source_spec: `.docs/implementation-artifacts/spec-2-1-personvern.md`
  summary: Add one automated check that the routes meant to be static are prerendered.
  evidence: `next build` succeeds also if a page becomes dynamic.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 2.2, code review 2026-12-11)
  summary: The booking form can lose a correction: if the answer to a sent booking never reaches the browser and the customer changes the date before trying again, the page says «Bestilling sendt» but Andreas only has the first version. The contact form is fixed (`followUpId` in `services/contact.ts`); decide how `services/booking.ts` should handle it.
  evidence: Same upsert as the contact service had: `setWhere` skips a `sent` row, and `already-sent` is returned as success (from Story 1.4). Read from the code, not reproduced for bookings. Resolved 2026-12-11: reproduced with a test in `booking.test.ts`, then fixed the same way as the contact form (`services/follow-up-id.ts`).
- source_spec: `.docs/planning-artifacts/epics.md` (Story 2.2, code review 2026-12-11)
  summary: Without JavaScript, reloading the answer page or double-clicking sends the same contact message twice.
  evidence: Prerendered pages give the footer no `submissionId`, so each first post gets a new one on the server. The AC on the same `submissionId` holds for retries.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 2.2, code review 2026-12-11)
  summary: Without JavaScript, sending a message from `/bestill?service=video` reloads `/bestill` with Boligfoto selected.
  evidence: The form's `permalink` uses `usePathname()`, which has no query string.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 2.2, code review 2026-12-11)
  summary: `sentNote`, `startOver` and `startOverHref` are optional in `ActionForm`, so TypeScript no longer catches a locking form that lacks them.
  evidence: Only the booking form locks today, and it passes all three.
- source_spec: `.docs/planning-artifacts/epics.md` (Epic 2, 2026-12-11)
  summary: `npm run test:e2e` right after an earlier run can stop with «Databasen er i bruk av en annen prosess».
  evidence: Seen twice on Windows. The killed test server leaves `data/e2e.lock`, and the process id in it no longer existed when checked; running again worked. Cause not confirmed (possibly a reused process id).
- source_spec: `.docs/planning-artifacts/epics.md` (Story 3.1, code review 2026-12-11)
  summary: `npm run images` turns a file name with æ, ø or å in decomposed Unicode (as macOS can store it) into e.g. `ga-rd.jpg` instead of `gard.jpg`.
  evidence: `publicName` in `scripts/lib/images.ts` replaces only the precomposed letters. Fix: `.normalize('NFC')` first. Read from the code, not reproduced.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 3.1, code review 2026-12-11)
  summary: A transparent PNG or WebP original gets a black background after `npm run images`.
  evidence: The output is JPEG and the image is not flattened first. Only matters for graphics, not photos.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 6.2, code review 2026-12-11)
  summary: «Åpne galleriet» on the front page (and «Galleri» in the menu) shows the 404 page until Story 4.1 builds `/galleri`. Story 4.1 should also include the three pictures in `home.examples` in the gallery, and the e2e test should then check the page, not only the address.
  evidence: No route exists. The link is required by Story 6.2, and Epic 4 is planned after it.
- source_spec: `.docs/planning-artifacts/epics.md` (Story 6.1, code review 2026-12-11)
  summary: On very small or low screens (320 px wide, or a phone on its side) the picture at the top is taller than 88 % of the screen.
  evidence: The text needs the room; `min-height` lets the box grow so nothing is cut off. FR-1 on 390 × 844 holds.
- source_spec: `.docs/implementation-artifacts/spec-5-1-logge-inn-og-ut.md`
  summary: Sign-in has no limit on attempts. It goes through a Server Function that calls `auth.api.signInEmail`, which skips Better Auth's built-in rate limit (that only runs on `/api/auth/*`), so a password can be guessed without a delay. Resolved 2026-12-13: a Better Auth hook limits attempts (`src/server/auth/login-limit.ts`).
  evidence: Read from Better Auth's design, not tested. A throttle per IP or per e-mail (or sending the form through `/api/auth` instead) would close it. Low risk while there is one admin with a strong password.
- source_spec: `.docs/implementation-artifacts/spec-5-1-logge-inn-og-ut.md`
  summary: A signed-in user without the `admin` role gets a session cookie before `signInAdmin` answers `false`.
  evidence: `signInEmail` sets the cookie before the role is checked. `requireAdmin()` still rejects that session, and no such user can exist while sign-up is off and `create-admin` only makes admins.
- source_spec: `.docs/implementation-artifacts/spec-5-1-logge-inn-og-ut.md`
  summary: After signing in or out with the keyboard, focus is left on the page itself, so the first Tab may go to the browser's own controls.
  evidence: Found in the Playwright keyboard test: after the redirect the removed button leaves the focus starting point where it was, so the first Tab skips «Logg ut» and lands on the first row of the list (checked in Story 5.2). A fix would move focus to the `h1` or `main` of the new page, with «Logg ut» reachable next.
- source_spec: `.docs/implementation-artifacts/spec-5-2-se-bestillinger-og-meldinger.md`
  summary: `/admin` loads every booking and message, with no paging or limit.
  evidence: Fine for the expected few dozen rows. With hundreds the page gets long and the per-request query grows. A limit of the newest 100 per list, plus a note, would be the simple fix.

## Deferred from: Story 5.7 (2026-12-11)

- Every row on `/admin` renders its forms and buttons even when the row is closed, so the page gets heavier with many rows (axe took longer than 30 seconds in a full e2e run). Paging, or forms that are made only when a row is opened, can wait until the lists are long.

- source_spec: `spec-7-2-droneovergang-mellom-sidene.md`
  summary: Admin e2e tests (`admin-login`, `admin-list`, `admin-case`) sometimes fail locally when `data/e2e` has many rows.
  evidence: Reproduced on 2026-12-12 with the drone transition disconnected (2 failures in 9 runs of the two tests), so it is not caused by Story 7.2. With a fresh `data/e2e` folder all 217 tests passed, as in CI. The likely cause is that `/admin` renders every row (no paging).

- source_spec: `.docs/implementation-artifacts/spec-7-4-myke-scrolleffekter.md`
  summary: Measure Lighthouse on mobile for the front page (LCP at most 2.5 s, CLS at most 0.1) after the scroll effects.
  evidence: Acceptance criterion of Story 7.4 not yet measured; the change adds a transform to the LCP picture and client JavaScript. Fits the submission check (Story 6.4).

- source_spec: `.docs/implementation-artifacts/spec-7-4-myke-scrolleffekter.md`
  summary: After «back», the browser scrolls softly from the top to the old position instead of jumping there, on every page.
  evidence: Seen in a trace of the built site; comes from `scroll-behavior: smooth` in globals.css (older than Story 7.4). Decide whether this is wanted.

- source_spec: `.docs/implementation-artifacts/spec-7-1-husfilm-i-hovedbildet.md`
  summary: Slow zoom and pan on the picture of the Video service.
  evidence: Asked for on 11 Dec; separate from the house film, to be built as its own small change after 7.1 if there is time.

- source_spec: `.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md`
  summary: A row stuck in `sending` for more than 10 minutes is marked «Ikke sendt» on `/admin` but has no button to send again.
  evidence: `resendFor` in `src/app/admin/page.tsx` covers only `failed` and `pending`. `npm run unsent` shows the row.
- source_spec: `.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md`
  summary: One Vitest test failed once (1 of 495) and could make CI red at random (unverified, medium).
  evidence: Seen in one local run on 12 Dec, name not captured; 8 later runs passed. Settle by catching the name in a failing run.
- source_spec: `.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md`
  summary: The front page has LCP 3.0 s on mobile in Lighthouse; NFR-1 asks for at most 2.5 s.
  evidence: Measured 12 Dec after AVIF. In a local copy a smaller hero picture or not loading the lower pictures early gave only 0.1 to 0.3 s each; the rest is mostly framework JavaScript sharing the simulated slow network.
