---
title: "DESIGN: Dimmen Dronefoto"
status: final
created: 2026-11-22
updated: 2026-12-10
name: Dimmen Dronefoto
description: Mørk, matt og rolig nettside for et lite dronefotofirma. Grafitt med lys tekst, én lys knapp og bilder som lyser fram. Designforslag 1 («Mørk premium»).
sources:
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/design-endringer/README.md
colors:
  background: '#242528'
  alt: '#2C2D31'
  surface: '#37383D'
  surface-hover: '#45464C'
  footer: '#1D1E21'
  text: '#F0EEEA'
  muted: '#BDBCB8'
  accent: '#DAD6CE'
  button: '#F0EEEA'
  on-button: '#1D1E21'
  field-border: '#98989F'
  line: '#F0EEEA24'
  error: '#F2B8A8'
  placeholder: '#BDBCB8'
  top-bar: '#1D1E21E6'
  overlay: '#0E110DF5'
typography:
  display:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: clamp(2.2rem, 5.6vw, 3.6rem)
    fontWeight: '500'
    lineHeight: '1.12'
    letterSpacing: -0.025em
  heading:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: clamp(1.7rem, 4vw, 2.5rem)
    fontWeight: '500'
    lineHeight: '1.12'
    letterSpacing: -0.025em
  title:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 1.3rem
    fontWeight: '600'
    lineHeight: '1.2'
  body:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.6'
  lead:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: clamp(1.1rem, 2.4vw, 1.3rem)
    fontWeight: '400'
    lineHeight: '1.6'
  label:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 1rem
    fontWeight: '600'
  small:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 0.9rem
    fontWeight: '400'
  eyebrow:
    fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, 'SFMono-Regular', Menlo, monospace"
    fontSize: 0.76rem
    fontWeight: '400'
    letterSpacing: 0.1em
  fact:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 2.2rem
    fontWeight: '500'
    lineHeight: '1.1'
  button:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif"
    fontSize: 1rem
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 10px
  md: 12px
  lg: 14px
  full: 9999px
spacing:
  '1': 8px
  '2': 16px
  '3': 24px
  '4': 32px
  '5': 48px
  '6': 72px
  '7': 112px
  margin: 20px
  content-max: 1180px
  tap-min: 48px
  button-height: 52px
  top-bar-height: 68px
  dock-clearance: 76px
components:
  top-bar:
    backgroundColor: '{colors.top-bar}'
    height: '{spacing.top-bar-height}'
  button-primary:
    backgroundColor: '{colors.button}'
    textColor: '{colors.on-button}'
    typography: '{typography.button}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.button-height}'
    padding: 0 26px
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.text}'
    borderColor: '{colors.text}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.button-height}'
  order-dock:
    backgroundColor: '{colors.footer}'
    padding: 12px 20px
  service-row:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
    minHeight: 88px
  fact:
    typography: '{typography.fact}'
    textColor: '{colors.accent}'
  step-card:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
    padding: '{spacing.4}'
  service-section:
    rounded: '{rounded.lg}'
  price-box:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
    padding: '{spacing.3}'
  filter-chip:
    borderColor: '{colors.field-border}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.tap-min}'
  filter-chip-active:
    backgroundColor: '{colors.text}'
    textColor: '{colors.background}'
  gallery-tile:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
  lightbox:
    backgroundColor: '{colors.overlay}'
  field:
    backgroundColor: '{colors.alt}'
    textColor: '{colors.text}'
    borderColor: '{colors.field-border}'
    rounded: '{rounded.sm}'
    minHeight: 52px
  choice-card:
    borderColor: '{colors.field-border}'
    rounded: '{rounded.md}'
    minHeight: 64px
  choice-card-checked:
    backgroundColor: '{colors.surface}'
    borderColor: '{colors.accent}'
  order-summary:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
    padding: '{spacing.4}'
  footer:
    backgroundColor: '{colors.footer}'
    textColor: '{colors.text}'
  focus-ring:
    outlineColor: '{colors.accent}'
    outlineWidth: 3px
    outlineOffset: 2px
    haloColor: '#141517'
    haloWidth: 6px
  trust-line:
    textColor: '{colors.text}'
    typography: '{typography.small}'
  confirmation:
    backgroundColor: '{colors.button}'
    textColor: '{colors.on-button}'
    rounded: '{rounded.full}'
  faq-item:
    borderColor: '{colors.line}'
    minHeight: 60px
  credit:
    textColor: '{colors.muted}'
    typography: '{typography.small}'
  landing-lights:
    color: '{colors.accent}'
  page-transition:
    backgroundColor: '{colors.background}'
    textColor: '{colors.text}'
    droneSize: 120px
---

## Brand & Style

Dimmen Dronefoto er et lite firma med én person bak. Siden er mørk, matt og rolig, slik at Andreas' egne dronebilder lyser fram (PRD §1, §4.8). Uttrykket er stilrent uten å late som om firmaet er større enn det er (NFR-8): få farger, lite tekst, få knapper og mye luft.

Grunnlaget er **designforslag 1, «Mørk premium»**, en finpusset utgave av Forslag B. Andreas godkjente grafittfargene 2026-12-01 (ifølge ML; PRD FR-25, Q-16). Referanseskissen er [`.working/design-1/`](.working/design-1/forside.html). Endringene fra Forslag B står i [`design-endringer/README.md`](design-endringer/README.md). Ved uenighet vinner denne filen over skissen.

Kjennetegn:
- Enkle, elegante overskrifter: én sans-serif, én tykkelse (500) og én farge, uten kursiv og uten fremhevede ord. Teksten er konkret og rettet mot meglere (for eksempel «Dronefoto og video til boligsalg, levert på 1–3 dager.»).
- Småoverskrifter i monospace, som verdier i en flylogg: nummer foran i seksjonene («01 TJENESTER») og koordinatene til Oslo sentrum over h1 på forsiden («59°55′ N 10°45′ Ø · OSLO OG OMEGN»).
- Bildene vises i naturlige farger, uten filtre eller vannmerker. Mørk toning legges bare der tekst står oppå et bilde.
- Bevegelsen gir følelsen av å se boligen fra en drone: rolig overtoning i hovedbildet og en drone som flyr kunden mellom sidene (FR-32, FR-33).

### Overskriftsstil: hvorfor den ble endret (2026-12-10)

**Bakgrunn.** ML var redd for at siden skulle ligne for mye på en konkurrent i Oslo, [Oslo Drone og Foto](https://oslodroneogfoto.no). Vi sammenlignet derfor konkurrentens forside, portefølje, Om- og Kontakt-side og stilark med designforslag 1, element for element.

**Inspirasjon vi tok og flettet inn i vår egen side.** Konkurrenten viste at noen grep fungerer godt i denne bransjen. Allerede i UX-arbeidet lånte og tilpasset vi tillitslinjen under hovedbildet, bestilling med tjenesten forhåndsvalgt, porteføljen delt etter tjeneste og den rolige, redaksjonelle tekststilen (`EXPERIENCE.md`, «Lånt fra oslodroneogfoto.no, tilpasset»). Nå kom tre grep til. Vi tok idéene, ikke tekst, bilder eller kode, og ga dem vår egen form:
- **Tydelig kunde.** Konkurrenten snakker direkte til meglere og profesjonelle bestillere. Det stemmer med vår egen målgruppe (PRD §2: megler først, privat selger nummer to). Teksten øverst er derfor skrevet for meglere og boligselgere, ikke for «boligen din».
- **Nummererte seksjoner.** Konkurrenten nummererer tjenester og menypunkter (01, 02 …). Vi bruker nummer foran småoverskriftene, men i monospace og sammen med koordinatene, så det blir vårt eget dronepreg (en flylogg) og ikke en kopi.
- **Én person i front.** Konkurrenten skriver at henvendelsen går «direkte til» innehaveren. Dimmen drives også av én person, så menypunktet heter nå «Om», og siden har overskriften «Om Andreas», i stedet for «Om oss».

**Det vi bevisst gjorde annerledes.** Den største likheten var overskriftene. Begge sidene hadde to linjer med kursiv serif på andre linje, i samme skrift (Iowan Old Style), og korte, poetiske par som «Hele historien. / Fra bakken og opp.» og vår «Boligen. / Og alt rundt.». Den stilen er fjernet. Vi har nå én skrift, én tykkelse og konkrete løfter. Resten skilte seg allerede ut og er beholdt: mørk mosegrønn mot konkurrentens lyse krem og marineblå, fast pris mot «fra»-priser, bestilling med fem felt mot kontaktskjema, levering på 1–3 dager (konkurrenten lover ingen leveringstid), husfilm og droneovergang.

**Designforslaget var nøkkelen.** Designforslag 1 (den finpussede utgaven av forslag B) var ferdig, og Andreas hadde godkjent fargene og logoen (Q-16). Derfor kunne vi sammenligne element for element og endre bare det som faktisk lignet, i stedet for å lage 3–4 nye designvarianter fem dager før fristen. Farger, oppsett, komponenter, bestillingsløpet og husfilmen er uendret. Fire overskriftsstiler ble prøvd side om side på forsiden: A (slik den var), B (ett ledd i aksentfarge), C (tynn og kraftig skrift som en flylogg) og D (én tykkelse og koordinatene fra C). ML valgte D: enkel, men elegant.

## Colors

Grafitt, med én lys knappefarge. Verdiene samsvarer med «Grå» i addendumet. Eneste avvik er aksenten på tekst, `#DAD6CE` i stedet for `#BDBCB8`, slik at den skiller seg fra den dempede teksten.

- **`{colors.background}`** er sidens bakgrunn. **`{colors.alt}`** brukes annenhver seksjon for å gi rytme, og som bakgrunn i skjemafelt.
- **`{colors.surface}`** er kort og flater: tjenesterader, steg, prisboks og oppsummeringen. **`{colors.surface-hover}`** brukes ved hover.
- **`{colors.footer}`** er bunnseksjonen og bakgrunnen bak den faste bestillingsknappen på mobil.
- **`{colors.text}`** er all hovedtekst. **`{colors.muted}`** brukes til undertekst og beskrivelser. **`{colors.accent}`** brukes til eyebrow, haker og fokusring.
- **`{colors.button}`** er fyll på hovedknappene («Bestill tjeneste», «Send bestilling»), med tekst i `{colors.on-button}`. Det er den eneste lyse flaten på siden, og øyet finner den derfor først (FR-25).
- **`{colors.field-border}`** er kant på skjemafelt og filterknapper. **`{colors.line}`** brukes til tynne skillelinjer.
- **`{colors.error}`** er feiltekst og feilkant. Feil vises alltid også med tekst.
- **`{colors.placeholder}`** er plassholdertekst i felt (8,1:1). Nettleserens standard (ca. 3:1) brukes ikke.

Kontrast (WCAG 2.1 AA, NFR-3). Forholdene er regnet ut med WCAG-formelen 2026-12-01. De bør kontrolleres med et verktøy i den ferdige siden.

| Par | Forhold | Bruk |
|---|---|---|
| text på background | 13,2:1 | hovedtekst |
| muted på background | 8,1:1 | undertekst |
| accent på background | 10,6:1 | eyebrow, haker |
| text på surface | 10,1:1 | tekst i kort |
| muted på surface | 6,2:1 | undertekst i kort |
| on-button på button | 14,4:1 | tekst på hovedknapp |
| field-border mot alt | 4,8:1 | kant på skjemafelt (minst 3:1) |
| error på background | 8,9:1 | feilmelding |
| text og accent på hovedbilde | minst 4,5:1 | krever toningen bak tekstblokken (se Elevation). Måles mot det lyseste bildet i husfilmen før lansering |

## Typography

Systemets sans-serif til alt, og systemets monospace bare i småoverskrifter (eyebrow). Ingen serif og ingen kursiv (endret 2026-12-10, se «Overskriftsstil» under Brand & Style). Ingen nettfonter (NFR-1). [ASSUMPTION: endelig skrift kan velges ved bygging, men da må NFR-1 vurderes.]

| Rolle | Token | Bruk |
|---|---|---|
| Hovedoverskrift | `{typography.display}` | én per side |
| Seksjonsoverskrift | `{typography.heading}` | h2 |
| Tittel | `{typography.title}` | tjenestenavn, steg, tjenesterad |
| Ingress | `{typography.lead}` i `{colors.muted}` | tekst under hovedoverskriften |
| Brødtekst | `{typography.body}` | løpende tekst, felt (aldri under 16 px i felt) |
| Etikett | `{typography.label}` | feltetiketter |
| Liten tekst | `{typography.small}` | hjelpetekst, mva-linje, kreditering |
| Eyebrow | `{typography.eyebrow}` (monospace), store bokstaver, `{colors.accent}` | liten linje over overskrifter. I seksjoner med nummer foran («01») i 60 % styrke. Over h1 på forsiden med koordinatene «59°55′ N 10°45′ Ø ·» foran |
| Store tall | `{typography.fact}` | «24 timer», «1–3 dager», «Dine bilder» |
| Knapp | `{typography.button}` | alle knapper |

Ingen tekst under 12 px. Overskrifter har `text-wrap: balance`.

## Layout & Spacing

Mobil først (NFR-2). Skissen er testet på 375 px og 1440 px. Innholdet ligger i en container på høyst `{spacing.content-max}` med `{spacing.margin}` på hver side.

- **Avstandsskala:** 8, 16, 24, 32, 48, 72 og 112 px (`{spacing.1}`–`{spacing.7}`). Seksjoner har 72 px luft over og under på mobil og 112 px fra 900 px.
- **Rytme:** seksjonene veksler mellom `{colors.background}` og `{colors.alt}`.
- **Seksjonshode:** overskrift og en kort sidetekst. Fra 900 px står de i to kolonner (1,3 : 1), med sideteksten nederst.
- **Brytepunkter:** 600 px (galleri 2 kolonner, felt i par), 900 px (meny åpen, to kolonner i prisliste og tjenester, oppsummering ved siden av skjemaet), 1000 px (galleri 3 kolonner).
- **Fast bestillingsknapp på mobil:** under 900 px har siden `{spacing.dock-clearance}` luft nederst, så innhold ikke skjules bak knappen.
- **Bildeformater er faste**, så siden ikke hopper (NFR-1): hovedbilde inntil 88 % av skjermhøyden, tjenesterad 72 × 72 px (56 × 56 px under 360 px) (112 × 84 px på PC), tjenestebilde 4:3, galleribilde 4:3, profilbilde 4:5, mosaikk 16:10 og 1:1.

## Elevation & Depth

Siden er flat. Dybde kommer fra tonen: bakgrunn, annenhver seksjon og flate. Ingen skygger.

- **Toppfeltet** er halvgjennomsiktig (`{colors.top-bar}`) med uskarp bakgrunn og ligger fast øverst.
- **Hovedbildet** har tre toninger: fra venstre (55 % → 0 %), nedover mot `{colors.background}`, og en egen toning på ca. 0,75 rett bak tekstblokken. Den siste sikrer kontrasten også over lyse bildepartier på mobil.
- **Lysboksen** dekker skjermen med `{colors.overlay}`.
- **Droneovergangen** dekker skjermen med `{colors.background}` mens siden byttes.

## Shapes

Myke hjørner, med pilleform på knapper og filtre.

- `{rounded.sm}` (10 px): skjemafelt.
- `{rounded.md}` (12 px): tjenestevalg i bestillingen, menyknapp.
- `{rounded.lg}` (14 px): kort, bilder, tjenesterad, prisboks, oppsummering.
- `{rounded.full}`: knapper, filterknapper, pauseknapp, hurtiglenker.

Ikoner er enkle streker uten fyll. Logoen er en drone sett ovenfra (fire propellringer, kropp og kamera), tegnet med linjer i `{colors.text}`.

## Components

Visuelle spesifikasjoner. Oppførsel står i EXPERIENCE.md.

**Toppfelt (`top-bar`).** Logo til venstre: dronesymbol 34 px og DIMMEN med bred bokstavavstand over «Dronefoto» i små versaler. Til høyre: menyen (Forside, Tjenester, Galleri, Om, Kontakt) og «Bestill tjeneste» (`button-primary`). Gjeldende side har en drone på 14 px foran menypunktet og teksten i `{colors.text}`, uten strek (ML 2026-12-13). På mobil erstattes meny og knapp av en menyknapp på 48 × 48 px.

**Mobilmeny.** Panel under toppfeltet. Hver lenke er en rad på 56 px med pil til høyre og skillelinje. Nederst står «Bestill tjeneste» i full bredde.

**Hovedknapp (`button-primary`) og strekknapp (`button-ghost`).** Høyde 52 px, pilleform. Hovedknappen har `{colors.button}`-fyll. Strekknappen er gjennomsiktig med lys kant på 1,5 px. Hover: litt lysere.

**Fast bestillingsknapp (`order-dock`).** Bare under 900 px: «Bestill tjeneste» i full bredde nederst på skjermen, på en toning fra `{colors.footer}`. Vises ikke på bestillingssiden.

**Hovedbilde (forsiden).** Fire stillbilder av samme bolig tones over i hverandre (husfilm, FR-32). Over bildet ligger eyebrow med koordinater, h1 (høyst 20 tegn bred), ingress, to knapper («Bestill tjeneste» og strekknappen «Se tjenestene») og tillitslinjen med to punkter i `{colors.accent}`. Pauseknapp øverst til høyre: rund, 48 px.

**Tjenesterad (`service-row`, Forside).** Bilde til venstre, tjenestenavn og beskrivelse i midten, pil til høyre. **Ingen pris** (PRD FR-2). Hele raden er en lenke til tjenestesiden. Ved hover får den `{colors.surface-hover}` og løftes 2 px. To kolonner fra 900 px.

**Store tall (`fact`).** Tre kolonner fra 700 px. Strek over hver, tall i `{typography.fact}` og forklaring i `{colors.muted}`.

**Mosaikk.** Fire bilder på forsiden og Om-siden. Mobil: ett bredt bilde og to små. PC: ett stort bilde til venstre og tre til høyre.

**Steg (`step-card`).** Tre kort med nummer («01»), tittel og tekst.

**Avslutningsbånd.** Midtstilt h2, en linje tekst og «Bestill tjeneste».

**Sidetopp (undersider).** Eyebrow, h1 på én linje og ingress, med skillelinje under.

**Tjenesteseksjon (`service-section`).** Bilde (eller video for Video) og tekst. På PC står bilde og tekst i to kolonner, og bildet bytter side annenhver gang. Teksten har navn, ingress, liste med haker og prisboks (`price-box`). Prisboksen har prisen stort, «per oppdrag. Ingen mva. i tillegg.» under, og «Bestill …» til høyre.

**Hurtiglenker (Tjenester).** En rad med piller som kan skrolles sidelengs. Hver har tjenestenavn og pris i `{colors.accent}`.

**Faktaliste (`spec`).** Etikett og tekst med skillelinjer. Fra 700 px står de i to kolonner (220 px : resten).

**Filterknapper (`filter-chip`).** Pilleform, høyde 48 px, med kant. Den valgte er fylt med `{colors.text}` og har tekst i `{colors.background}`.

**Galleribilde (`gallery-tile`).** Bildet er en knapp med 4:3-format. Under står beskrivelse, tjenestenavn som lenke og «Foto: Dimmen Dronefoto». Ved hover zoomes bildet 4 %.

**Lysboks (`lightbox`).** Dekker hele skjermen. Øverst står telleren («3 av 8») og «Lukk». Bildet står i midten. Nederst står forrige-pil, bildetekst og neste-pil. Alle knappene er pillebrytere på minst 48 px.

**Skjemafelt (`field`).** Etikett over feltet. Feltet er 52 px høyt med kant på 1,5 px. Ved feil får feltet kant og tekst i `{colors.error}`. Datovelgeren bruker `color-scheme: dark`.

**Tjenestevalg (`choice-card`).** Fire kort med navn og pris. Kortene står i to kolonner fra 600 px. Det valgte har `{colors.surface}` og dobbel kant i `{colors.accent}`.

**Oppsummering (`order-summary`).** «Du bestiller», tjenestenavn, pris i `{typography.fact}` og fire punkter med haker. På PC står kortet til høyre for skjemaet og følger med når man blar. På mobil er det en linje over send-knappen («Du bestiller Video · 3 000 kr per oppdrag»).

**Bunnseksjon (`footer`).** `{colors.footer}`. To kolonner fra 900 px: kontaktskjema (med «Send melding» som strekknapp) og spørsmål og svar. Svarene åpnes med et «+» som roteres til «×». Nederst står en lenkerad til alle sider og © med lenke til personvernerklæringen.

**Fokusmarkering (`focus-ring`).** Totonet: `outline` på 3 px i `{colors.accent}` med 2 px avstand, og en mørk ring (`box-shadow` 6 px, `#141517`) rundt. Den lyse delen synes på mørke flater, og den mørke delen synes mot den lyse knappen og over lyse bilder.

**Tillitslinje (`trust-line`).** To korte løfter under hovedknappene, med et punkt i `{colors.accent}` foran hvert.

**Bekreftelse (`confirmation`).** Send-knappen beholder formen og får teksten «Bestilling sendt kl. HH:MM».

**Spørsmål og svar (`faq-item`).** Rad på minst 60 px med skillelinje. Spørsmålet står til venstre, og «+» står til høyre og roteres til «×» når svaret er åpent.

**Kreditering (`credit`).** «Foto: Dimmen Dronefoto» i `{typography.small}` og `{colors.muted}`, under galleribilder og i lysboksen.

**Landingslys (`landing-lights`, FR-37).** *Endret 13. desember 2026 (ML): de små lysene ble for mye og ble hengende igjen etter knappen. I stedet har den fylte knappen et svakt lys rundt seg når pekeren er over den eller den trykkes.* Små lys i `{colors.accent}` rundt «Bestill tjeneste» når den trykkes. Ikke tegnet i skissen.

**Drone i logo og meny (FR-34).** Propellringene i logoen snurrer ved langt trykk. En liten drone (14 px) står foran gjeldende menyside. Den erstatter streken: ML likte ikke begge sammen (2026-12-13). Ikke tegnet i skissen.

**Droneovergang (`page-transition`).** Flaten er `{colors.background}`, og dronen (120 px, linjetegning med propeller som spinner) står i midten.

**Om-siden («Om Andreas»).** Profilbilde 4:5 og tekst i to kolonner fra 900 px. Under kommer tre store tall, faktaliste om erfaring og utstyr, mosaikk og avslutningsbånd.

## Do's and Don'ts

| Do | Don't |
|---|---|
| Én lys hovedknapp, «Bestill tjeneste» | Flere fylte knapper som konkurrerer |
| Én skrift og én tykkelse i overskriftene, konkret tekst | Kursiv serif, to-linjers ordspill eller fremhevede ord i overskrifter |
| Mørk toning bak tekst på bilder | Tekst rett på et urolig bilde |
| Bilder i naturlige farger, tatt av Andreas | Filtre, vannmerker eller logo over bildene |
| Feil med tekst og farge | Feil som bare vises med farge |
| Rolig bevegelse som slås av med `prefers-reduced-motion` | Karusell, sprett, autoplay med lyd, scroll-kapring |
| Grafitt som bakgrunn overalt | Lyse flater midt på siden |
| Priser under Tjenester og på tjenestesidene, ett klikk fra forsiden | Priser eller presentasjon av Andreas på forsiden (FR-2) |
