# Tilbakemelding fra kunden

## 2026-12-13 kl. 19:49 — Mikolaj

### Oppgave
ML limte inn svaret fra kunden etter at kunden hadde sett siden. Rette det kunden ba om.

### Plan
- Godkjent av kunden: tekstene, bildene, bevegelsene, fargene, fonten og sletting innen 12 måneder.
- Endre: kontaktopplysningene, fjerne navnet etter «avtales på forhånd» og fjerne omtalen av mva.
- Ny gren `fix/tilbakemelding-kunden`. Vise ML endringene før koden committes.

### Resultat
- Kontaktopplysningene er satt i `.env` (ikke i git).
- `content.json`: mva. nevnes ikke lenger, og videotjenesten sier «Innholdet avtales på forhånd». Oppsummeringen i bestillingen har nå tre punkter i stedet for fire (`schema.ts` og testene er oppdatert).
- PRD (FR-4, Q-1, Q-10, Q-15), epics, DESIGN og EXPERIENCE er oppdatert.
- `format:check`, `lint` og `typecheck` uten feil; 495 tester grønne. E2e-testene er ikke kjørt lokalt, siden en bygging ville forstyrre visningen for kunden.
- Utviklingsserveren på port 3000 viser de nye opplysningene. Visningen på port 3200 har fortsatt den gamle utgaven.
- Committet (`682ca76` kode, `f3dddbc` dokumenter), pushet og lagt i PR til `main` etter MLs ok. PR-en tar også med loggene fra PR #42.

### Prompter og styring
Kundens navn, e-post og telefon er ikke tatt med.

| Prompt | Hva den styrte, og hva ML godtok, endret eller avviste |
|---|---|
| «Svar fra andreas» (med kundens svar limt inn) | Claude rettet det kunden ba om. ML fikk lenker til de endrede sidene. |
| «comit push» | Ba om commit og push. |

### Åpne punkter
- Kunden har godtatt sletting innen 12 måneder, men det finnes ingen sletteknapp eller kommando. Sletting må gjøres for hånd eller bygges.
- Visningen må bygges på nytt hvis kunden skal se rettelsene.
