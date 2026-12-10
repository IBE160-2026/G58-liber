# Gjennomgang av spinene — Dimmen Dronefoto

Dato: 2026-12-01. Gjennomgått: `DESIGN.md` (skrevet helt om til grafitt i dag) og `EXPERIENCE.md` (bare lappet), målt mot PRD, `design-endringer/README.md` og skissen `.working/design-1/`. Ingen av spinene er endret.

## Samlet vurdering

**Ikke klar som kontrakt for nedstrøms bruk.** `DESIGN.md` er ryddig, har komplett frontmatter og riktig seksjonsrekkefølge. Den kan trekkes ut rent. `EXPERIENCE.md` bærer derimot fortsatt rester av den lyse designen og av tiden før FR-31 til FR-37. Tre token-referanser peker ikke til noe (`{colors.gold}`, `{colors.row-hover}`, «blå flate»). Tre komponentnavn finnes ikke i `DESIGN.md` (`service-row`, `button-send`, `confirmation` med flere). Flere avgjørelser står i strid med PRD eller med `DESIGN.md`: ingen pris på forsiden, tjenesterader i stedet for egne tjenestesider (FR-31), «siden har ingen feilfarge», «én skrift», «ikke i en gylden flate», brytepunkter på 640 px mot 900 px, og lightbox forrige/neste «antatt utelatt» mot spesifisert. En arkitekt eller utvikler som trekker ut fra `EXPERIENCE.md` i dag, vil få motstridende krav. Rettingen er mekanisk og avgrenset, cirka én økt.

Antall funn: 5 kritiske, 10 høye, 10 middels, 7 lave.

## 1. Flytdekning — tilstrekkelig

Alle fire UJ i PRD (UJ-1 til UJ-4) har en Key Flow med navngitt person, nummererte steg, klimaks og feilvei.

### Funn
- **[høy]** Flow 2 steg 1 sier «Siden viser ingen pris her (FR-2)», men `DESIGN.md` har prisliste (`price-row`) på forsiden, og Do's sier «Priser rett på forsiden». Klimaks i Flow 2 (pris først på Tjenester) bygger på den gamle forutsetningen (EXPERIENCE.md l. 210–212). *Retting:* skriv om Flow 2 slik at Ola ser prisen på forsiden, og flytt klimaks til tjenestesiden med det som er inkludert (FR-5).
- **[høy]** Flow 2 steg 4 og Flow 1 steg 2 går rett fra Tjenester-rad til `/bestill`. PRD FR-6 og FR-31 sier at trykk på en tjeneste åpner tjenestesiden, og derfra bestillingen (EXPERIENCE.md l. 213). *Retting:* sett inn tjenestesiden som steg i Flow 2 (og i Flow 3 steg 3).
- **[middels]** Flow 1 steg 1 sier «den gylne bestillingsknappen» (l. 199). Knappen er lys (`{colors.button}`). *Retting:* «den lyse bestillingsknappen».
- **[middels]** Flow 1 steg 2 viser «Du bestiller Boligfoto · 2 000 kr» uten «per oppdrag», mens `DESIGN.md` (`order-summary`) skriver «· 3 000 kr per oppdrag». *Retting:* bruk samme format i begge.
- **[lav]** Ingen flyt dekker de nye Should-opplevelsene (husfilm FR-32, droneovergang FR-33). De er ikke UJ-er, så det er ikke et brudd. *Retting:* valgfritt: nevn droneovergangen i Flow 3 steg 1, der Kari bytter side.

## 2. Token-fullstendighet — brutt

`DESIGN.md` er selvkonsistent: alle `{...}`-referanser i frontmatter og brødtekst finnes, og alle farger har hex. Feilene ligger i `EXPERIENCE.md`.

### Funn
- **[kritisk]** `{colors.gold}` brukes som eksempel på tokenreferanse i Foundation (EXPERIENCE.md l. 23). Tokenet finnes ikke. *Retting:* bytt til `{colors.button}`.
- **[kritisk]** `{colors.row-hover}` i State Patterns, Hover (l. 148). Finnes ikke. *Retting:* `{colors.surface-hover}`.
- **[høy]** «Blå flate» i Tjeneste uten bilde og Bilde feiler (l. 138, 140). Ingen blå farge i paletten. Bilde laster (l. 139) sier `{colors.surface}`, så tilstandene er inkonsistente. *Retting:* `{colors.surface}` i alle tre.
- **[høy]** `{components.focus-ring}` (l. 172) finnes, men State Patterns Fokus (l. 147) sier ring «valgt etter underlag». Det er rester av den doble ringen på lys/mørk flate; `DESIGN.md` sier én ring på alle flater. *Retting:* «én ring, `{components.focus-ring}`».
- **[middels]** «ikke i en gylden flate» om kontaktbekreftelsen (l. 116). *Retting:* stryk eller skriv «ikke i en egen flate».
- **[lav]** `{spacing.tap-min}` er definert, men ingen komponent i `DESIGN.md` bruker det; `filter-chip` har 44 px mens Accessibility Floor krever 48 px. *Retting:* se funn i del 4.

## 3. Komponentdekning — tynn

### Funn
- **[kritisk]** `service-row` (EXPERIENCE.md l. 113, 138, 148, 155, 285, 299) finnes ikke i `DESIGN.md`. Der heter tilsvarende flater `price-row` (forsiden) og `service-section` med `price-box` (Tjenester). Åpent punkt 5 («rader eller kort, rader gjelder») er dermed foreldet. *Retting:* erstatt `service-row` med `price-row`/`service-section`, beskriv oppførselen for hver, og lukk åpent punkt 5.
- **[høy]** Komponenter i EXPERIENCE uten visuell spesifikasjon i DESIGN: `button-send`, `confirmation`, `faq-item`, `trust-line`, `gallery-grid`, `credit`, Veileder, Profilkort. *Retting:* enten legg dem til i `DESIGN.md.Components` (minst `button-send` = `button-primary`, `confirmation`, `faq-item`) eller pek på eksisterende navn (`credit` → del av `gallery-tile`, Profilkort → «Om oss»).
- **[høy]** Komponenter i DESIGN uten oppførsel i EXPERIENCE: `filter-chip`/`filter-chip-active` (bare nevnt i galleri-raden), `fact`, `step-card`, Mosaikk, Hurtiglenker, `spec` (heter «Faktaliste» uten tokennavn), `page-transition`, Hovedbilde/husfilm, Mobilmeny, Avslutningsbånd, Sidetopp. *Retting:* legg til rader for de interaktive (`filter-chip`, hurtiglenker, `page-transition`, husfilm, mobilmeny), og merk resten «ingen oppførsel» i én linje.
- **[middels]** Bestillingsknapp-raden sier «i det faste toppfeltet fra 900 px», men FR-37 (landingslys på bestillingsknappen) og FR-34 (drone i meny) er ikke nevnt i noen av filene. *Retting:* avgjør om FR-34/FR-37 dekkes av eksisterende logo og overgang, og si det.
- **[lav]** Faktaliste heter `spec` i DESIGN, uten kode i EXPERIENCE. *Retting:* bruk `spec` i begge.

## 4. Tilstandsdekning — tilstrekkelig

### Funn
- **[kritisk]** Åpent punkt 4 sier «Siden har ingen feilfarge» (l. 298), mens `DESIGN.md` har `{colors.error}` og State Patterns bruker den. Q-16 om palett er også besvart (grafitt godkjent). *Retting:* skriv om punkt 4 til bare logovalget, eller stryk det.
- **[høy]** Tjenestesidene (FR-31) mangler i IA-tabellen og har ingen tilstander. Skissen `.working/design-1/` har dem ikke, og IA-tabellen sier «Egne sider for hver tjeneste (FR-31) er ikke tegnet». *Retting:* legg til `/tjenester/<tjeneste>` i IA med «Nås fra», FR-31/FR-6, og tilstander (tjeneste uten bilde, uten pris før Q-1).
- **[høy]** Åpent punkt 8 sier lightbox forrige/neste er «antatt utelatt i versjon 1», men Component Patterns (l. 121) og `DESIGN.md` (`lightbox`) spesifiserer forrige/neste med piler, piltaster og sveip. *Retting:* stryk punkt 8.
- **[middels]** Kontakt, Personvern og 404 har ingen skisse og bare én linje hver. 404 er bare en antakelse. Akseptabelt, men tilstander for Kontakt (tom/feil) mangler. *Retting:* én rad per flate i State Patterns.
- **[middels]** `filter-chip` er 44 px høy i DESIGN, mens Accessibility Floor krever 48 × 48 px for trykkflater (unntak bare for lightbox-Lukk). *Retting:* sett `minHeight: '{spacing.tap-min}'` på `filter-chip`, eller legg filterknappene til unntaket.
- **[lav]** Hover-tilstanden (l. 148) nevner understrek og løft, men ikke zoom på galleribilde eller lysere knapp (DESIGN). *Retting:* legg til.

## 5. Visuell referansedekning — tilstrekkelig

Alle lenker resolver: `.working/design-1/forside.html`, `tjenester.html`, `galleri.html`, `om-oss.html`, `bestill.html`, `design-endringer/README.md`, `review-accessibility.md`, `review-rubric.md`. «Spinene vinner» står i begge filer.

### Funn
- **[middels]** EXPERIENCE `sources` lister `farger-og-logo-v2.html` (gammel lys palett) og mangler `design-endringer/README.md`, som DESIGN lister. *Retting:* bytt kilden.
- **[middels]** Skissetabellen sier at «Kontakt» i menyen peker til bunnseksjonen (avvik). Det er greit som avvik, men IA har både `/kontakt` som side og «Kontakt nås bare som gren i UJ-2». *Retting:* bekreft at `/kontakt` bygges, og at skissens anker er feil.
- **[lav]** Åpent punkt 9 lenker til `review-rubric.md`, som nå er denne filen og har andre funn-ID-er enn F-07 til F-15 (de står i `review-accessibility.md`). *Retting:* lenk bare til `review-accessibility.md` for F-ID-ene.

## 6. Oppblåsthet — tilstrekkelig

### Funn
- **[middels]** Inspiration & Anti-patterns (l. 238–276) er lang og mest historikk fra konkurranseanalysen. Den sier også «Rotete skriftblanding: én skrift», som er feil nå (sans + kursiv serif). *Retting:* rett «én skrift» til «én sans og én serif-aksent», og vurder å korte ned til lånt/annerledes.
- **[lav]** Bestillingsvisning «egen side eller dialog» har en lang begrunnelse (l. 61). Nyttig for sensor, men kan stå i `.memlog.md`. *Retting:* valgfritt.

## 7. Arvdisiplin — tynn

### Funn
- **[kritisk]** Responsive & Platform (l. 284–287) bruker brytepunkter 420 px og 640 px, «hero og bunnseksjon i to kolonner fra 640 px», «innhold høyst 1200 px» og «skjema høyst 520 px». `DESIGN.md.Layout & Spacing` sier 600/900/1000 px og `{spacing.content-max}` = 1180 px, med åpen meny og fast knapp skiftende ved 900 px. Component Patterns og Interaction Primitives i EXPERIENCE sier selv 900 px. *Retting:* skriv tabellen om til 600/900/1000 px og pek på DESIGN for mål.
- **[høy]** EXPERIENCE gjentar visuelle verdier som DESIGN eier: «2 px løft», «18 px opp», «hvert 6. sekund» (bevegelse er greit), men også «Tjenesterad uten miniatyr under 420 px», mens DESIGN har faste miniatyrmål. *Retting:* la DESIGN eie mål; EXPERIENCE beskriver bare oppførsel.
- **[høy]** Navigasjon sier «Prototypen har bare logoen som lenke til Forside», men skissen design-1 og `DESIGN.md` (`top-bar`) har Forside i menyen. *Retting:* stryk setningen.

## 8. Formtilpasning — sterk

`DESIGN.md` følger rekkefølgen Brand & Style → Colors → Typography → Layout & Spacing → Elevation & Depth → Shapes → Components → Do's and Don'ts. `EXPERIENCE.md` har Foundation, Information Architecture, Voice and Tone, Component Patterns, State Patterns, Interaction Primitives, Accessibility Floor, Key Flows, Inspiration & Anti-patterns, Responsive & Platform og åpne punkter.

### Funn
- **[middels]** Foundation (l. 23) og Voice and Tone sier ingenting om at Andreas har godkjent grafitt; Åpne punkter 4 sier at paletten venter. *Retting:* oppdater punkt 4 og Foundation.
- **[lav]** «Sticky bestillingsknapp» (l. 284) bør hete `order-dock` som i DESIGN. *Retting:* bruk komponentnavnet.

## Mekaniske merknader

Søk etter rester av den lyse designen i `EXPERIENCE.md`:

| Søkeord | Treff | Linje |
|---|---|---|
| `colors.gold` | 1 | 23 |
| `colors.row-hover` | 1 | 148 |
| gyllen/gylne | 2 | 116, 199 |
| blå flate | 2 | 138, 140 |
| `service-row` / tjenesterad | 6 | 113, 138, 148, 155, 285, 299 |
| «valgt etter underlag» (dobbel fokusring) | 1 | 147 |
| «ingen feilfarge» | 1 | 298 |
| «én skrift» | 1 | 273 |
| `colors.ink`, `colors.night`, `colors.on-night`, `colors.blue`, `button-order`, `field-on-night`, `info-card`, `tag`, `focus-ring-double`, natta, dus blå | 0 | — |
| «Bestill foto» | 1 | 72 (riktig brukt som Don't) |

`DESIGN.md`: 0 rester. Alle 15 farger har hex, alle komponentreferanser resolver.

Rekkefølge for retting: (1) tokens og navn i tabellen over, (2) brytepunktene i Responsive, (3) tjenestesider (FR-31) i IA og Flow 2, (4) åpne punkt 4, 5 og 8, (5) manglende komponentrader.
