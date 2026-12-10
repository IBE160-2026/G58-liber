# Sammenligning med konkurrent

## 2026-12-10 kl. 16:45 — Mikolaj

### Oppgave
ML var redd for at nettsiden ligner for mye på en konkurrent i Oslo, og vurderte å lage 3–4 nye designvarianter. Claude skulle først sammenligne designforslag 1 (den finpussede utgaven av forslag B) med konkurrentens side.

### Plan
- Gi status for prosjektet (ML spurte først om status).
- Råde om nye varianter eller ikke. Claude anbefalte å sammenligne først og endre bare det som faktisk ligner.
- Lese konkurrentens forside, portefølje, Om oss og Kontakt, og stilarket deres (farger, skrift, hjørner).
- Sammenligne med `forside.html` og `style.css` i `.working/design-1/`.

### Resultat
- Første adresse (oslodronefoto.no) sendte videre til et domene som ikke finnes. ML ga riktig adresse: oslodroneogfoto.no.
- **Likt:**
  - Toppen av overskriftene er nesten lik: to linjer der andre linje står i kursiv seriff. De bruker til og med samme skrift som oss (Iowan Old Style), og Inter i brødteksten.
  - Overskriftene har samme stemme: korte «X. Y.»-par. Deres er for eksempel «Hele historien. / Fra bakken og opp.», og vår er «Boligen. / Og alt rundt.».
  - Toppen av forsiden er bygd likt: stort stillbilde, en liten linje over overskriften med prikker mellom ordene, to knapper og en tillitslinje under.
  - Begge har en tre-stegs prosess.
- **Ulikt:**
  - Deres side er lys (krem og marineblått, `#10263d`). Vår er mørk mosegrønn.
  - Deres priser er veiledende «fra»-priser (fra 5 000 kr inkl. mva.) på forsiden. Vi har fast pris (2 000 kr, ingen mva. i tillegg) som bare står under Tjenester.
  - Deres side går gjennom et kontaktskjema. Vår har bestilling med fem felt.
  - Vi lover levering på 1–3 dager og har FAQ, husfilm og droneovergang. De har ikke noe av dette.
  - De har Google-omtaler, kundelogoer fra meglere, 3D-visning, plantegning og AI-visualisering. Vi har ikke noe av dette.
- Konkurrentens HTML og CSS ble lastet ned bare til scratchpad, ikke til repoet.
- Test av ny overskriftsstil i `.working/design-1/` (originalen `forside.html` og `style.css` er ikke endret):
  - `forside-ny.html`: kopi av forsiden. Hovedoverskriften er nå «Dronebilder av boligen din, levert på 1–3 dager.», og h2-ene er «Fire tjenester fra luften», «Huset, hagen og nabolaget», «Slik bestiller du» og «Klar til å bestille?». Linja over hovedoverskriften er bare «Oslo og omegn».
  - `overskrift-ny.css`: én sans-skrift, ingen kursiv seriff. Ett ledd i hver overskrift får aksentfargen. Fargene er de samme, så kontrasten er uendret.
  - `sammenlign-overskrift.html`: før og etter side om side, med en bryter for mobilbredde.
  - Sjekket med skjermbilder i Edge (headless) i 1366 px. Mobilbredden ble ikke målt riktig, fordi Edge i headless-modus beskjærer under omtrent 500 px.
  - Stil C, `forside-c.html` med `overskrift-c.css`, har samme tekst som B. Kontrasten kommer fra tykkelse (tynn 300 og kraftig 650 i samme farge), ikke fra farge eller seriff. Småoverskriftene står i monospace med nummer (01, 02 …) og en strek, som en flylogg. Linja øverst viser koordinatene til Oslo sentrum.
  - «Om oss» er byttet til «Om» i B og C (meny, mobilmeny og bunn). Originalen har fortsatt «Om oss».
  - Stil D, `forside-d.html` med `overskrift-d.css`: én tykkelse (500), én farge, ingen fremhevet ord, roligere størrelse. Koordinatene fra C er beholdt, og nummeret foran småoverskriftene står dempet, uten boks og strek.
  - Teksten øverst i B, C og D er rettet mot meglere (PRD §2: megler er hovedkunden, privat selger nummer to). Hovedoverskriften er nå «Dronefoto og video til boligsalg, levert på 1–3 dager.», og ingressen begynner med «For eiendomsmeglere og boligselgere.» og slutter med «sender dem på e-post».
  - Sammenligningssiden har nå to rammer der du velger A, B, C eller D i hver.
  - Ikke committet.

### Prompter og styring
Fjernet: kundens navn ([kunden]), navn på personer hos konkurrenten og lokale stier.

- «status» → Claude ga status og anbefalte å gjøre ferdig forutsetningen før Epic 1.
- «jeg luer på en ting, jeg er redd for at siden skal ligne mye på oslodronefoto.no, og tenker derfor å kjøre 3/4 designvarianter basert på den men som gir noe siden ikke her, tror du det er lurt å kjøre ny design variant beholde vår vi har nå men teste ut de andre, hva innebærer du?» → Claude anbefalte ikke å lage 3–4 varianter nå, på grunn av fristen og faren for at varianter «basert på» konkurrenten blir mer like, ikke mindre. Forslaget var å sammenligne først. ML godtok.
- «ja, sammenlign med forslag B» → Claude fant at adressen sendte videre til et domene som ikke finnes.
- «https://oslodroneogfoto.no Den jeg prater om» → ML rettet adressen, og sammenligningen ble gjort.
- «ja kjør» (svar på om Claude skulle prøve ny overskriftsstil) → Claude laget testversjonen ved siden av originalen. ML har ikke valgt mellom før og etter ennå.
- «kan du kjøre enda en still? noe annet som er penbt,m og kanskje bytte om oss til om siden det er drevet kun av andreas» → Claude laget stil C og byttet til «Om» i testversjonene. ML har ikke valgt.
- «jeg liker det med grader på overskriften men teksten er kanskje ikke riktig nok, andreas tar bilder og selger til meglere ikke nødvendigvis private personer som det må endres men tekststilen liker jegikke helt det skal være noe enkelt men elegant samtidig» → ML godtok koordinatene og avviste skriftstilen i C. Claude laget stil D og skrev teksten øverst om for meglere.

### Åpne punkter
- Velge A, B, C eller D i `sammenlign-overskrift.html`. Velges etter, skal stilen inn i `style.css`, gjelde alle sidene i design-1 (ikke bare forsiden), og `DESIGN.md` (typografi) og `EXPERIENCE.md` (overskriftstekstene) må oppdateres. Testfilene slettes da.
- Den nye teksten øverst («Dronefoto og video til boligsalg, levert på 1–3 dager.» og «For eiendomsmeglere og boligselgere.») må [kunden] godkjenne, sammen med de andre tekstene.
- Vurdere om toppen av forsiden skal skille seg mer ut. Den kan for eksempel løfte fram fast pris eller levering på 1–3 dager i stedet for den vanlige tillitslinjen. Pris på forsiden er i dag utelukket av PRD-en.
- Velges «Om» i stedet for «Om oss»: bytte i alle skissene, `om-oss.html` (filnavn og lenker), `EXPERIENCE.md`, PRD og `epics.md` (omtrent 40 steder i planene). Teksten «vi» (for eksempel «Slik behandler vi opplysningene») bør da også gjennomgås.

## 2026-12-10 kl. 17:20 — Mikolaj

### Oppgave
ML valgte stil D og ba om at den legges inn i designet. Begrunnelsen skulle få fram at vi tok inspirasjon og noen elementer fra konkurrenten og flettet dem inn i vår egen side, og at designforslaget var nøkkelen i valget.

### Plan
- Legge stil D inn i `style.css` og i overskriftene på alle sidene i design-1, og slette testfilene.
- Oppdatere `DESIGN.md` (typografi, komponenter, regler og en ny begrunnelse) og `EXPERIENCE.md` (meny, lånte grep, «gjort annerledes»).
- Bytte menyteksten til «Om» med små endringer i PRD-en og `epics.md`, uten å endre adressen `/om-oss`, fordi den står i arkitekturen (AD-regelen for adresser) og i sprint-statusen (`4-5-om-oss`).

### Resultat
- `style.css`: ingen serif og ingen kursiv. h1 og h2 har tykkelse 500 og én farge. Eyebrow står i monospace, med nummer i seksjonene og koordinatene over h1 på forsiden. Sidetoppen er gjort mindre, så den ikke blir større enn forsiden.
- Overskriftene er på én linje: forsiden som i D; «Tjenester og priser», «Greit å vite før du bestiller», «Galleri», «Om Andreas», «Erfaring og utstyr», «Bestill tjeneste» og «Klar til å bestille?». Der andre linje var «Fem felt, så er du ferdig.», er teksten flyttet ned i avsnittet under. Menyteksten «Om» er brukt på alle sidene, og `<title>` på Om-siden er «Om».
- Testfilene (B, C, D og sammenligningssiden) er slettet.
- `DESIGN.md`: tokens for display og heading er endret, `display-accent` er fjernet, og eyebrow og fact er endret. Ny del under Brand & Style: «Overskriftsstil: hvorfor den ble endret (2026-12-10)», med bakgrunn, inspirasjon som er tatt og flettet inn (både fra UX-arbeidet og nå), hva som bevisst er gjort annerledes, og hvorfor designforslaget var nøkkelen.
- `EXPERIENCE.md`: menyen er «Om»; tre nye punkter under «Lånt fra oslodroneogfoto.no, tilpasset»; «gjort annerledes» og tabellen er rettet for den nye skriftstilen.
- PRD §4.6 og MVP-lista: én setning om «Om» og «Om Andreas». `epics.md`: menyen i Epic 1 og Story 4.5 bruker «Om».
- Sjekket med skjermbilder i Edge (1366 px) av forsiden, Tjenester og Om-siden.
- Innholdsendringene er committet som fff9a9e på `design/forslag-b`. Ikke pushet: grenen har 24 lokale commits, blant dem 2f1cc05 med skjermbilder av konkurrentene, og det er ikke avgjort om de skal være offentlige (opphavsrett).

### Prompter og styring
- «ja lets go, argumenter på at vi tok inspirasjon og noen elementert og har flettet in til vår nettside og designforslaget har også vært nøkkelen i dette valget» → Claude la inn D og skrev begrunnelsen. Det som står som inspirasjon, er bare det som faktisk er dokumentert: grepene i `EXPERIENCE.md` fra UX-arbeidet og de tre nye fra i dag. Claude valgte å beholde adressen `/om-oss`; ML har ikke tatt stilling til det.
- «yes commit, hvis du syns det er lurt kan vi pushe også etterpå husk hva vi har jobbet med og compress» → Claude committet, men anbefalte å vente med push til skjermbildene av konkurrentene er avgjort.

### Åpne punkter
- ML må lese begrunnelsen i `DESIGN.md` og kunne forklare den med egne ord. Den bør også inn i begrunnelsesdokumentet for sensor.
- `design-endringer/README.md` viser fortsatt den gamle overskriften på Om-siden («Om Andreas. *Mannen bak dronen.*») som en endring fra forslag B. `DESIGN.md` gjelder foran den.
- Teste de nye overskriftene på en ekte telefon (360–390 px).

## 2026-12-10 kl. 17:40 — Mikolaj

### Oppgave
Fjerne skjermbildene av konkurrentene fra den lokale historikken, så grenen kan pushes uten dem, og committe.

### Plan
- Sjekke at commit 2f1cc05 bare legger til skjermbilder, og at ingen senere commits rører dem.
- Lage en lokal sikkerhetskopi av grenen og fjerne commiten med `git rebase --onto 2f1cc05^ 2f1cc05` (commiten var aldri pushet).

### Resultat
- 2f1cc05 («Research: skjermbilder av konkurrentene», 16 PNG-filer under `research/competitive-dimmen-dronefoto-konkurrenter-2026-11-21/screenshots/`) er fjernet fra `design/forslag-b`. `git diff` mot sikkerhetskopien viser bare de 16 filene. Ingen tekstfiler viste til dem.
- Alle commits etter 2f1cc05 har fått nye hasher. Designcommiten for stil D heter nå **fff9a9e** (var fff9a9e). Hashene som er nevnt tidligere i denne loggen, gjelder den gamle historikken.
- Den lokale sikkerhetskopien `backup/for-skjermbilder-fjernet` har fortsatt skjermbildene. Den må ikke pushes.
- Grenen har 24 lokale commits som ikke er pushet, og ingen av dem har skjermbildene.

### Prompter og styring
- «ja fjern de og commit deretter /compact men husk det vi har jobbet med» → Claude fjernet commiten, lagde en sikkerhetskopi og oppdaterte minnet. ML kjører `/compact` selv.

### Åpne punkter
- Fletting til `main` (helst med PR) og test av GitHub Actions gjenstår (forutsetningen før Epic 1).

Tillegg kl. 17:50: ML sa ja til push. `design/forslag-b` er pushet til GitHub (c5bbf9d..e562796, uten force) etter `git fetch` og kontroll av at grenen ikke har skjermbildene. Sikkerhetskopien `backup/for-skjermbilder-fjernet` er slettet lokalt. Den gamle commiten finnes bare i reflog, til den utløper.

Tillegg kl. 17:55: ML sa ja til PR. PR #8 fra `design/forslag-b` til `main` er laget (159 filer). GitHub melder at den kan flettes uten konflikter (CLEAN). Ingen sjekker kjører, fordi repoet ikke har noen GitHub Actions-arbeidsflyt ennå. PR-en er ikke flettet: Claude fletter aldri selv.

## 2026-12-10 kl. 18:15 — Mikolaj

### Oppgave
Gå videre i prosessen: gjøre ferdig forutsetningen før Epic 1 mens PR #8 venter på fletting.

### Plan
- Teste at GitHub Actions kan kjøre i repoet (epics.md, «Forutsetning før Epic 1»), med en midlertidig arbeidsflyt som kjører på PR #8, og fjerne den etterpå.

### Resultat
- `gh` har ikke `workflow`-tilgang, og ML har ikke tilgang til å lese innstillingene for Actions (403). Push av arbeidsflytfila gikk likevel gjennom med Git Credential Manager.
- `.github/workflows/actions-test.yml` (checkout, setup-node 22 og echo) ble pushet i 7af319a. Kjøringen 48590096935 på PR #8 var grønn: test pass på 5 s, Node v22.23.5.
- Fila er fjernet igjen i neste commit, så den ikke havner i `main`. Den ekte arbeidsflyten lages i Story 1.1 (AD-13).
- PR #8 er ikke flettet. ML fletter selv.

### Prompter og styring
- «kan vi gå til neste steg i prosessen nå?» → Claude testet Actions, som er det siste punktet i forutsetningen som ikke krever ML. Flettingen er MLs.

### Åpne punkter
- ML fletter PR #8. Deretter Story 1.1 fra `main`, med issue, gren `story/1.1-…` og PR (AD-13).
