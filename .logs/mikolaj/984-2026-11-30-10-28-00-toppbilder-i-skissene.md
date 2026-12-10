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
- **Nye filer fra ML:** to stående videoer (ca. 3 og 11 sekunder) og et A1/A3-bevis i PDF. Ingen av filene er kopiert inn i repoet.
- **Videoene** ble kontrollert med seks stillbilder og et søk i filene. Den korte (H.264) viser kyst, vei og strand. Den lange (HEVC) viser en strand med innlagt grafikk og teksten «Tilt», og deretter liggende landskap med en person. Ingen av stillbildene viser boligfoto. Søket fant ingen stedsfelt. Hele videoene er ikke sett, og lyden er ikke hørt.
- **Beviset** har personopplysninger, et identifikasjonsnummer og en QR-kode. **Endret:** kursraden i `key-om-oss.html` sier nå at beviset er fra Luftfartstilsynet og gyldig til 6. februar 2030. Beviset dokumenterer ikke operatørregistrering eller forsikring.
- **Ikke gjort:** video er ikke lagt i Galleri. PRD §6.2 holder video i galleriet utenfor første versjon.
- Prototypen og de fire sideskissene ble sendt til åpning på nytt.
- **Opplyst av ML:** kunden har filmet selv og har fått tillatelse fra megler. Ikke bekreftet: om tillatelsen gjelder videoene eller boligbildene, om den er skriftlig, om boligeieren har samtykket (FR-18), og om personen i den lange videoen har samtykket.
- **Video på prøve:** den korte videoen er lagt i en egen seksjon under bildene i `key-galleri.html`. Den starter ikke selv. Fila ligger i `video-lokal/`, som er lagt i `.gitignore`. Uten fila skal seksjonen skjules. PRD §6.2 er ikke endret.
- **Testet** i headless Edge: en testkopi som bare viste videoseksjonen, avdekket at seksjonen ble skjult selv om fila fantes. Kontrollen av `networkState` ble fjernet, og ny test viste videoen i begge rammene. Testkopien er slettet. Avspilling, skjuling uten fil og andre nettlesere er ikke testet.
- Forsiden ble åpnet i prototypen `farger-og-logo-v2.html`, som ikke er endret.

### Prompter og styring
Prompter ordrett fra samtalen.

| Prompten min | Styring og resultat |
|---|---|
| «burde vi ha design delen ferdig f;r bmad architecure_» | Svaret var at designet er ferdig nok. |
| «kan du åpne meg design forslaget» | Skissene ble åpnet i nettleseren. |
| «[to skjermbilder, lokale filstier fjernet] Kan vi prøve å fjerne disse to store bilder» | Skjermbildene viste Om oss og Kontakt. Bildene ble fjernet på prøve. Se neste rad. |
| «Tror det er litt mer ryddig, i tillegg kan du fjerne teksten "Dimmen Dronefoto er nytt. Se bildene, og les om Andreas» | **Godtok** sidene uten toppbilder og ba om å fjerne ingressen på Om oss. |
| «Under kontakt: epost - [e-postadresse fjernet] Telefon - [telefonnummer fjernet]» | Opplysningene vises i skissen. Claude valgte på eget initiativ å holde dem i en lokal fil utenfor Git. Jeg har ikke tatt stilling til det valget ennå. |
| «[tre lokale filstier fjernet] Har har du bilder og videoer vi kan legge i galleri samt sertifikatet hans som kan settes også et sted» | Opplysninger fra beviset ble lagt inn som tekst. Videoene venter på avklaring og på mitt valg. |
| «Kan du åpne på nytt» | Skissene ble åpnet igjen. |
| «han har filmet selv og fikk tilatelse fra megler» | Delvis svar på rettighetsspørsmålet. |
| «vi kanprøve med video enn så lenge, jeg vil også se forsiden» | **Valgte** å prøve video, selv om Claude anbefalte å vente. |

### Åpne punkter
- Avklare om personen i den lange videoen har samtykket, hva meglerens tillatelse gjelder, om den er skriftlig, og om boligeieren har samtykket.
- Avgjøre etter prøven om video skal beholdes. Beholdes den, må PRD §6.2 og UX oppdateres, og lagring og filstørrelse avklares.
- Kundens e-post og telefon ligger i briefens addendum i det offentlige repoet: avklare med kunden, og fjerne dem fra fila hvis det ikke er samtykke (historikken beholder dem).
- Avgjøre om setningen om at firmaet er nytt skal brukes på Forside eller tas ut av `EXPERIENCE.md`.
