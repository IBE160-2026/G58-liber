---
title: "DESIGN: Dimmen Dronefoto"
status: final
created: 2026-11-22
updated: 2026-11-29
name: Dimmen Dronefoto
description: Rolig, lys og varm nettside for et lite dronefotofirma. Svart og grått på lyse flater, én gylden knapp, og en myk overgang fra lys topp til mørk bunn.
sources:
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - .docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md
  - .docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/farger-og-logo-v2.html
colors:
  background: '#F7F5F0'
  surface: '#FFFFFF'
  ink: '#1A1A1A'
  grey: '#5C5C5C'
  line: '#DAD6CB'
  blue: '#A9BCD0'
  sky: '#C9D5E3'
  sky-soft: '#E2E8EE'
  dusk: '#5E6B7E'
  row-hover: '#A9BCD047'
  gold: '#E8A33D'
  night: '#1C1F26'
  night-field: '#252932'
  on-night: '#F7F5F0'
  muted-on-night: '#B9BEC8'
  subtle-on-night: '#9AA0AB'
  line-on-night: '#3A404B'
  overlay: '#1C1F26DB'
  mono-black: '#000000'
  mono-white: '#FFFFFF'
typography:
  display:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.012em
  display-desktop:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 44px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.012em
  heading:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.005em
  heading-small:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.25'
  title:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.25'
  body:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.55'
  body-small:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.5'
  label:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  eyebrow:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.12em
  caption:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.5'
  button:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 17px
    fontWeight: '600'
    lineHeight: '1.1'
  wordmark:
    fontFamily: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
    fontSize: 30px
    fontWeight: '600'
rounded:
  sm: 8px
  md: 10px
  lg: 12px
  xl: 14px
  hero-corner: 28px
  full: 9999px
spacing:
  '1': 4px
  '2': 8px
  '3': 12px
  '4': 16px
  '5': 20px
  '6': 24px
  '7': 32px
  '8': 48px
  margin-mobile: 20px
  margin-desktop: 40px
  content-max: 1200px
  tap-min: 48px
  button-height: 54px
  sticky-inset: 16px
  footer-clearance: 112px
components:
  logo-lockup:
    width: 168px
    minWidth: 150px
    textColor: '{colors.ink}'
    backgroundColor: 'transparent'
  logo-lockup-desktop:
    width: 200px
  button-order:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.button-height}'
    padding: 0 24px
  button-send:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.button-height}'
    padding: 0 24px
  button-contact-send:
    backgroundColor: 'transparent'
    textColor: '{colors.on-night}'
    typography: '{typography.button}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.tap-min}'
    padding: 0 22px
  confirmation:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.full}'
    minHeight: '{spacing.button-height}'
  navigation-link:
    textColor: '{colors.ink}'
    typography: '{typography.body}'
  navigation-toggle:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    size: '{spacing.tap-min}'
  trust-line:
    textColor: '{colors.ink}'
    typography: '{typography.label}'
  service-row:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.xl}'
    padding: 14px 16px
    minHeight: 84px
  service-row-hover:
    backgroundColor: '{colors.row-hover}'
  gallery-grid:
    gap: 18px
    columnMin: 250px
  gallery-tile:
    backgroundColor: '{colors.blue}'
    rounded: '{rounded.md}'
  credit:
    textColor: '{colors.grey}'
    typography: '{typography.caption}'
  lightbox:
    backgroundColor: '{colors.overlay}'
    rounded: '{rounded.sm}'
  lightbox-close:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    rounded: '{rounded.full}'
    size: 44px
  field:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    rounded: '{rounded.sm}'
    minHeight: '{spacing.tap-min}'
    padding: 12px
  field-on-night:
    backgroundColor: '{colors.night-field}'
    textColor: '{colors.on-night}'
    rounded: '{rounded.sm}'
    minHeight: '{spacing.tap-min}'
    padding: 12px
  field-on-night-error:
    borderColor: '{colors.on-night}'
    borderWidth: 2px
    textColor: '{colors.on-night}'
  focus-ring:
    outlineColor: '{colors.ink}'
    outlineWidth: 3px
    outlineOffset: 2px
  focus-ring-on-night:
    outlineColor: '{colors.on-night}'
    outlineWidth: 3px
    outlineOffset: 2px
  focus-ring-double:
    outlineColor: '{colors.ink}'
    outlineWidth: 3px
    outlineOffset: 3px
    innerRingColor: '{colors.background}'
    innerRingWidth: 3px
  order-form:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.xl}'
    padding: 20px
  footer:
    backgroundColor: '{colors.night}'
    textColor: '{colors.on-night}'
    padding: '6px {spacing.margin-mobile} {spacing.footer-clearance}'
  faq-item:
    textColor: '{colors.on-night}'
    typography: '{typography.body}'
  tag:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    typography: '{typography.caption}'
    rounded: '{rounded.full}'
    padding: 3px 9px
  info-card:
    backgroundColor: '{colors.background}'
    rounded: '{rounded.lg}'
---

## Brand & Style

Dimmen Dronefoto er et lite firma med én person bak. Siden skal føles som det: rolig, varm og ærlig, og enklere enn siden til en stor aktør. Andreas' favorittside (oslodroneogfoto.no) er «litt for proff», og NFR-8 sier at siden ikke skal late som om firmaet er større enn det er. Derfor er uttrykket stilrent, men aldri slickt: få farger, én skrift, rolige flater og mye luft.

Temaet er en myk bris i lavt, gyllent lys. Siden starter lys øverst (dus blå «himmel» som går over i off-white) og blir mørk nederst, som kvelden. Bestillingsknappen er «sola» som alt vender seg mot: den følger med og hviler gylden mot den mørke bunnen. Navnet «Dimmen» spiller på det samme. Gull er den eneste sterke fargen, og den er så sjelden at knappen er det første øyet finner.

Bildene er Andreas' egne dronebilder, i naturlige farger og lavt lys, uten filtre eller dekkende lag. De er beviset på kvalitet, siden anmeldelser ikke finnes.

## Colors

Seks hovedfarger, resten er støtte. Hex-verdier er fra prototypen og addendum §1 og er forslag som Andreas ennå ikke har godkjent (Q-16). Dus blå beholdes til Andreas har svart (ML 2026-11-29). Byttes den, må `{colors.sky}`, `{colors.sky-soft}` og `{colors.row-hover}` vurderes samtidig, og kontrasttabellen regnes ut på nytt.

- **Off-white `{colors.background}`** er bakgrunnen på hele siden over bunnseksjonen.
- **Ink `{colors.ink}`** er all hovedtekst, også teksten på gull og på dus blå flater.
- **Grå `{colors.grey}`** er undertekster, beskrivelser, kreditering og «Dronefoto» i logoen på lys bakgrunn. Grå brukes aldri på dus blå eller på toppgradienten (se kontrasttabellen). Grå er også kantfarge på skjemafelt på lys bakgrunn.
- **Dus blå `{colors.blue}`** er lyse flater: bildeplassholdere, tjenestebåndet på Forside, hover på rader og overgangen mot bunnen. **`{colors.sky}`** og **`{colors.sky-soft}`** er toppgradienten, og **`{colors.dusk}`** er et mellomtrinn i overgangen mot bunnen. De brukes aldri som tekstbakgrunn utenom toppgradienten.
- **Gull `{colors.gold}`** er bare fyll på bestillingsknappen og send-knappen (og bekreftelsen som send-knappen blir til), og i logosymbolet (kameralinsen eller sola). Aldri tekstfarge, lenkefarge, overskriftsfarge, ramme eller dekor (FR-25).
- **Natta `{colors.night}`** er den mørke bunnseksjonen. På natta brukes `{colors.on-night}` til tekst, `{colors.muted-on-night}` til undertekst, `{colors.subtle-on-night}` til plassholder, småtekst og kant på skjemafelt, og `{colors.line-on-night}` til skillelinjer.
- **`{colors.line}`** er tynne streker og kanter på lys bakgrunn. **`{colors.surface}`** (hvit) brukes bare på kort og skjemaflater som skal løftes lett fra off-white.
- **`{colors.overlay}`** er mørk bakgrunn bak lightbox. `{colors.mono-black}` og `{colors.mono-white}` er bare til de to enfargede logoutgavene.

Kontrast (WCAG 2.1 AA, NFR-3). Forhold er regnet ut på nytt for denne spesifikasjonen og stemmer med prototypen.

| Par | Forhold | Bruk |
|---|---|---|
| ink på background | 16,0:1 | all hovedtekst |
| grey på background | 6,1:1 | undertekst, kreditering |
| grey på surface | 6,7:1 | tekst og feltkant i skjemaflate |
| ink på blue | 8,9:1 | tekst på dus blå flater |
| ink på sky | 11,7:1 | tekst i toppgradienten |
| grey på sky | 4,49:1 (under 4,5) | **brukes ikke**: tekst i toppgradienten er ink |
| grey på blue | 3,4:1 | **brukes ikke** |
| ink på gold | 8,1:1 | tekst på bestillingsknapp og send-knapp |
| gold på background | 2,0:1 | **aldri som tekst** |
| gold mot night | 7,6:1 | knappens flate mot bunnseksjonen |
| on-night på night | 15,1:1 | tekst i bunnseksjonen |
| muted-on-night på night | 8,8:1 | undertekst, FAQ-svar |
| subtle-on-night på night | 6,3:1 | småtekst; på night-field 5,5:1 |
| on-night på night-field | 13,4:1 | tekst i felt i bunnseksjonen |
| ink på night | 1,06:1 | **brukes ikke**: verken tekst, feilkant eller enkel fokusring |

Ikke-tekst (WCAG 1.4.11): prototypen bruker feltkant `#BDB8AC` på lys bakgrunn (1,8:1) og `{colors.line-on-night}` på natta mot feltflaten (1,4:1). Begge er under 3:1. Denne spesifikasjonen erstatter dem med `{colors.grey}` (6,1:1) på lys bakgrunn og `{colors.subtle-on-night}` (6,3:1 mot natta) i bunnseksjonen. Spesifikasjonen vinner over prototypen her.

Feil markeres uten egen feilfarge: [ASSUMPTION: det finnes ingen rød i paletten, og NFR-3 krever at feil ikke bare vises med farge. Feil vises med tykkere ink-kant (2 px) og tekst. Hvis Andreas vil ha en feilfarge, må den godkjennes sammen med paletten (Q-16).] I bunnseksjonen brukes `{components.field-on-night-error}`: 2 px kant og meldingstekst i `{colors.on-night}` (15,1:1 mot natta). Ink brukes aldri til feil på mørk flate.

## Typography

Én skrift: systemfonten, som i prototypen (`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`). Ingen nettfonter, ingen serif, ingen blanding av familier (Foss Dronefoto er et eksempel på hva som blir rotete). Det gir rask lasting (NFR-1) og et enkelt uttrykk. Hierarkiet bæres av størrelse og vekt (400 og 600), ikke av flere skrifter.

| Rolle | Token | Bruk |
|---|---|---|
| Hovedoverskrift | `{typography.display}` 32 px, `{typography.display-desktop}` 44 px fra 640 px | Forside-tittel, én per side |
| Seksjonsoverskrift | `{typography.heading}` 24 px | «Hva vi tar bilder av», sidetitler |
| Overskrift liten | `{typography.heading-small}` 20 px | «Kontakt» og «Ofte stilte spørsmål» i bunnseksjonen |
| Tittel | `{typography.title}` 18 px | tjenestenavn, korttitler, pris i tjenesterad |
| Brødtekst | `{typography.body}` 16 px | all løpende tekst, felt, meny |
| Brødtekst liten | `{typography.body-small}` 15 px | beskrivelser under titler, FAQ-svar |
| Etikett | `{typography.label}` 14 px | feltetiketter, hjelpetekst, trekkspillrad, tillitslinje |
| Eyebrow | `{typography.eyebrow}` 13 px, store bokstaver | liten linje over hovedoverskriften |
| Småtekst | `{typography.caption}` 12 px | kreditering, tagger, mva-linje under pris |
| Knapp | `{typography.button}` 17 px | bestillingsknapp, send-knapp, bekreftelse |

Regler: ingen tekst under 12 px. Brødtekst er aldri under 16 px i skjemafelt (hindrer innzooming på iOS). Store bokstaver brukes bare i eyebrow og tjenestenavn-lenken under Galleri-bilder. Logoens ordmerke (`{typography.wordmark}`, DIMMEN med bred bokstavavstand) er en del av logoen og tegnes om til kurver i den endelige logoen.

## Layout & Spacing

Mobil først, 360 px er minstebredde (NFR-2), og prototypen er tegnet på 390 px. Én kolonne på mobil. Sideinnhold har `{spacing.margin-mobile}` (20 px) på siden og `{spacing.margin-desktop}` (40 px) fra 640 px, i en container på høyst `{spacing.content-max}`.

Avstandsskalaen (4, 8, 12, 16, 20, 24, 32, 48) er en avrunding av verdiene i prototypen: [ASSUMPTION: prototypen bruker løse verdier som 10, 14, 18, 22, 26, 30 og 34 px. Bygger runder til nærmeste skalatrinn der det ikke endrer uttrykket.] Fast i prototypen og skalaen:

- Trykkflater er minst `{spacing.tap-min}` (48 px) høye. Knapper med fyll er `{spacing.button-height}` (54 px).
- Sticky bestillingsknapp: `{spacing.sticky-inset}` (16 px) fra bunn og kant på mobil, 28 px fra høyre og 22 px fra bunn på skrivebord, minst 240 px bred.
- Siste innhold har `{spacing.footer-clearance}` (112 px) luft under seg i bunnseksjonen, så den ligger over den hvilende bestillingsknappen. Skrivebord har 120 px.
- Bildeformater er fast, så siden ikke hopper (CLS ≤ 0,1, NFR-1): Forside-hovedbilde 4:3 på mobil, bildebånd 1:1 (16:9 på skrivebord), kort 16:9, Galleri-bilde 16:10, miniatyr i tjenesterad 56 × 56 px.
- Overgang til bredere oppsett ved 640 px: Forside-hero går fra stablet til to kolonner (tekst og bilde 1 : 1,3), bildebånd 3 kolonner, tjenestekort går fra 1 til 2 kolonner [ASSUMPTION: fire tjenester i 2 × 2; fire i bredden på skrivebord vurderes visuelt], bunnseksjonen fra 1 til 2 kolonner, menyen fra menyknapp til åpen liste. [ASSUMPTION: prototypen styrer dette med container-bredde 640 px; på ekte side brukes viewport-bredde 640 px.] Miniatyrer i tjenesterad skjules under 420 px.
- Galleri-rutenett: `repeat(auto-fill, minmax(250px, 1fr))` med 18 px mellomrom. Det er `auto-fill`, ikke `auto-fit`, så ett eller to bilder ikke blir strukket til full bredde.

## Elevation & Depth

Siden er flat. Dybde kommer fra tonen (off-white mot hvit, lys mot natta) og fra tynne `{colors.line}`-kanter, ikke fra skygger. Unntak, og de eneste skyggene på siden:

- **Bestillingsknappen** (sticky): `0 8px 22px rgba(28,31,38,.30)`. Skyggen og den mørke teksten er det som skiller knappen fra off-white, siden gull mot off-white bare er 2,0:1.
- **Send-knappen** i bestillingsskjemaet: samme skygge med .22 i dekning.
- **Lightbox**: dekkende mørk bakgrunn `{colors.overlay}` bak bildet, ingen skygge.

**Lysshowet** er den viktigste dybderegelen: overgangen går alltid fra lys topp til mørk bunn, aldri tilbake og aldri med mørke flater midt på siden.

| Del | Overgang |
|---|---|
| Toppen (header og hero) | 180°: `{colors.sky}` 0 % → `{colors.sky-soft}` 52 % → `{colors.background}` 100 % |
| Midten (innhold) | `{colors.background}`, med dus blå `{colors.blue}` som bånd |
| Før bunnseksjonen (dekorbånd, aria-hidden, 110 px mobil og 150 px skrivebord) | `{colors.background}` 0 % → `{colors.blue}` 34 % → `{colors.dusk}` 70 % → `{colors.night}` 100 % |
| Bunnseksjonen | `{colors.night}` |

Uten lysshow (FR-26 er Should) er dette en statisk overgang, og siden fungerer fullt ut. Lysshowet kan bare nyansere dekorlag (toppgradient, dekorbånd, bunnseksjon). Lesbar tekst ligger aldri direkte på en flate som endrer farge mens man scroller. [ASSUMPTION: lysshowet implementeres som et dekorlag der bare opacity og transform animeres, i tråd med addendum §2. Detaljene avgjøres i arkitekturen.]

## Shapes

Myke hjørner, aldri skarpe og aldri fullt runde på flater. Bare knapper, tagger og bekreftelsen er pill-formede.

- `{rounded.sm}` (8 px): skjemafelt, miniatyrer i tjenesterad, bildet i lightbox.
- `{rounded.md}` (10 px): bilder i rutenett, tagger på bilder, menyknapp.
- `{rounded.lg}` (12 px): kort (tjenestekort på Forside).
- `{rounded.xl}` (14 px): grupperte flater: tjenesterader, bestillingsskjemaets flate, faktaliste.
- `{rounded.hero-corner}` (28 px): bare nedre venstre hjørne av hero-bildet på skrivebord.
- `{rounded.full}`: bestillingsknapp, send-knapp, kontakt-send-knapp, bekreftelse, tagger, Lukk-knapp i lightbox. Stegnummer er sirkler.

Bilder følger beholderens hjørner. Ikoner (pil, hake, plusstegn, menylinjer, spill-av) er enkle streker, 1,6–2,2 px, i ink eller en tekstfarge, uten fyll. Ingen ikonbibliotek.

## Components

Visuelle spesifikasjoner. Oppførsel står i EXPERIENCE.md.

**Logo (`logo-lockup`).** Dronesymbol (drone sett ovenfra, tynne linjer, fire propellringer, gylden kameralinse i midten) til venstre. Ordmerket DIMMEN i store bokstaver med bred bokstavavstand, og «Dronefoto» mindre og grå under (FR-27, FR-28). Fire utgaver, alle som SVG:

| Utgave | Bakgrunn | Farger |
|---|---|---|
| Farge på lys | `{colors.background}` | ordmerke `{colors.ink}`, «Dronefoto» `{colors.grey}`, linse `{colors.gold}` |
| Farge på mørk | `{colors.night}` | ordmerke og drone `{colors.on-night}`, «Dronefoto» `{colors.muted-on-night}`, linse `{colors.gold}` |
| Svart på hvit | hvit | alt `{colors.mono-black}`, uten gull |
| Hvit på svart | svart | alt `{colors.mono-white}`, uten gull |

Bredde 168 px på mobil og 200 px på skrivebord i headeren, aldri smalere enn 150 px (da er «Dronefoto» fortsatt lesbart). Dronesymbolet alene (64 × 64) er favicon og profilbilde. Alternativt symbol (Q-16): gylden halvsol som synker bak en tynn horisontlinje. Valget er ikke tatt, og begge deler er tegnet i prototypen. «Dronefoto» er alltid med i logoen. Prototypen bruker systemfonten i logoen, og endelig logo tegnes om til kurver.

**Bestillingsknapp (`button-order`).** Pill, `{colors.gold}` fyll, tekst `{colors.ink}` i `{typography.button}`, høyde 54 px, skygge som i Elevation. Etikett «Bestill foto» (prototypen). Mobil: full bredde minus 16 px på hver side. Skrivebord: forankret til høyre, minst 240 px bred. Hvilestilling: nederst i bunnseksjonen, gylden mot `{colors.night}` (7,6:1). Hover: løfter 2 px (bare uten `prefers-reduced-motion`). Fokus: `{components.focus-ring-double}` (se Fokusmarkering).

**Send-knapp (`button-send`) og bekreftelse (`confirmation`).** Samme utseende som bestillingsknappen, men i bestillingsskjemaet og med skyggen på .22. Fokus: `{components.focus-ring-double}`. Etter vellykket sending erstattes den på samme sted av `confirmation`: samme gylne pill, med en hake (ink, 2,2 px strek) foran teksten «Bestilling sendt kl. HH:MM». Under sending beholder knappen sitt utseende, med teksten «Sender …» og uten hover.

**Meldingsknapp «Send melding» (`button-contact-send`).** Den tredje knappen er ikke gylden: gjennomsiktig pill med 1,5 px `{colors.on-night}`-kant og `{colors.on-night}`-tekst i bunnseksjonen, minst 48 px høy. Dette holder regelen om én gylden knapp om gangen (FR-13), og bestillingsknappen blir liggende gylden nederst. Fokus: `{components.focus-ring-on-night}`.

**Navigasjon (`navigation-link`, `navigation-toggle`).** Skrivebord: horisontal liste i `{typography.body}`, 26 px mellomrom, 2 px understrek i `{colors.ink}` ved hover og på gjeldende side. Mobil: menyknapp 48 × 48 px med 1 px `{colors.line}`-kant og `{rounded.md}`, tre streker; panelet under headeren har hver lenke som egen rad med `{colors.line}` som toppstrek, 13 px luft over og under og 17 px tekst. Logoen leder til Forside.

**Tillitslinje (`trust-line`).** Én linje under hovedteksten på Forside, `{typography.label}` i `{colors.ink}` (ikke grå, fordi den ligger på toppgradienten). Innholdene skilles med midtpunkt. Ingen stjerner, ingen ikoner.

**Tjenesterad (`service-row`).** Hvit flate (`{colors.surface}`) med 1 px `{colors.line}`-kant og `{rounded.xl}`. Hver rad er minst 84 px høy, 14 px topp/bunn og 16 px sidepolstring, rader skilt av `{colors.line}`. Fra venstre: miniatyr 56 × 56 px (`{rounded.sm}`, skjult under 420 px, utelatt hvis tjenesten ikke har bilde), tittel (`{typography.title}`) med beskrivelse under i `{typography.label}` grå, pris til høyre i `{typography.title}` med mva-linje under i `{typography.caption}` grå, og en pil i grå. Hele raden er klikkbar. Hover: bakgrunn `{colors.row-hover}`. Prototypens pris er plassholderen «kr XXX» over en mva-linje; endelig ordlyd venter på Q-1.

**Galleri-rutenett og -bilde (`gallery-grid`, `gallery-tile`).** Rutenett som i Layout. Bildet er en knapp med `{colors.blue}` som bakgrunn mens det laster, 16:10, `{rounded.md}`, `object-fit: cover`, `zoom-in`-peker. Under bildet, venstrejustert og uten flate: beskrivelse i `{typography.label}` ink, deretter tjenestenavnet som lenke i 13 px, 600, store bokstaver, 0,04em bokstavavstand, ink og understreket, deretter kreditering (`credit`). Ingen pris.

**Kreditering (`credit`).** Teksten «Foto: Dimmen Dronefoto», `{typography.caption}` (12 px) i `{colors.grey}`, ren tekst uten logo, så den leses likt høyt og på trykk (FR-28). I lightbox står den i `{colors.muted-on-night}`.

**Lightbox (`lightbox`, `lightbox-close`).** Native dialog. Bakgrunn `{colors.overlay}`. Bildet er på høyst 96 vw og 1400 px bredde og 86 vh høyde, `object-fit: contain`, `{rounded.sm}`. Lukk-knapp øverst til høyre på bildet: pill, `{colors.background}` fyll, ink tekst «Lukk» 15 px, 600, minst 44 × 44 px. Under bildet: kreditering.

**Skjemafelt (`field`, `field-on-night`).** Etikett over feltet i `{typography.label}`, grå på hvit flate og `{colors.on-night}` på natta. Feltet: 48 px høyt, 12 px polstring, `{rounded.sm}`, 1 px kant `{colors.grey}` (på natta `{colors.subtle-on-night}`), tekst 16 px. Bestillingsskjema: felt på `{colors.background}` inne i hvit flate (`order-form`: `{rounded.xl}`, 20 px polstring, 14 px mellomrom, høyst 520 px bred). Bunnseksjon: felt på `{colors.night-field}`. Plassholder er `{colors.grey}` (på natta `{colors.subtle-on-night}`) og brukes bare til eksempler, aldri som etikett. Fokus: `{components.focus-ring}` (på natta `{components.focus-ring-on-night}`). Feil: kant 2 px ink og meldingstekst under feltet i `{typography.label}`, 600, ink. I bunnseksjonen (`field-on-night`) brukes `{components.field-on-night-error}`: kant og meldingstekst i `{colors.on-night}`. Det samme gjelder meldinger om sending (sender, sendt, feilet). Meldingen er alltid tekst, ikke bare farge.

**Bunnseksjon (`footer`).** `{colors.night}` flate, `{colors.on-night}` tekst. To kolonner på skrivebord: kontaktskjema (overskrift `{typography.heading-small}`, innledning 15 px `{colors.muted-on-night}`, tre felt, «Send melding» (`button-contact-send`)) og FAQ. Nederst en linje i 13 px `{colors.subtle-on-night}` med «© 2026 Dimmen Dronefoto» og lenke til personvernerklæring. FAQ-element (`faq-item`): trekkspill (`<details>`) med 1 px `{colors.line-on-night}` som topp- og bunnstrek, 15 px luft over og under, tekst 16 px, «+» (blir «−» når åpen) i 22 px `{colors.muted-on-night}` til høyre, svar i 15 px `{colors.muted-on-night}`. Logoen i mørk utgave kan stå i bunnseksjonen der logo vises.

**Tagg (`tag`).** Liten pill på bilder (tjenestenavn på Forside-bildet): `{colors.background}` fyll, ink 12 px 600, 3 px / 9 px polstring.

**Tjenestekort (`info-card`).** På dus blå flate: `{colors.background}` kort, `{rounded.lg}`, bilde 16:9 øverst, tittel (`{typography.title}`) og beskrivelse (`{typography.body-small}`, grå) under. Har tjenesten ikke bilde, vises en `{colors.sky}`–`{colors.blue}`-flate med en spill-av-sirkel (slik prototypen gjør for Video).


**Faktaliste og profilkort (Tjenester og Om oss).** [ASSUMPTION: prototypen viser ikke disse flatene. De bruker samme språk som tjenesterad: hvit flate, 1 px `{colors.line}`-kant, `{rounded.xl}`, etikett i 14 px grå og tekst i 16 px ink; profilbildet har `{rounded.lg}`.]

**Veileder «Finn riktig tjeneste» (Could).** Bygges bare hvis det blir tid. Svaralternativer som pill-knapper med 1,5 px ink-kant; valgt alternativ har ink-fyll, `{colors.background}`-tekst og hake. Knappen i svaret er en strekknapp, aldri gull.

**Fokusmarkering.** Gjelder alt som kan få fokus, med `:focus-visible`. Ringen lages med `outline`, så den også vises i Windows' høykontrastmodus. I den doble ringen er `outline` den ytre ink-ringen, og den indre ringen er en `box-shadow` i `{colors.background}` (legges sammen med knappens skygge). Ingen beholder får klippe ringen.

| Underlag | Token | Gjelder |
|---|---|---|
| Lys, ensfarget flate (også sky og blue) | `{components.focus-ring}` | lenker, menylenker, menyknapp, tjenesterad, felt, radioknapper, «Bytt tjeneste», «Ny bestilling», FAQ på lys flate |
| Natta, ensfarget | `{components.focus-ring-on-night}` | lenker, felt, «Send melding», FAQ-`summary`, personvernlenke og lenker i bunnlinjen |
| Alt annet: gull, foto, overlay, gradient | `{components.focus-ring-double}` | de gylne knappene (bestilling og send), galleribilder, Lukk i lightbox, lenker over bilder, hopp-lenker |

Ink-ring alene brukes aldri i lightbox eller i bunnseksjonen (1,06:1 mot natta). Ligger ringen på et galleribilde i et rutenett uten luft rundt, tegnes den innover (negativ `outline-offset`).

## Do's and Don'ts

| Do | Don't |
|---|---|
| Gull bare som fyll på bestillingsknapp, send-knapp og logosymbol | Gull som tekst, lenke, overskrift, ramme eller dekor |
| Én gylden knapp synlig om gangen | To gylne flater på skjermen samtidig («Send melding» er gjennomsiktig) |
| Ink på alle lyse og blå flater, også i toppgradienten | Grå tekst på dus blå eller på `{colors.sky}` |
| Lys topp som blir mørk bunn, i én retning | Mørke flater midt på siden, eller overgangen baklengs |
| Lesbar tekst på flate bakgrunner | Tekst på flater som endrer farge under scrolling |
| Én skrift (systemfonten), to vekter | Nettfonter, serif-overskrifter, flere skriftfamilier |
| Kreditering som grå tekst: «Foto: Dimmen Dronefoto» | Logo eller vannmerke over bildene |
| Skjemafelt med synlig etikett og kant som er minst 3:1 | Kun plassholdertekst, eller kant lysere enn 3:1 |
| Feil med tykk kant og tekst, i `{colors.on-night}` på natta | Feil som bare vises med farge |
| Bilder i naturlige farger, tatt av Andreas | Filtre, dekkende lag, digital stylings som skjuler forhold ved boligen |
| Rolig bevegelse som respekterer `prefers-reduced-motion` | Støy, korn, marquee, scroll-sprett, autoplay-video eller lyd |
| Få knapper, lite tekst | Kundelogoer, Google-stjerner, tall uten kilde |
