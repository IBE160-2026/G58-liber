# Designforslag B: matt mørk forside

## 2026-11-30 kl. 10:51 — Mikolaj

### Oppgave
Jeg ville ha et nytt designforslag og beholde det gamle. Det skulle være inspirert av en referanseside, ha våre tjenester og bruke matt svart og grått, fordi den gamle fargen virket klisjépreget.

### Plan
- Se referansesiden visuelt med skjermbilder i headless Edge. Tidligere var den bare lest som tekst og kode.
- Tegne forsiden på nytt i en egen fil, innenfor PRD-kravene til forsiden. Forrige økt: [toppbilder-i-skissene](984-2026-11-30-10-28-00-toppbilder-i-skissene.md).

### Resultat
- **Ny fil:** `ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/forslag-b-forside.html`. De gamle skissene er beholdt. Fila er ikke committet.
- **Hentet fra referansen (oppbygning):** helskjermsbilde, overskrift i to linjer med kursiv andrelinje, nummerert tjenesterad, tre fakta med tynne skiller, store bildefliser og bildemosaikk. Tekster, bilder og logo er våre egne.
- **Nytt uttrykk:** matt svart og grafitt, uten dus blå og gull. Bestillingsknappen er lys. Overskriftene bruker Georgia, brødteksten systemskriften. Ingen eksterne ressurser lastes.
- **Tjenester:** Boligfoto, Video, Tomt og næringsbygg og Annet dronefoto. Video-flisen har en nøytral flate uten foto.
- **PRD på forsiden:** ingen priser, ingen Andreas-seksjon, ingen stjerner og ikke «uforpliktende».
- **Testet** i headless Edge med bredde 1440 og 390 px (gjennom siden) og 360 px (toppen): ingen brutte bilder eller vannrett rulling. Firmanavn, forklaring og bestillingsknapp vises uten rulling på 390 og 360 px. Kontrasten for de faste fargeparene oppfyller kravene. Kontrasten for tekst oppå bilder er ikke regnet ut.
- **Ikke testet:** mobilmenyen, tastaturbruk, andre nettlesere og ekte telefon. Bare forsiden er tegnet, og bestillingsskjemaet er ikke med.
- `DESIGN.md`, `EXPERIENCE.md` og PRD er ikke endret.
- **Etter tilbakemelding:** jeg likte retningen. Forslag B er gjort lysere gråsvart, og felles stil og skript er flyttet til `forslag-b.css` og `forslag-b.js`.
- **«Bestill foto» er byttet med «Ta kontakt»** og telefonnummeret. Nummeret leses fra `kontakt.local.js`, som er holdt utenfor Git. Uten fila går knappen til kontaktdelen. Tekstene om å bestille på forsiden er skrevet om til å ta kontakt. FAQ og tjenestenavn er uendret.
- **Ny fil:** `forslag-b-tjenester.html` med de fire tjenestene i samme stil og pris merket som utkast, siden mva ikke er avklart (Q-1). Ansvarsforsikring er utelatt (Q-13). Tjenestelenkene på forsiden går til riktig tjeneste. Claude tolket ønsket om «slikk på alle tjenestene» som lik stil og klikkbare tjenester; tolkningen er ikke bekreftet.
- Video-flisen viser den lokale prøvevideoen.
- **Testet** begge sidene i headless Edge på 1440 og 390 px: ingen brutte bilder eller vannrett rulling, og lenkede filer og tjenestemål finnes. Kontrasten for de nye faste fargeparene oppfyller kravene. Klikk, mobilmeny, telefonlenke på ekte telefon og Opera er ikke testet.

### Prompter og styring
Ordrett fra samtalen. Prompten var på polsk.

| Prompten min | Styring og resultat |
|---|---|
| «jeg ser ikke forsiden» | Claude laget en midlertidig visning med bare den gamle forsiden. |
| «napisze po polsu ale odpowiedz po norwesku tak bedzie latwiej, https://oslodroneogfoto.no mozemy zrobic nowy designforslag ale zatrzymac stary tez, chce sie inspirwac ta strona internetowa ale zatzymac nasze tjenester. Zmienmy kolor na ciemniejszy matowa czern/szaro troche ciemniejsze nasz obecny wydaje sie byc cliche» | **Bestemte** retningen: nytt forslag ved siden av det gamle, referansesiden som inspirasjon, våre tjenester og mørkere matte farger. Se neste rad. |
| «Ja!!!!, kan ha slikk på alle tjenestene og bytt bestil foto med ta kontakt og skriv adreas sitt telefonnr, lurer også på om du kan bytte farge til grått/lyse svart» | **Godtok** retningen i forslag B. **Endret:** knappen, fargen og tjenestene. |

### Åpne punkter
- Avklare om bestillingsskjemaet skal utgå, eller om bare knappen skal hete «Ta kontakt». Det påvirker PRD (FR-8 til FR-13), UX og arkitektur (database).
- Bekrefte forslag B som endelig retning.
- Velges forslag B: oppdatere `DESIGN.md`, `EXPERIENCE.md` og PRD (blant annet FR-25 om gull og beskrivelsen av lys topp til mørk bunn, FR-26), tilpasse logoen og tegne de andre sidene.
