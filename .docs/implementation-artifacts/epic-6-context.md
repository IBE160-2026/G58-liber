# Epic 6 Context: Kunden forstår på noen sekunder hva Dimmen gjør, og prosjektet er klart til innlevering

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

Customers meet a finished front page, and the examiner can start and test the whole site by following the README. Final deadline 15 Dec 23:59.

## Stories

- Story 6.1: Hovedbilde og tillitslinje (done)
- Story 6.2: Tjenesterader og bildeeksempler på forsiden (done)
- Story 6.3: Store tall, mosaikk, steg og avslutningsbånd (done)
- Story 6.4: Innleveringssjekk (never cut)

## Requirements & Constraints

- LCP at most 2.5 s and CLS at most 0.1 on mobile for the front page and gallery.
- Works from 360 px in current Chrome, Safari, Firefox, Edge and Opera; mobile first.
- WCAG 2.1 AA.
- Unique page titles and search descriptions.
- One filled main button visible per page, none on `/bestill`.
- A clean machine with Node 24.15 starts the app from the README alone, without Docker, accounts or secrets. No secrets, `.env`, database or original pictures in the repository or its history.
- The repository is public: no personal data or customer details.

## Technical Decisions

- `npm install`, `cp .env.example .env`, `npm run setup`, `npm run dev` is the whole setup. The README says the ESLint peer warnings are expected and that the examiner sends a booking before the admin page shows anything.
- Playwright runs against `next build` + `next start`; Lighthouse is run by hand against the same.
- E-mail runs in file mode (`mail-out/`).
- One branch and PR per epic; the user merges.
