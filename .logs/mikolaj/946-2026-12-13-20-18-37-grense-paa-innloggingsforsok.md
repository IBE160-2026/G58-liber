# Grense på innloggingsforsøk

## 2026-12-13 kl. 20:18 — Mikolaj

### Oppgave
ML ba om å få lukket punkt 4 i listen over hva som burde vært gjort annerledes: ingen grense på innloggingsforsøk.

### Plan
- [Spesifikasjon](../../.docs/implementation-artifacts/spec-grense-paa-innloggingsforsok.md).
- Skrive en test som viser at grensen mangler, før koden.

### Resultat
- Commit `291a734` på `feat/grense-innloggingsforsok` (bygger på `feat/slette-gamle-opplysninger`).
- Testen viste først at riktig passord ble godtatt etter fem feil.
- Grensen ligger i en Better Auth-hook. Ny melding på innloggingssiden, `LOGIN_MAX_ATTEMPTS`, README, arkitektur og `deferred-work.md` er oppdatert.
- Verifisert: lint, formatering, `tsc`, 506 Vitest, `next build` og 282 Playwright. Prøvd i den bygde appen: sjette forsøk med riktig passord ble avvist, og HTTP-ruten svarte 429.
- Ikke kodegjennomgått av en underagent. Ikke pushet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ferdig, vi kan ta nr 4 også»

ML valgte punktet. Claude valgte grensen (5 på 15 minutter), én felles teller og egen melding ved sperre. ML har ikke vurdert det ennå.

### Åpne punkter
- Flytte telleren til databasen og vurdere grense per IP når vert er valgt.

## 2026-12-13 kl. 20:24 — Mikolaj

### Oppgave
Pushe grensen på innloggingsforsøk og lage pull request.

### Plan
- Flette `main` inn i grenen, kjøre sjekkene, pushe og lage PR.

### Resultat
- PR #44 var flettet, og `main` gikk inn uten konflikter.
- Etter flettingen: lint, formatering, `tsc`, 506 Vitest, `next build` og 282 Playwright går uten feil.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ja, push og lag PR»

ML godtok forslaget. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye.
