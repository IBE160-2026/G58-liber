# Sletting av gamle bestillinger og meldinger

## 2026-12-13 kl. 20:06 — Mikolaj

### Oppgave
ML spurte hva som teknisk burde vært gjort annerledes, og ville så få bygget slettingen som personvernerklæringen lover.

### Plan
- [Spesifikasjon](../../.docs/implementation-artifacts/spec-sletting-etter-12-maneder.md).
- Egen gren og arbeidsmappe fra `main`, siden andre økter jobbet samtidig.
- Skrive testen først og se den feile, så koden.

### Resultat
- Commit `c185910` på `feat/slette-gamle-opplysninger`: `npm run delete-old` og `delete-old:confirm`, tre nye tester, README, lista til Andreas og `issues.md`.
- Testen feilet før koden fantes. Etterpå: lint, formatering, `tsc`, 500 Vitest, `next build` og 282 Playwright går uten feil.
- Prøvd mot en midlertidig database: forhåndsvisningen slettet ingenting, `:confirm` slettet bare den gamle raden.
- Første kjøring av Playwright hadde 7 feil fordi `npm run setup` ikke var kjørt i den nye arbeidsmappen.
- Ikke kodegjennomgått av en underagent. Ikke pushet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «hva burde jeg teknisk sett ha gjort annerledes tror du?»
- «2. vi har litt tid kan vi fortsatt gjøre det?»

ML valgte punkt 2 (sletting) blant forslagene. Dette endrer valget fra Story 6.4 om bare å føre det som kjent mangel. Claude valgte kommando framfor automatisk jobb, og grensen på 11 måneder. ML har ikke vurdert det ennå.

### Åpne punkter
- Sette opp automatisk kjøring av slettingen når vert er valgt.

## 2026-12-13 kl. 20:13 — Mikolaj

### Oppgave
Pushe slettingen etter at PR #43 var flettet.

### Plan
- Flette `main` inn i grenen, løse konflikten i `issues.md`, kjøre sjekkene, pushe og lage PR.

### Resultat
- Konflikten er løst med begge sidene beholdt. Punktene som nå er løst, er lukket.
- Etter flettingen: lint, formatering, `tsc`, 500 Vitest, `next build` og 282 Playwright går uten feil.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ja» (til å pushe og lage pull request etter at #43 var flettet)
- «ferdig, vi kan ta nr 4 også» (flettet #43, og ba om grense på innloggingsforsøk)

ML godtok forslaget om push og pull request.

### Åpne punkter
Ingen nye.
