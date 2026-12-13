# Klargjøring for innlevering

## 2026-12-13 kl. 20:56 — Mikolaj

### Oppgave
Gjøre repoet klart til innlevering.

### Plan
- Fersk klone fra GitHub, og følge README fra start til slutt.
- Sjekke repoet mot sensorveiledningen for del 1.
- Rette det som manglet, på grenen `docs/innlevering`.

### Resultat
- Fra fersk klone på `main` (`baeee78`): `npm install`, `npm run setup`, lint, formatering, `tsc`, 506 Vitest, `next build` og 282 Playwright går uten feil. `npm run dev` svarer 200 på de åtte sidene som ble spurt.
- Gitleaks på alle grener ga fem funn. Alle er testverdier eller en filoversikt.
- Ingen `.env`, database eller byggefiler i historikken. Ingen døde lenker i dokumentene. Ingen åpne PR-er eller issues.
- `npm audit` viser fire moderate funn i `esbuild` via `drizzle-kit`, som bare brukes under utvikling. Ikke endret.
- README har fått eksempler på styring av KI og feil i KI-generert kode, og lista over de fire utsatte storyene (`2fbd7b9`). Godkjenningene i `venter-pa-andreas.md` er oppdatert i samme commit.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «Gjør repo klar til innlevering av prosjektet¨»

Claude valgte selv hva som skulle rettes og hvilke eksempler README viser. ML har ikke vurdert det ennå.

### Åpne punkter
- ML leser eksemplene i README og sjekker at de stemmer og kan forklares for sensor.

## 2026-12-13 kl. 21:27 — Mikolaj

### Oppgave
Føre inn at sosiale medier tas etter innleveringen.

### Plan
- Oppdatere PRD (FR-30) og raden i README.

### Resultat
- FR-30 er merket som utsatt, og README sier at lenkene legges til etter innleveringen.
- Kunden har gått gjennom siden og godkjent den. Godkjenningen sto allerede i README og `venter-pa-andreas.md`.

### Prompter og styring
Ordrett, der kundens navn er byttet ut med «[kunden]»:
- «sosiale medier tar vi etterpå kan oppdateres i prd, [kunden] gikk gjhennom siden godkjente og elsket den»

ML bestemte at sosiale medier tas etter innleveringen.

### Åpne punkter
- Story 2.5 (lenker til sosiale medier) etter innleveringen.
