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
