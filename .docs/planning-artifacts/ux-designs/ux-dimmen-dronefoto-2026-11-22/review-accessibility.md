---
title: "Tilgjengelighetsreview: DESIGN.md og EXPERIENCE.md"
status: draft
created: 2026-11-22
scope: WCAG 2.1 AA (NFR-3), med målstørrelse etter WCAG 2.2 (24 px) som tillegg
reviewed:
  - DESIGN.md
  - EXPERIENCE.md
  - prd.md (NFR-3, FR-13, FR-15, FR-22, FR-25, FR-26)
---

# Tilgjengelighetsreview: Dimmen Dronefoto

## Konklusjon

**Godkjent med forbehold.** Paletten er solid: alle tekstpar som dokumentene faktisk bruker består AA, og tallene i kontrasttabellen i DESIGN.md stemmer med min egen utregning (avvik under 0,1). Ingen critical-funn. Tre high-funn må rettes før spesifikasjonen går videre til arkitektur og bygging, fordi de gjelder hovedløpet (bestilling), mørk bunnseksjon og lightbox. Resten er mangler i spesifikasjonen (ting som ikke er sagt, og som en utvikler vil gjette på), ikke feil i valgene.

| Alvorlighet | Antall |
|---|---|
| critical | 0 |
| high | 3 |
| medium | 15 |
| low | 8 |

Alvorlighet er konsekvens for brukere: critical = hindrer oppgaven for en gruppe, high = alvorlig hindring eller brudd på AA i hovedløpet, medium = merkbar hindring eller AA-risiko hvis implementert slik spesifikasjonen står, low = forbedring eller dokumentasjonshull.

## 1. Kontrastberegninger

Utregnet med WCAG 2.1-formelen (relativ luminans, `(L1+0,05)/(L2+0,05)`) i Python på tokenverdiene i DESIGN.md. Terskler: 4,5:1 normal tekst, 3:1 stor tekst (≥24 px, eller ≥18,66 px halvfet) og ikke-tekst (1.4.11). «Doc» er verdien DESIGN.md oppgir. `row-hover` `#A9BCD047` (28 % dekning) er blandet over hvit til `#E7ECF2` og over background til `#E1E5E7`. `overlay` `#1C1F26DB` (86 %) er blandet over svart (`#181B21`, best case) og over hvit (`#3C3F45`, verste case bak lightbox).

### 1a. Tekst

| # | Forgrunn | Bakgrunn | Forhold | Doc | Krav | Resultat | Brukes til |
|---|---|---|---|---|---|---|---|
| T1 | ink `#1A1A1A` | background `#F7F5F0` | 15,97 | 16,0 | 4,5 | OK | all hovedtekst |
| T2 | ink | surface `#FFFFFF` | 17,40 | – | 4,5 | OK | tjenesterad, bestillingsskjema |
| T3 | grey `#5C5C5C` | background | 6,14 | 6,1 | 4,5 | OK | undertekst, kreditering, etikett |
| T4 | grey | surface | 6,69 | 6,7 | 4,5 | OK | beskrivelse i tjenesterad, etikett |
| T5 | ink | blue `#A9BCD0` | 8,94 | 8,9 | 4,5 | OK | tjenestebånd |
| T6 | ink | sky `#C9D5E3` | 11,69 | 11,7 | 4,5 | OK | toppgradient, topp |
| T7 | ink | sky-soft `#E2E8EE` | 14,10 | – | 4,5 | OK | toppgradient, midt |
| T8 | ink | gradient-midtpunkt sky/sky-soft `#D6DEE8` | 12,82 | – | 4,5 | OK | tekst mens gradienten er «mellom» stoppene |
| T9 | **grey** | **sky** | **4,49** | 4,49 | 4,5 | **Under (0,01)** | forbudt i DESIGN.md, men se F-06 (logo, eyebrow) |
| T10 | grey | sky-soft | 5,42 | – | 4,5 | OK | ikke nevnt i doc |
| T11 | **grey** | **blue** | **3,44** | 3,4 | 4,5 | **Feiler** | forbudt i DESIGN.md |
| T12 | dusk `#5E6B7E` | sky | 3,64 | – | 4,5 | Feiler | ikke brukt som tekst, men en tekstkandidat til eyebrow |
| T13 | ink | gold `#E8A33D` | 8,07 | 8,1 | 4,5 | OK | bestilling, send, bekreftelse |
| T14 | gold | background | 1,98 | 2,0 | 4,5 | Feiler (som varslet) | aldri som tekst |
| T15 | gold | surface | 2,16 | – | – | n/a | send-knapp inne i hvit flate: kun tekst bærer |
| T16 | ink | row-hover over hvit `#E7ECF2` | 14,65 | – | 4,5 | OK | hover på tjenesterad |
| T17 | grey | row-hover over hvit | 5,63 | – | 4,5 | OK | beskrivelse og mva-linje ved hover |
| T18 | grey | row-hover over background `#E1E5E7` | 5,27 | – | 4,5 | OK | verste case for hover |
| T19 | on-night `#F7F5F0` | night `#1C1F26` | 15,14 | 15,1 | 4,5 | OK | bunntekst |
| T20 | muted-on-night `#B9BEC8` | night | 8,84 | 8,8 | 4,5 | OK | innledning, FAQ-svar, «+» |
| T21 | subtle-on-night `#9AA0AB` | night | 6,28 | 6,3 | 4,5 | OK | copyright 13 px, plassholder |
| T22 | on-night | night-field `#252932` | 13,37 | – | 4,5 | OK | tekst i felt |
| T23 | muted-on-night | night-field | 7,81 | – | 4,5 | OK | – |
| T24 | subtle-on-night | night-field | 5,54 | 5,5 | 4,5 | OK | plassholder i felt |
| T25 | muted-on-night | overlay over hvit (verste) | 5,66 | – | 4,5 | OK | kreditering i lightbox |
| T26 | muted-on-night | overlay over svart | 9,25 | – | 4,5 | OK | – |
| T27 | **ink** | **night** | **1,06** | – | 4,5 | **Feiler** | se F-01: feilmelding i bunnseksjonen er spesifisert som ink |
| T28 | **ink** | **night-field** | **1,20** | – | 4,5 | **Feiler** | se F-01 |
| T29 | grey | night / night-field | 2,47 / 2,18 | – | 4,5 | Feiler | feilbruk å unngå i bunnseksjonen |
| T30 | background `#F7F5F0` | gold | 1,98 | – | – | n/a | ring ved gull, se 1b |
| T31 | on-night | dusk `#5E6B7E` | 4,97 | – | 4,5 | OK | dekorbånd: ingen tekst, bare for sikkerhets skyld |
| T32 | ink | dusk | 3,22 | – | 4,5 | Feiler | ingen tekst skal ligge i dekorbåndet (OK så lenge det er aria-hidden og tomt) |
| T33 | ink | gradient blue→dusk midt `#8494A7` | 5,62 | – | 4,5 | OK | hvis siste innhold overlapper båndet |

### 1b. Ikke-tekst (1.4.11) og fokus (2.4.7)

| # | Element | Forgrunn | Bakgrunn | Forhold | Krav | Resultat |
|---|---|---|---|---|---|---|
| N1 | Feltkant, lys (grey, 1 px) | grey | background (felt) | 6,14 | 3 | OK |
| N2 | Feltkant mot omgivende flate (grey) | grey | surface (order-form) | 6,69 | 3 | OK |
| N3 | Feltkant i bunnseksjonen (subtle) | subtle-on-night | night-field | 5,54 | 3 | OK |
| N4 | Feltkant i bunnseksjonen mot omgivende flate | subtle-on-night | night | 6,28 | 3 | OK |
| N5 | Prototypens feltkant `#BDB8AC` | `#BDB8AC` | background / surface | 1,82 / 1,98 | 3 | Feiler (erstattet i spec, riktig) |
| N6 | Prototypens feltkant `line-on-night` | line-on-night `#3A404B` | night-field / night | 1,40 / 1,58 | 3 | Feiler (erstattet i spec, riktig) |
| N7 | Feltflate mot skjemaflate (ikke krav, kanten bærer) | background | surface | 1,09 | – | Kun kanten teller, OK |
| N8 | Kontakt-send: 1,5 px kant | on-night | night | 15,14 | 3 | OK |
| N9 | Gull-knapp mot background (flaten) | gold | background | 1,98 | 3 | Under 3, men knappen identifiseres av etiketten (ink på gold 8,07), så 1.4.11 er oppfylt; skyggen er en bonus |
| N10 | Gull-knapp mot night (hvile) | gold | night | 7,65 | 3 | OK |
| N11 | Gull-knapp mot dusk (mens den svever over bunnbåndet) | gold | dusk | 2,51 | 3 | Etikett bærer, OK |
| N12 | **Fokus, ink-ring på lys flate** | ink | background / sky / blue | 15,97 / 11,69 / 8,94 | 3 | OK |
| N13 | Fokus, dobbel ring på gull, ytre ink-ring | ink | background / sky | 15,97 / 11,69 | 3 | OK |
| N14 | Fokus, dobbel ring, indre ring (background) mot night | background | night | 15,14 | 3 | OK (den indre ringen bærer på natta) |
| N15 | Fokus, dobbel ring, ytre ink-ring mot night | ink | night | 1,06 | 3 | Usynlig alene, men dekket av den indre ringen. Mønsteret består, forutsatt at ringen er `outline` og ikke bare `box-shadow` (F-09) |
| N16 | Fokus i felt på natta (on-night-ring) | on-night | night | 15,14 | 3 | OK |
| N17 | **Fokus, ink-ring i lightbox** (hvis implementert som på lys flate) | ink | overlay over svart / hvit | 1,01 / 1,65 | 3 | **Feiler**, se F-02 |
| N18 | Lukk-knapp (background-fyll) mot overlay | background | overlay over hvit / svart | 9,69 / 15,83 | 3 | OK |
| N19 | Menyknapp 1 px line-kant | line `#DAD6CB` | sky / background | 1,02 / 1,33 | 3 | Kanten er ikke nødvendig hvis tre-strek-ikonet (ink) identifiserer knappen, men flaten kan bli usynlig for lavsynte (F-17) |
| N20 | Tjenesterad 1 px line-kant | line | surface | 1,45 | – | Dekorativ, hele raden har tekst. OK |
| N21 | FAQ-streker line-on-night | line-on-night | night | 1,58 | – | Dekorative skillelinjer. OK, «+/−» (muted, 8,84) bærer kontrollen |
| N22 | Feilkant 2 px ink på lys / på natta | ink | background / night-field | 15,97 / 1,20 | 3 | OK på lys, **feiler på natta** (F-01) |
| N23 | Stegsirkel 1,5 px ink | ink | background | 15,97 | 3 | OK |
| N24 | Plassholdertekst på lys / natta | grey / subtle | background / night-field | 6,14 / 5,54 | 4,5 | OK |
| N25 | Galleri-flate under lasting (blue mot background) | blue | background | 1,79 | – | Plassholder uten informasjon, krav gjelder ikke |
| N26 | Gull logolinse mot background | gold | background | 1,98 | – | Logo er unntatt (1.4.11 / 1.4.3), linsen bærer ingen informasjon |

Forslag til alternativ grå hvis Andreas ønsker grå også i toppgradienten: `#555555` gir 5,01:1 på sky, 6,04 på sky-soft, 6,84 på background, 7,46 på surface og 5,88 på hover-rad. Den gir fortsatt synlig hierarki mot ink (`#1A1A1A`). På blue blir den 3,83, så «aldri grå på blue» gjelder uansett.

## 2. Funn

Format: ID, alvorlighet, sted, problem, forslag.

### High

**F-01. High. Feil og statusmeldinger i bunnseksjonen er spesifisert i ink, som er usynlig på natta.**
Sted: DESIGN.md, «Skjemafelt» (`Feil: kant 2 px ink og meldingstekst ... ink`) og Do's and Don'ts; EXPERIENCE.md, State Patterns (Valideringsfeil, Sending feilet) som gjelder «Bestilling, kontakt». Ink på night er 1,06:1 og på night-field 1,20:1 (T27, T28, N22). En kontaktskjema-bruker ser da verken hvilket felt som feilet, valideringsmeldingen eller «Meldingen ble ikke sendt», og kan tro at meldingen gikk. Det rammer også alle som ikke kan oppfatte at fokus hoppet.
Forslag: legg til feilvariant for natta i DESIGN.md: kant 2 px `{colors.on-night}`, meldingstekst 14 px 600 `{colors.on-night}` (15,14:1), og la `role="alert"`-meldingen ha samme stil. Skriv «gjelder også `field-on-night`» ved feilregelen, og legg `field-on-night-error` som komponent.

**F-02. High. Fokusmarkering er bare definert for gull-knappene og feltene. Lightbox (mørk flate), lenker, FAQ-summary, galleribilder, radioknapper og hopp-lenker mangler.**
Sted: EXPERIENCE.md, State Patterns («Fokus: Synlig ring (`DESIGN.md.Components`)») og Accessibility Floor («ink på lys flate, on-night på natta»); DESIGN.md Components definerer bare ring for `button-order` og felt. Lukk-knappen i lightbox ligger på `overlay` (night, 86 %): en ink-ring gir 1,01:1 mot svart og 1,65:1 mot hvit (N17). Hvis utvikler tar «ink-ring» som standard, er fokus usynlig i lightbox (2.4.7). Det samme gjelder alt som ligger på bilder, og elementer i bunnseksjonen.
Forslag: definer ett globalt fokus-token i DESIGN.md: `:focus-visible { outline: 3px solid ink; outline-offset: 2px; }` på lys flate, `on-night` på natta, og **dobbel ring (3 px background innerst, 3 px ink ytterst) overalt der underlaget ikke er en flat farge**: Lukk i lightbox, galleribilder, tagger og alt over foto. Skriv eksplisitt at `lightbox-close` bruker `on-night`-ring eller dobbel ring. Legg til en rad om fokus for lenker, `summary`, radioknapper («Bytt tjeneste»), hopp-lenker og galleri-knapper.

**F-03. High. Statusmeldinger og fokusflytt ved sending er ikke implementerbare slik de står, og kan gi stum bekreftelse for skjermleserbrukere i hovedløpet.**
Sted: EXPERIENCE.md, Component Patterns («Send-knapp», «Bekreftelse»), State Patterns (Sender, Sendt), Accessibility Floor («Fokus flyttes til bekreftelsen»; «Bekreftelsen har `role="status"`»). Problemene: (1) en `role="status"`-region som settes inn i DOM-en sammen med innholdet blir ofte ikke annonsert; regionen må finnes tomt først. (2) Å både flytte fokus og bruke `role="status"` kan gi dobbel eller ingen opplesning. (3) `<div>` eller `<a>` uten `tabindex="-1"` kan ikke få programmatisk fokus. (4) «deaktivert» send-knapp (`disabled`) mister fokus i flere nettlesere, og «Sender …» annonseres ikke. (5) «Valgt tjeneste: Video» oppdateres uten ny innlasting uten at noe annonserer endringen. (6) Kontaktskjemaets «Melding sendt kl. HH:MM» står «i teksten under knappen» uten at `role="status"` er nevnt.
Forslag: skriv slik i EXPERIENCE.md: «Under skjemaet ligger en tom `<div role="status" aria-live="polite" aria-atomic="true">` fra sidelasting. «Sender …» og «Bestilling sendt kl. HH:MM» skrives inn i denne. I tillegg flyttes fokus til bekreftelsesboksen, som har `tabindex="-1"`; ikke bruk `role="status"` på selve den fokuserte boksen. Send-knappen bruker `aria-disabled="true"` og ikke `disabled` mens den sender. `role="alert"` for sendefeil settes inn i en region som finnes fra før, eller flytt fokus til feilboksen.» Gjør samme for kontaktskjema (status i regionen, ikke fokusflytt, siden brukeren står i bunnen) og for «Valgt tjeneste» (polite-region).

### Medium

**F-04. Medium. Faste høyder på tokens kan klippe tekst ved smal bredde, 200 % zoom og tekstavstand (1.4.4, 1.4.10, 1.4.12).**
Sted: DESIGN.md front matter: `service-row.height: 84px`, `button-order.height`/`button-send.height`/`confirmation.height: 54px`, `field.height: 48px`. Brødteksten sier «minst 84 px», men tokenet sier `height`. På 320–360 px med tittel, 14 px beskrivelse, pris og pil blir raden høyere enn 84 px, og «Bestilling sendt kl. HH:MM» med hake (omtrent 300 px bred) bryter på to linjer i en 54 px pill med `lineHeight 1.1`; med brukerens tekstavstand (linjehøyde 1,5) klippes den.
Forslag: bytt til `minHeight` for alle fire (`min-height: 84px`, `54px`, `48px`), bruk `padding` i stedet for fast høyde, og la pillen få `border-radius` 9999px med nok vertikal padding (for eksempel 12 px) slik at to linjer får plass. Test på 320 px med `line-height: 1.5; letter-spacing: .12em; word-spacing: .16em; p { margin-bottom: 2em }`.

**F-05. Medium. Lysshowet motsier regelen om stabil tekstbakgrunn og mangler kontrastgrenser.**
Sted: DESIGN.md, Elevation & Depth: «Lysshowet kan bare nyansere dekorlag (toppgradient, dekorbånd, bunnseksjon)» og to linjer senere «Lesbar tekst ligger aldri direkte på en flate som endrer farge mens man scroller». Toppgradienten og bunnseksjonen bærer tekst. Hvis lysshowet endrer toppgradienten eller bunnseksjonen i løpet av scroll, vil bakgrunn bak tekst endres.
Forslag: presiser at lysshowet bare animerer et *eget*, tekstløst, `aria-hidden` lag (pseudo-element eller dekorbånd) bak eller mellom tekstseksjoner, og at selve toppgradienten (T6–T8) og `night` (T19–T24) er faste. Hvis tekstflater likevel nyanseres: sett grenseverdier («ink ≥ 7:1 mot alle mellomtrinn i toppen, on-night ≥ 7:1 og subtle ≥ 4,5:1 mot alle mellomtrinn i bunnen») og test dem i verste stoppunkt. Dekorbåndet: ingen tekst, `aria-hidden` (er allerede spesifisert, behold).

**F-06. Medium. Grå «Dronefoto» i logoen og eyebrow-linjen ligger på toppgradienten, som DESIGN.md forbyr grått på.**
Sted: DESIGN.md Colors («Grå brukes aldri på ... toppgradienten»), Components/Logo («Dronefoto» i `{colors.grey}`, header 168/200 px) og Typography (eyebrow 13 px, farge ikke angitt). Headeren ligger i toppgradienten (`sky` 0 %), og grey på sky er 4,49:1 (T9). Logoer er unntatt 1.4.3, men FR-28 gjør «Dronefoto» til en bærende del av navnet, og teksten er liten. Eyebrow-fargen står ikke noe sted, og prototypen bruker sannsynligvis grått; dusk gir bare 3,64:1 på sky (T12).
Forslag: (a) bestem at «Dronefoto» i den lyse logoutgaven er `#555555` (5,01:1 på sky, 6,84:1 på background) eller ink, og beskriv at logoen på `sky` bruker denne varianten. Alternativt gjør `grey` `#555555` globalt. (b) Skriv «eyebrow: `{colors.ink}`» i DESIGN.md. (c) Legg til «hero-ingress» (leadavsnittet under overskriften) i listen av tekst som er ink på toppgradient.

**F-07. Medium. Lenkestil i løpende tekst og i bunnseksjonen er ikke definert, og ink-lenker i ink-tekst skilles ikke av farge (1.4.1).**
Sted: DESIGN.md Colors og Components. Eneste definerte lenke er tjenestenavnet under galleribilder (understreket). EXPERIENCE.md bruker «med lenker» i feilmeldinger («Ring eller send e-post»), «Bestilling krever JavaScript», personvernlenke ved skjemaene, «Ny bestilling», «Bytt tjeneste», telefon/e-post på Kontakt. Gull er forbudt som lenkefarge, og ink mot ink er 1,0:1.
Forslag: legg til komponent `link`: ink, understreket (`text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px`), 2 px ved hover og fokus; på natta `on-night` understreket (15,14:1). Skriv at understreking aldri fjernes i løpende tekst, og at hjelpelenker i bunnlinjen (13 px, subtle, T21) også er understreket.

**F-08. Medium. Hopp-lenker er nevnt, men uten utseende, mål og DOM-plassering (2.4.1).**
Sted: EXPERIENCE.md, Interaction Primitives («Tastatur») og Accessibility Floor. «Hopp til innhold» og «Hopp til bestilling»: ingen spesifikasjon for synlighet ved fokus, kontrast, mål, eller hva «bestilling» peker på på sider uten skjema (bestillingsknappen eller `/bestill`). Bestillingsknappen «står i DOM-en rett etter innholdet og før bunnseksjonen»: hvis den står utenfor `<main>` og `<footer>` ligger den utenfor alle landemerker.
Forslag: «Hopp-lenker er første fokuserbare elementer, skjult utenfor skjermen til de får fokus, og vises da øverst til venstre med `background`-fyll, ink-tekst, 3 px dobbel ring, minst 48 px høy. «Hopp til innhold» går til `<main id="innhold" tabindex="-1">`. «Hopp til bestilling» går til bestillingsknappen (`#bestill-knapp`) på sider med knappen, og til skjemaets første felt på `/bestill`.» Plasser bestillingsknappen inne i `<main>` (siste barn) eller i en `<aside aria-label="Bestill">`.

**F-09. Medium. «Dobbel ring» er sannsynligvis tenkt som `box-shadow`, som forsvinner i Windows høykontrast (forced-colors) og kan klippes av overflow.**
Sted: DESIGN.md, Bestillingsknapp («Fokus: dobbel ring, innerst 3 px background, ytterst 3 px ink»), EXPERIENCE.md State Patterns («Fokus»).
Forslag: spesifiser `outline: 3px solid ink; outline-offset: 3px` som ytre ring og `box-shadow: 0 0 0 3px background` som indre (outline følger systemfarge i forced-colors-modus), og legg til `@media (forced-colors: active) { * { outline-color: Highlight } }` og `border: 1px solid ButtonText` på gull-knappene, slik at knappeflaten ikke forsvinner. Bruk `:focus-visible`, men la tekstfelt alltid få ring ved fokus.

**F-10. Medium. Skjemaene mangler sikre krav til obligatorisk markering, native validering, feiloppsummering, radiogruppe og autofyll.**
Sted: EXPERIENCE.md, Component Patterns («Skjemafelt», «Valgt tjeneste»), Accessibility Floor.
Hull:
- Alle fem felt er påkrevde, men ingen tekst sier det (3.3.2). Legg til «Alle felt må fylles ut» over skjemaet (og `required`/`aria-required` på feltene).
- Native valideringsbobler må slås av (`novalidate`) siden egne meldinger brukes; skriv det.
- Feil: bare første felt får fokus. Legg til en kort oppsummering over skjemaet («2 felt må rettes: Adresse, E-post», med lenker til feltene, `role="alert"`) eller la meldingene stå i en felles polite-region. Meldingene bør starte med «Feil:» for skjermleser og for dem som ikke ser forskjellen mellom 1 px og 2 px kant (se F-18).
- «Bytt tjeneste» er en knapp: trenger `aria-expanded` og `aria-controls`, radiogruppen trenger `<fieldset>` med `<legend>`, og fokus går til valgt radio ved åpning og tilbake til knappen etter valg.
- Autofyll er bare en [ASSUMPTION] og gjelder bare bestillingsskjemaet. Gjør det til krav (1.3.5): `autocomplete="name"`, `"email"`, `"tel"` på bestilling **og** kontaktskjema; adresse `off` er riktig siden det er eiendommens adresse, men bruk `autocomplete="off"` kun der, og ikke `name="address"`.
- Dato: skriv hva som skjer hvis nettleseren ikke har datovelger (Safari-eldre, Firefox desktop viser egen velger): legg til format «dd.mm.åååå» i hjelpeteksten og parse tekst.

**F-11. Medium. Alternativ tekst, logo og lightbox mangler tilgjengelige navn.**
Sted: EXPERIENCE.md Accessibility Floor (alt-regler) og Lightbox; DESIGN.md Logo.
Hull:
- Logoen (SVG, ordmerket «tegnes om til kurver») har ingen spesifisert tilgjengelig tekst. Forslag: `<a href="/" aria-label="Dimmen Dronefoto, til forsiden"><svg role="img" aria-label="Dimmen Dronefoto">…</svg></a>` (ikke begge hvis lenken allerede har navn: bruk `aria-hidden` på SVG-en og navn på lenken). Utelat bokstavene fra navnet hvis de er kurver, bruk tekst.
- Galleri-bildeknappen: bildets `alt` blir knappens navn. Legg til skjult tekst eller `aria-label` «Forstørr bilde: <alt>» slik at handlingen er tydelig.
- Lightbox: `<dialog aria-labelledby>` eller `aria-label="Forstørret bilde"`, og bildet gjentar samme `alt`. Skriv at bakgrunnen er `inert` (følger med `showModal()`), og at siden ikke scroller bak (`body { overflow: hidden }` eller `:has(dialog[open])`).
- Spill-av-sirkelen på kort uten bilde er dekor, men antyder en video som ikke finnes: `aria-hidden="true"` og vurder å fjerne den (se F-20).
- Forside-hovedbilde og bildebånd: avgjør om `alt` er beskrivende eller tom (dekor); tagg på bilde («Boligfoto») gjentar tjenestenavn, så bildets `alt` skal ikke gjenta det.
- Bildefeil: «blå flate beholdes og alternativ tekst står» krever at `alt`-teksten vises i ink (ikke arvet grå på blue = 3,44:1). Legg til `color: ink` på `img`-beholderen.

**F-12. Medium. Sticky knapp kan dekke for mye på lav viewport (landskap, 200–400 % zoom, tastatur oppe) og dekke felt i bunnseksjonen.**
Sted: DESIGN.md Layout («sticky-inset 16 px, 54 px høy», skrivebord minst 240 px bred, 28/22 px), EXPERIENCE.md Interaction Primitives. Knappen tar 70 px på mobil og 76 px på skrivebord. På 360 px høyt vindu (mobil i landskap, eller 200 % zoom på 720p) er det 19–21 % av høyden, på 256 px (400 % zoom) 27–30 %. På mobil med skjermtastatur kan en fast knapp ligge over kontaktfeltene i bunnen (Android skalerer viewporten, iOS ikke). Dessuten ligger den på 640–720 px bredde (200 % zoom på laptop) i høyre halvdel og kan skjule innhold ved siden av.
Forslag: (a) behold `scroll-padding-bottom: 88px` (dekker 70 px + luft), men skriv også `scroll-padding-bottom: 96px` for skrivebord (76 + luft). (b) `@media (max-height: 480px) { sticky-knappen blir `position: static` og ligger etter innholdet, eller krymper til 48 px }`. (c) Skjul knappen mens et felt i bunnseksjonen har fokus (`:has(footer :focus-within)`) eller når `visualViewport.height < 400`. (d) Test eksplisitt: 360×640, 320×256, 640×360 og med skjermtastatur på kontaktskjemaet. Skriv testen inn som akseptansekriterium under FR-13 i arkitektur eller testplan.

**F-13. Medium. Trykkflater under 24 px: tjenestenavn-lenken (13 px), personvernlenken (13 px), «Ny bestilling», «Bytt tjeneste», radioknapper og desktop-menylenker mangler størrelsesregel.**
Sted: DESIGN.md Layout («Trykkflater er minst 48 px»), Components (tjenestenavn: 13 px, 600, linjehøyde 1,5 gir cirka 19,5 px høyde; copyright og personvernlenke 13 px), EXPERIENCE.md Accessibility Floor («Trykkflater er minst 48 × 48 px»). Regelen står for knapper og felt, men inline tekstlenker, «Bytt tjeneste» og «Ny bestilling» får ingen minstestørrelse, og radioknappene (native 13 px) trenger en 48 px høy etikett som er klikkbar. WCAG 2.2 (2.5.8) krever minst 24 × 24 px (med unntak for lenker i løpende tekst og for avstand); 44–48 px er målet.
Forslag: skriv «alle selvstendige lenker og knapper har minst 44 px høyde via `padding` (usynlig om nødvendig), og minst 24 px mellomrom til neste mål; tjenestenavn-lenken får `padding-block: 12px`». Radioknapper: hele etiketten er klikkbar, min-høyde 48 px, ikon 24 px. Desktop-menylenker: `padding-block: 10px` (til 44 px). Personvernlenke i bunnlinjen: `padding-block: 12px` og mellomrom til neste lenke.

**F-14. Medium. Sidetittel, overskriftsnivåer og zoom er ikke spesifisert (2.4.2, 1.3.1, 1.4.4).**
Sted: EXPERIENCE.md Accessibility Floor.
Hull: (a) `<title>` per side (for eksempel «Tjenester – Dimmen Dronefoto»), og at tittelen endres i bestillingsvisningen etter sending ikke er nødvendig, men at `/bestill?service=…` har samme tittel. (b) Overskriftsnivå er bundet til visuell størrelse i typografi-tabellen: «heading-small» (20 px, «Kontakt», «Ofte stilte spørsmål» i bunnseksjonen) og «title» (18 px, tjenestenavn) må ha riktig nivå uavhengig av størrelse: skriv `h2` for bunnseksjonens overskrifter og `h3` for tjenestenavn/kort, og at siden ikke hopper over nivå. På Kontakt-siden finnes både sidens `h1 Kontakt` og bunnseksjonens `h2 Kontakt`; gi bunnseksjonens overskrift navnet «Send en melding». (c) Skriv `<meta name="viewport" content="width=device-width, initial-scale=1">` uten `maximum-scale` eller `user-scalable=no`. (d) All tekst er i px: bruk `rem` (16 px = 1 rem) slik at bruker-innstilt skriftstørrelse følger med (1.4.4 / 1.4.12 på mobilnettlesere med «stor tekst»).

**F-15. Medium. Lightbox: manglende detaljer som gir feil fokusoppførsel eller tomt stengemål.**
Sted: EXPERIENCE.md, Component Patterns («Lightbox») og Interaction Primitives.
Hull: (a) «Fokus flyttes til ‹Lukk› ved åpning»: native `showModal()` setter fokus på første fokuserbare element, men bare hvis ingenting annet i dialogen er fokuserbart. Skriv `autofocus` på Lukk. (b) «Trykk på mørk bakgrunn lukker»: krever klikk-håndtering på `dialog` selv med `padding: 0` slik at bilde og Lukk ikke utløser det; skriv at Esc og Lukk er de tastaturvennlige veiene (bakgrunnsklikk er bonus). (c) Fokus tilbake til bildet gjøres automatisk av nettleseren bare hvis utløseren fortsatt finnes; skriv det som test. (d) «fokusfelle følger med»: native `dialog` gjør resten av siden `inert`, men Tab kan gå til nettleserens UI; det er akseptabelt, men ikke kalt fokusfelle i testplanen. (e) Ingen forrige/neste i v1 er greit.

**F-16. Medium. Manglende kontrastpar i DESIGN.md-tabellen, slik at kravet i FR-25 («alle par») ikke er dokumentert.**
Sted: DESIGN.md Colors, kontrasttabellen. Mangler: ink på surface (17,4), ink og grey på row-hover (T16–T18), ink på sky-soft (14,1), grey på sky-soft (5,4), kreditering i lightbox (5,7–9,3), on-night/muted/subtle mot night-field (13,4/7,8/5,5), fokusringer (N12–N17), feltkanter (N1–N4), kontakt-send-kant (N8), tagg (ink på background 16,0), feilfarger på natta (F-01), «+/−» på night (8,8).
Forslag: legg til tabellrader fra seksjon 1 her, og skriv «ikke-tekst ≥ 3:1» som egen kolonne.

**F-17. Medium. Menyknappen har bare 1 px `line`-kant (1,02–1,33:1) som eneste markering av trykkflaten på toppgradienten.**
Sted: DESIGN.md, Navigasjon (`navigation-toggle`: transparent bakgrunn, 1 px `{colors.line}`). Tre-strek-ikonet (ink) identifiserer knappen, så 1.4.11 er oppfylt, men for lavsynte er trykkflaten usynlig, og «Meny» står ikke som tekst.
Forslag: vis teksten «Meny» ved siden av ikonet (får også label-in-name), eller gi knappen `background: surface` og `border: 1px solid grey` (6,1:1).

**F-18. Medium. Feilvisningen skiller 1 px grey-kant og 2 px ink-kant bare med tykkelse og mørkhet (2,6:1 mellom grey og ink), uten ikon eller «Feil»-ord.**
Sted: DESIGN.md Colors («Feil markeres uten egen feilfarge») og Skjemafelt. Meldingsteksten er der, så 1.4.1 er oppfylt, men for lavsynte som ikke finner meldingen under feltet (zoom, skjermforstørrer) er signalet svakt.
Forslag: la meldingen starte med «Feil: » (som dokumentene allerede gjør implisitt) og legg til et enkelt ink-ikon (utropstegn i sirkel, 16 px, `aria-hidden`) foran meldingen. Behold 2 px kant. Hvis Andreas godkjenner en feilfarge i Q-16, kommer den i tillegg til tekst og ikon, ikke i stedet.

### Low

**F-19. Low. Kreditering på 12 px grå (6,14:1) består, men er den minste teksten og ligger rett under hvert bilde.**
Sted: DESIGN.md credit, Typography («ingen tekst under 12 px»).
Forslag: 13 px (samme som eyebrow og bunnlinje), og skriv at kreditering på blå eller toppgradient er ink (ikke grey). Legg til test av 200 % tekstforstørring. Samme gjelder mva-linjen under pris (12 px).

**F-20. Low. Spill-av-sirkelen på «Video» uten bilde antyder en avspillbar video, selv om siden ikke har noen (FR-26: ingen video som starter selv).**
Sted: DESIGN.md Tjenestekort, EXPERIENCE.md State Patterns («Tjeneste uten bilde»).
Forslag: bruk et nøytralt kamera- eller filmrull-ikon, eller ingen ikon, og marker som `aria-hidden="true"`.

**F-21. Low. Honeypot og autofyll kan krasje (2.1-uavhengig, men påvirker hjelpemidler).**
Sted: EXPERIENCE.md, Skjemafelt («skjult honeypot ... utenfor tabulatorrekkefølgen og skjult for skjermleser») og åpent punkt 8.
Forslag: bruk `tabindex="-1"`, `aria-hidden="true"` på feltets innpakning, `autocomplete="off"`, og et navn som ikke ligner skjemafelt («website»). Tidsjekken må godta bestillinger sendt innen 3 sekunder (autofyll), ellers avvises brukere som bruker autofyll eller assisterende teknologi.

**F-22. Low. Gull-knapp mot background (1,98:1) holdes på plass av skygge og etikett.**
Sted: DESIGN.md Elevation («Skyggen og den mørke teksten er det som skiller knappen»). Passer 1.4.11 via etikett (8,07:1). Ingen endring nødvendig, men dokumenter at skyggen ikke er et tilgjengelighetskrav og ikke skal fjernes av forenkling i høykontrast; legg `border: 1px solid ink` i `forced-colors` (se F-09).

**F-23. Low. `row-hover` er et 8-sifret hex-token (`#A9BCD047`); kontrasten avhenger av underlaget.**
Sted: DESIGN.md front matter. Verste tilfelle ink 13,7:1 og grey 5,27:1 (T16–T18), så trygt. Skriv i prosa at hover ikke endrer teksten.

**F-24. Low. FAQ med `<details>` skal beholde nativ semantikk.**
Sted: DESIGN.md faq-item («+» blir «−» når åpen), EXPERIENCE.md FAQ-element. Skjult standardmarkør (`list-style: none`) ødelegger rollen i noen Safari/VoiceOver-kombinasjoner; «+/−» lages med `::after` og er `aria-hidden` (ikke leses). Skriv at `summary` er 48 px høy og at hele raden er klikkbar.

**F-25. Low. Orientering og preferanser er ikke nevnt (1.3.4).**
Sted: EXPERIENCE.md Responsive. Skriv at siden ikke låser orientering, og at `prefers-reduced-motion` er den eneste bevegelsesbryteren i v1 (se åpent punkt 2).

**F-26. Low. Lysshowets «kan slås av» (FR-26) er løst bare via `prefers-reduced-motion`.**
Sted: EXPERIENCE.md Interaction Primitives og åpent punkt 2. For AA er dette tilstrekkelig (ingen autostart-animasjon over 5 s, og effekten er scroll-styrt), men FR-26 sier «kunden kan slå den av». Anbefaling: behold OS-innstillingen som eneste bryter i v1, og skriv eksplisitt i PRD-oppfølgingen at dette tilfredsstiller «kan slå av». En synlig bryter ville kreve lagring av valget (cookies er utelukket, NFR-4), så avstå i v1.

## 3. Sjekk mot WCAG 2.1 AA, sammenfatning

| Område | Status | Merknad |
|---|---|---|
| 1.4.3 Kontrast (tekst) | Bestått for definerte par; hull i feilvisning på natta (F-01) og logo/eyebrow (F-06) | |
| 1.4.11 Ikke-tekst | Bestått (feltkanter 6,1:1, 5,5:1; fokus dobbel ring) | Lightbox-fokus (F-02) |
| 1.4.1 Ikke bare farge | Bestått i hovedtrekk (feil = kant + tekst) | Lenker i tekst (F-07), feilsignal (F-18) |
| 1.4.4 / 1.4.10 / 1.4.12 | Risiko | Faste høyder (F-04), sticky knapp (F-12), px-størrelser (F-14) |
| 2.1.1 / 2.1.2 Tastatur | Bestått | Radioknapp-piltaster, `dialog`, `details` er native |
| 2.4.1 Hopp over blokker | Delvis | F-08 |
| 2.4.2 Sidetittel | Mangler | F-14 |
| 2.4.3 Fokusrekkefølge | Bestått | Bestillingsknapp før bunnseksjon er riktig valg |
| 2.4.6 Overskrifter og etiketter | Delvis | F-14 |
| 2.4.7 Synlig fokus | Delvis | F-02, F-09 |
| 1.3.1 / 4.1.2 | Delvis | Radiogruppe, navn på logo, galleriknapp, dialog (F-10, F-11) |
| 1.3.5 Formål med inndata | Delvis | F-10 |
| 3.3.1 / 3.3.2 / 3.3.3 | Delvis | Obligatorisk-markering og oppsummering (F-10), feil på natta (F-01) |
| 4.1.3 Statusmeldinger | Risiko | F-03 |
| 2.3.1 / 2.2.2 Bevegelse | Bestått | `prefers-reduced-motion` er dekket; scroll-styrt, ingen autospill |
| 2.5.x Pekerinndata | Bestått med forbehold | 48 px knapper OK, inline lenker (F-13) |
| 3.1.1 Språk | Bestått | `lang="nb"` |
| 1.1.1 Ikke-tekstinnhold | Delvis | F-11 |

## 4. Prioritert rettelsesliste

1. F-01: feilvariant for natta (on-night).
2. F-02: globalt fokus-token, lightbox og alt som ligger på bilder.
3. F-03: tom live-region fra start, `aria-disabled` i stedet for `disabled`, fokus på `tabindex="-1"`.
4. F-04: `min-height` i stedet for `height`.
5. F-06 og F-07: logo/eyebrow på toppgradient og lenkestil.
6. F-05, F-08, F-09, F-10, F-11, F-12: resten av medium.
7. Low-funn samles i en rettingsrunde sammen med Q-16.

## 5. Metode

Kontrast regnet med WCAG 2.1-formelen i Python (`python -I`), tokenverdier fra DESIGN.md front matter. Semitransparente tokens (`row-hover`, `overlay`) er blandet mot hver mulig bakgrunn og verste tilfelle er oppgitt. Skript: scratchpad (`contrast.py`, `extra.py`). Dokumentene er lest som spesifikasjon; ingen kjørbar side ble testet, så funn om skjermleseratferd (F-03, F-15, F-24) bør verifiseres med NVDA, VoiceOver og TalkBack når siden er bygget.
