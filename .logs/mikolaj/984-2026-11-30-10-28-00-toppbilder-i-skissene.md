# Toppbilder i skissene

## 2026-11-30 kl. 10:28 — Mikolaj

### Oppgave
Jeg spurte om designet burde være ferdig før arkitekturen, fikk se skissene og ville prøve å fjerne de to store toppbildene.

### Plan
- Kontrollere status for UX mot statusoversikten og BMADs katalog.
- Åpne prototypen og sideskissene i nettleseren.
- Fjerne toppbildet i skissene for Om oss og Kontakt. Forrige UX-økt: [ferdigstill-ux](986-2026-11-29-18-21-00-ferdigstill-ux.md).

### Resultat
- **Svar om rekkefølgen:** `DESIGN.md` og `EXPERIENCE.md` er merket `final`, så arkitekturen kan fortsette. BMADs katalog anbefaler UX sterkt når brukergrensesnittet er en stor del av prosjektet, men UX er ikke obligatorisk.
- Sendte fem HTML-filer til åpning: prototypen `farger-og-logo-v2.html` og skissene for Tjenester, Galleri, Om oss og Kontakt.
- **Endret:** toppbildet er fjernet fra `key-om-oss.html` (mobil og skrivebord) og `key-kontakt.html` (malen som begge rammene bygges fra). «Stort bilde» er tatt ut av beskrivelsen øverst i begge skissene. Bildefilene er ikke slettet.
- **Kontrollert** med tekstsøk: ingen `<figure>`, `class="hero"` eller henvisning til de to bildefilene står igjen i de to skissene. Skissene ble sendt til åpning på nytt. Jeg (Claude) har ikke sett på resultatet visuelt.
- Et søk etter «hero», «toppbilde» og «stort bilde» i `DESIGN.md` og `EXPERIENCE.md` ga ingen treff som gjelder toppbilde på Om oss eller Kontakt. Dokumentene er ikke endret.
- Jeg vurderte siden som ryddigere uten toppbildene, så endringen beholdes. Punktet i `issues.md` er lukket.
- **Endret etterpå:** ingressen «Dimmen Dronefoto er nytt. Se bildene, og les om Andreas.» er fjernet fra `key-om-oss.html` (mobil og skrivebord). Setningen står fortsatt i `EXPERIENCE.md` som forslag til «Om oss eller Forside». NFR-8 krever en ærlig tone, men ikke denne setningen. PRD og UX er ikke endret.
- **Kontaktopplysninger i Kontakt-skissen:** e-post og telefon vises nå lokalt. De leses fra `kontakt.local.js`, som er lagt i `.gitignore`. `key-kontakt.html` har fortsatt plassholderne, og notatet i skissen er oppdatert. Uten den lokale fila vises plassholderne.
- **Kontrollert:** `git check-ignore` bekrefter at den lokale fila ignoreres. I headless Edge fikk begge rammene riktige `mailto:`- og `tel:`-lenker. Jeg (Claude) har ikke sett på siden visuelt.
- **Funn:** et søk viste at de samme opplysningene allerede står i [addendum til briefen](../../.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/addendum.md), som finnes i den lokale kopien av `origin/main`. Fila er ikke endret.
- Skisseendringene og `.gitignore` er ikke committet.

### Prompter og styring
Prompter ordrett fra samtalen.

| Prompten min | Styring og resultat |
|---|---|
| «burde vi ha design delen ferdig f;r bmad architecure_» | Svaret var at designet er ferdig nok. |
| «kan du åpne meg design forslaget» | Skissene ble åpnet i nettleseren. |
| «[to skjermbilder, lokale filstier fjernet] Kan vi prøve å fjerne disse to store bilder» | Skjermbildene viste Om oss og Kontakt. Bildene ble fjernet på prøve. Se neste rad. |
| «Tror det er litt mer ryddig, i tillegg kan du fjerne teksten "Dimmen Dronefoto er nytt. Se bildene, og les om Andreas» | **Godtok** sidene uten toppbilder og ba om å fjerne ingressen på Om oss. |
| «Under kontakt: epost - [e-postadresse fjernet] Telefon - [telefonnummer fjernet]» | Opplysningene vises i skissen. Claude valgte på eget initiativ å holde dem i en lokal fil utenfor Git. Jeg har ikke tatt stilling til det valget ennå. |

### Åpne punkter
- Kundens e-post og telefon ligger i briefens addendum i det offentlige repoet: avklare med kunden, og fjerne dem fra fila hvis det ikke er samtykke (historikken beholder dem).
- Avgjøre om setningen om at firmaet er nytt skal brukes på Forside eller tas ut av `EXPERIENCE.md`.
