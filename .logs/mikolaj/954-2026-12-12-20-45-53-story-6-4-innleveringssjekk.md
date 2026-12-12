# Story 6.4: innleveringssjekk

## 2026-12-12 kl. 20:45 — Mikolaj

### Oppgave
Starte Story 6.4: sjekke at sensor kan starte og vurdere siden ved å følge README før innlevering 15. desember.

### Plan
- `bmad-build`: undersøke hva som mangler, skrive spesifikasjon og få den godkjent før noe bygges.
- Spesifikasjon: [spec-6-4-innleveringssjekk.md](../../.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md).

### Resultat
- Spesifikasjonen er godkjent (`ready-for-dev`). Ingen kode er endret.
- Funn: README er utdatert om adminsiden, noen kontroller mangler, CI kjører ikke på `main`, og Firefox- og Safari-motoren er ikke prøvd.
- Grenen `epic/6-innlevering` er laget fra `main` etter at PR #34 ble flettet. Ikke pushet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ferdig» (etter fletting av PR #34)
- «gjør det som anbefalt»

Svar på spørsmål fra Claude:
- Lighthouse: «Jeg selv i Chrome».
- Sletteløftet i personvernteksten: «Skriv det som kjent mangel». Forslagene om å bygge en slettekommando eller myke opp teksten ble ikke valgt.
- Kodegjennomgang med underagent: «Ja, én gjennomgang».

ML godtok spesifikasjonen uten endringer og valgte å bygge i en ny økt.

### Åpne punkter
- Bygge Story 6.4 etter spesifikasjonen. Start en ny økt og skriv «fortsett med story 6.4».
- Etter byggingen må ML selv: måle Lighthouse, se på siden i Edge, Opera og på telefon, og følge README én gang.

## 2026-12-12 kl. 21:14 — Mikolaj

### Oppgave
Bygge Story 6.4 etter den godkjente spesifikasjonen: sjekke at sensor kan starte og vurdere siden ut fra README.

### Plan
- `bmad-build` fra [spesifikasjonen](../../.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md): bygge uten underagenter, så én kodegjennomgang.

### Resultat
- Ny samlet sidetest (`e2e/submission.spec.ts`), `npm run test:browsers` for Chromium, Firefox og WebKit, og CI også på `main`.
- README har fått gjennomgang for sensor, adminsiden, nettlesere, Lighthouse-oppskrift og kjente mangler. Ny liste: [venter-pa-andreas.md](../../.docs/venter-pa-andreas.md).
- Generalprøve i en fersk klone, bare etter README: oppsett, bestilling, e-postfiler, innlogging og `npm run unsent` virket.
- Gitleaks over hele historikken: fire treff, alle testverdier eller en sjekksum. Ingen `.env`, database eller originalbilder.
- Verifisert: lint, formatering, `tsc`, 495 Vitest-tester, 265 Playwright-tester og 15 i de tre nettlesermotorene.
- Kodegjennomgangen (én underagent) fant blant annet feil i README og lista til Andreas og to tjenestesider uten axe-sjekk. Det er rettet; vurderingen av hvert funn står i spesifikasjonen.
- Playwright sin Firefox krasjer når axe kjøres på bekreftelsen. Den ene sjekken hoppes over i Firefox.
- `npm run build` under en kjørende visning for kunden (annen økt) kunne ødelegge skjemaene der. Den andre økta fikk beskjed og startet serveren på nytt.
- Commits på `epic/6-innlevering`: `d072651` (tester og CI) og `cd34a36` (dokumenter). Ikke pushet.
- Spesifikasjonen står som `in-review` og storyen som `review` til de manuelle sjekkene er gjort.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «start med story 6.4»

ML ga ingen andre instrukser underveis. Resultatet er ikke sett eller godkjent av ML ennå.

### Åpne punkter
- ML: måle Lighthouse (forsiden og galleriet) og få tallene inn i README. Stopp `npm run dev` først, og si fra til økta med visningen, siden målingen krever nytt bygg.
- ML: se på siden i Edge, Opera og på telefon, og følge README én gang.
- Vise lista til Andreas.
- Sjekke at CI er grønn på `main` etter flettingen.
- En rad som henger i `sending`, har ingen knapp for å sende på nytt.
- Én Vitest-test feilet én gang av ni kjøringer; navnet ble ikke fanget.

## 2026-12-12 kl. 21:42 — Mikolaj

### Oppgave
Pushe Story 6.4 og lage pull request.

### Plan
- Sjekke at utgående commits ikke har lenken til visningen, passord eller hemmeligheter.
- Pushe `epic/6-innlevering`, lage PR og følge CI.

### Resultat
- PR #35 mot `main`: alle seks CI-sjekkene er grønne (første gang de nye testene går på Linux). Ikke flettet.
- Ingen `Closes`-linje, siden issuet for Epic 6 allerede er lukket.
- Svarte på hvordan Lighthouse måles, og om lenken til visningen kan vises til kunden.

### Prompter og styring
Prompter ordrett, der kundens navn er byttet ut med «[kunden]»:
- «ja» (til å pushe og lage pull request)
- «hvordan funker lighthouse i opera»
- «kan jeg for resten vise lenken til [kunden]»

ML godtok forslaget om push og pull request. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye. De manuelle sjekkene fra forrige seksjon står fortsatt.
