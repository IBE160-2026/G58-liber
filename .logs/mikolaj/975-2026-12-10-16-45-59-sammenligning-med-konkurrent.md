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
- Ingen filer i prosjektet er endret. Konkurrentens HTML og CSS ble lastet ned bare til scratchpad, ikke til repoet.

### Prompter og styring
Fjernet: kundens navn ([kunden]), navn på personer hos konkurrenten og lokale stier.

- «status» → Claude ga status og anbefalte å gjøre ferdig forutsetningen før Epic 1.
- «jeg luer på en ting, jeg er redd for at siden skal ligne mye på oslodronefoto.no, og tenker derfor å kjøre 3/4 designvarianter basert på den men som gir noe siden ikke her, tror du det er lurt å kjøre ny design variant beholde vår vi har nå men teste ut de andre, hva innebærer du?» → Claude anbefalte ikke å lage 3–4 varianter nå, på grunn av fristen og faren for at varianter «basert på» konkurrenten blir mer like, ikke mindre. Forslaget var å sammenligne først. ML godtok.
- «ja, sammenlign med forslag B» → Claude fant at adressen sendte videre til et domene som ikke finnes.
- «https://oslodroneogfoto.no Den jeg prater om» → ML rettet adressen, og sammenligningen ble gjort.

### Åpne punkter
- Avgjøre om overskriftene skal endres: droppe kursiv seriff på andre linje (eller bytte skrift), og skrive h1 og noen h2 om bort fra «X. Y.»-stilen. Endringen gjelder `style.css` og forsiden i design-1, og `DESIGN.md`.
- Vurdere om toppen av forsiden skal skille seg mer ut. Den kan for eksempel løfte fram fast pris eller levering på 1–3 dager i stedet for den vanlige tillitslinjen. Pris på forsiden er i dag utelukket av PRD-en.
