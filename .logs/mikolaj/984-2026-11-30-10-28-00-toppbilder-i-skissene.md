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
- Skisseendringene er ikke committet, siden dette er en prøve.

### Prompter og styring
Prompter ordrett fra samtalen.

| Prompten min | Styring og resultat |
|---|---|
| «burde vi ha design delen ferdig f;r bmad architecure_» | Svaret var at designet er ferdig nok. |
| «kan du åpne meg design forslaget» | Skissene ble åpnet i nettleseren. |
| «[to skjermbilder, lokale filstier fjernet] Kan vi prøve å fjerne disse to store bilder» | Skjermbildene viste Om oss og Kontakt. Bildene ble fjernet på prøve. Jeg har ikke godtatt eller avvist resultatet ennå. |

### Åpne punkter
- Se på Om oss og Kontakt uten toppbilde, og velge om endringen skal beholdes eller angres.
