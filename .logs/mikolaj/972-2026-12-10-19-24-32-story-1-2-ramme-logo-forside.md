# Story 1.2 – ramme, logo og forside

## 2026-12-10 kl. 19:24 — Mikolaj

### Oppgave
Fullføre Story 1.1 (walkthrough, push, PR, CI) og bygge Story 1.2 med `bmad-build`: felles ramme for de offentlige sidene, logo, enkel forside og 404-side.

### Plan
- Story 1.1: `bmad-walkthrough`, push, PR #10, vente på CI, ML fletter.
- Story 1.2: issue #11, grenen `story/1-2-ramme-logo-forside`, ny kontekst for Epic 1, plan i [spec-1-2-ramme-logo-forside.md](../../.docs/implementation-artifacts/spec-1-2-ramme-logo-forside.md), koding ved underagent, egen kontroll, gjennomgang med tre underagenter, retting.

### Resultat
- Story 1.1: PR #10 flettet (`32861f4`), og alle seks CI-sjekkene var grønne. Playwright-jobben brukte 7 minutter. Issue #9 lukket. Story 1.1 satt til `done` (`c3ea667`).
- Story 1.2: lokal commit `57997f2` (ikke pushet), status `review`. Bygget:
  - tokens fra `DESIGN.md` i `src/app/tokens.css`
  - felles ramme med toppfelt, meny og mobilmeny (lukket fra start og åpen uten JavaScript via `<noscript>`), hopp-lenker og bunnseksjon
  - «Bestill tjeneste» som alltid synes
  - logo i fire SVG-utgaver, forsiden og 404-siden
- Kontrollert selv: ESLint, Prettier, `tsc`, 134 Vitest-tester, `next build` og 19 Playwright-tester (også axe og 900 px) er grønne.
- Gjennomgangen ga 25 funn: 9 rettet, 15 avvist og 1 utsatt. Det viktigste var at mobilmenyen blinket opp ved hver sidevisning.

### Prompter og styring
- «kjør bmad-walktrough», «fortsett», «push og åpne PR», «er CI grønn?», «ferdig» (Story 1.1).
- «start story 1.2», «1, godkjenn og fortsett»: ML godkjente planen, med h1 «Dimmen Dronefoto». Overskriften med 1–3 dager venter til Epic 6.
- Ingen personopplysninger eller lokale stier er tatt med.

### Åpne punkter
- Story 1.3: `/bestill` må få rammen med `showOrderButton={false}`, for eksempel i en egen rutegruppe.
- Teste `aria-current="true"` på undersider når den første undersiden finnes.
- CI: la GitHub lagre Playwright-nettleseren mellom kjøringene, så jobben går raskere enn 7 minutter.
