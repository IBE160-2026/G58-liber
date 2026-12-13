# README: avvik fra briefen og skjermbilder

## 2026-12-13 kl. 16:56 — Mikolaj

### Oppgave
Sjekke `main` mot sensorveiledningen for del 1, og rette det som manglet i dokumentasjonen.

### Plan
- Lese veiledningen og sammenligne med README, briefen og historikken.
- Gjøre endringene på en egen gren i en egen arbeidsmappe, siden arbeidet med Story 7.3 og 7.5 pågikk i hovedmappen.

### Resultat
- Commit `58176f8` på `docs/avvik-og-skjermbilder` (fra `main`):
  - README har en ny del «Skjermbilder» med fire bilder i `.docs/skjermbilder/`, tatt med testdata.
  - README har en ny del «Endringer fra product brief», med begrunnelser hentet fra PRD-en og tillegget.
  - `.docs/status-2026-11-29.md` er merket som historisk.
- Verifisert: appen bygger, de fire sidene lot seg vise, og `npm run format:check` går uten feil. Ingen kode er endret, og de andre testene er ikke kjørt i denne økten.
- Ikke pushet.

### Prompter og styring
Prompter ordrett (lokal filsti er fjernet):
- «[sti til sensorveiledningen fjernet]» (ML la ved veiledningen for del 1)
- «kan du gjøre endringer for meg?»

ML godtok forslaget om de tre endringene. Resultatet er ikke sett eller godkjent av ML ennå.

### Åpne punkter
- Lese gjennom «Endringer fra product brief» og sjekke begrunnelsene, og så flette grenen før fristen.

## 2026-12-13 kl. 17:03 — Mikolaj

### Oppgave
Pushe endringene og lage pull request.

### Plan
- Sjekke at utgående commits ikke har lokale stier eller hemmeligheter.
- Pushe `docs/avvik-og-skjermbilder` og lage PR mot `main`.

### Resultat
- PR #37 mot `main` er laget. Ikke flettet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ja» (til å pushe og lage pull request)

ML godtok forslaget. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye.
