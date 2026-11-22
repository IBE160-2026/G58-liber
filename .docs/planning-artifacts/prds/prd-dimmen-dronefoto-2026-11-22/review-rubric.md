# PRD Quality Review — Dimmen Dronefoto – nettside

*Rubric-gjennomgang mot `prd-validation-checklist.md`. Lest: `prd.md` og `addendum.md`. Kalibrert til stakes: liten nettside, ekte lansering og skoleinnlevering (IBE160, 15. desember 2026). Kontaktopplysninger utelatt bevisst (offentlig repo) er ikke meldt. Plasseringen av «Cross-Cutting NFRs» og «Constraints and Guardrails» etter §9 er kjent og ikke meldt.*

## Overall verdict

PRD-en har en ekte tese (klarhet og tillit: pris, inkludert, leveringstid, bruksrett og dekning samlet, med Andreas som navngitt person), personaer som driver beslutninger, produktspesifikke NFR-er og en ærlig ikke-mål-liste. Det som setter den i fare er at det som skal gjøre siden annerledes, innholdet på Tjenester, i all hovedsak er ubekreftet (pris er en antakelse, mva, hva som er inkludert, bruksrett og leveringstid er åpne), og at 17 åpne spørsmål ikke er sortert etter hva som blokkerer bygging, innlevering og ekte lansering. Grad etter valideringsreglene: *Fair* (ingen kritiske funn, to høye).

## Decision-readiness — adequate

Beslutninger står som beslutninger: §0 sier hvilket dokument som gjelder ved uenighet, addendum §5 lister forkastede alternativer («Be om tilbud» forkastet 2026-11-22, «Pris på forsiden: forkastet», «Leveringsløfte 72 timer» erstattet), og Open Questions er faktisk åpne (Q-1 «Stemmer 2 000 kr for alle tre tjenester, og er det inkl. eller eks. mva.?»). Det er ingen «balanserer alt»-språk.

Svakheten er at åpne spørsmål ikke har alvorlighetsgrad, eier eller frist. Q-7 (hosting), Q-11 (foretak), Q-13 (tillatelser fra Luftfartstilsynet) og Q-12 (vilkår) kan avgjøre om siden i det hele tatt kan gå i produksjon, mens Q-14 (FAQ-innhold) og Q-17 (svartid) er innholdsarbeid. Alt står i samme liste. Forkastelsene i addendum §5 oppgir også sjelden hva som ble gitt opp (f.eks. «Pris på forsiden: forkastet» uten å si at en megler må klikke seg videre for å se prisen, selv om visjonen lover «klarhet»).

### Findings
- **high** Åpne spørsmål er ikke sortert i lanseringsblokkere og resten (§8, §7 SM-1, Constraints «Frist») — 17 Q-er og 9 antakelser, uten markering av hva som må være avklart før bygging, før skoleinnlevering og før ekte lansering. «Lansert og levert i IBE160 innen 15. desember 2026 med alle Must-krav i produksjon» (SM-1) blander innlevering og produksjon, mens addendum §2 sier at «for selve skoleinnleveringen trengs ikke betalt hosting» og Q-7 sier «Må avgjøres før lansering». Q-13 («Avklare skriftlig med Luftfartstilsynet hvilke registreringer og tillatelser som kreves for å ta betalt»), Q-11 (ingen foretak/org.nr.) og Q-12 (ingen vilkår, men siden tar imot bestillinger til oppgitt pris) er reelle grønt-lys-spørsmål for en side som tar imot betalte bestillinger. Mange Must-FR-er venter dessuten på at Andreas svarer (FR-2, FR-5, FR-20, FR-23, FR-27, Q-15, Q-16), uten svardato. *Fix:* Gi hvert Q-nummer en kolonne «Blokkerer: bygging / innlevering / ekte lansering / kan vente», eier (ML eller Andreas) og dato. Del SM-1 i «innlevert i IBE160» og «live i produksjon», med egne betingelser (Q-7, Q-8, Q-11, Q-13 for sistnevnte). Foreslå en «ingen ekte bestilling tas imot før Q-11/Q-12/Q-13 er avklart»-regel hvis det er meningen.
- **medium** FR-3 gir «at bestillingen er uforpliktende» som eksempel på tillitsløfte (§4.1 FR-3) — samtidig er avbestilling, værregel og betaling/faktura åpne (Q-12), og Constraints sier at ingenting skal lovres som Andreas ikke har bekreftet. Uforpliktende kan være feil løfte. *Fix:* Fjern eksemplet eller koble det eksplisitt til Q-12-svaret.
- **medium** Ingen avklaring av hvem som har siste ord på godkjenning (§0 «slik at Andreas kan godkjenne hva som lanseres») — godkjenningene er spredt (FR-2, FR-5, FR-23, FR-27, Q-16), men det står ikke hva som skjer hvis Andreas ikke svarer før 15. desember (fall tilbake til forslag? lansere uten?). *Fix:* Én setning om fallback per godkjenning, eller en liste «lanseres med forslag hvis ikke besvart».

## Substance over theater — strong

Tre personaer (Kari, Ola, Andreas) driver hver sine beslutninger: Kari driver mobil-først og bestillingsløp, Ola driver pris- og dekningsinformasjon og forbrukerreglene, Andreas driver innholdsfil og e-postflyt. Ingen persona er pynt. Visjonen kunne ikke byttes inn i en annen PRD: den peker på at logo/anmeldelser/sosiale medier ikke finnes og at oppfølgingen skal forsvinne. Innovasjonspåstanden er jordet i research (addendum §4: ingen konkurrent oppgir alt). NFR-ene har tall (LCP ≤ 2,5 s, CLS ≤ 0,1, 360 px, WCAG 2.1 AA) og er ikke boilerplate. Ingen funn av betydning.

### Findings
- **low** Visjonens «ett enkelt løp: velg tjeneste, skriv inn adresse og ønsket dato, send» (§1) er en forenkling av FR-8, som også krever navn, e-post og telefon. Ikke feil, men «ett enkelt løp» overselger. *Fix:* «…og kontaktopplysninger».

## Strategic coherence — adequate

Tesen er klar: tillit og klarhet for en ukjent aktør, med bestillingsknappen som eneste sterke farge. Funksjonene følger tesen (Tjenester samler alt, Om oss gir ansikt, Galleri er bevis fordi anmeldelser mangler), og scope-typen (problemløsende, få sider) er konsistent. Counter-metrics finnes (SM-C1, SM-C2), og de er fornuftige.

Svakhetene: (1) Differensieringen hviler på at pris, inkludert, leveringstid, bruksrett og dekning er oppgitt, men av disse fem er bare dekningsområde og «innen 2–3 dager» bekreftet; pris er antakelse (FR-4), inkludert er Q-1, bruksrett Q-3, og FR-5 sier selv at «fritt» ikke kan brukes uten definisjon. Addendum §4 advarer også om at 2 000 kr «kan virke amatørmessig uten tydelig innhold», en risiko som ikke løftes inn i PRD-en. (2) Ingen suksessmetrikk måler tesen «oppfølgingen forsvinner»; SM-1 er en leveranse-milepæl, SM-2 en ekte bestilling innen 30 dager, SM-3 en forståelsestest. UJ-4s klimaks («slipper å ringe tilbake») har ingen måling. (3) SM-2 forutsetter trafikk, men PRD-en sier siden er «første og eneste kanal», uten sosiale medier eller anmeldelser, og sier ingenting om hvordan kunder finner siden (kun «fra en lenke»/«fra Google» i UJ-ene) eller at dette bevisst er utenfor scope.

### Findings
- **high** Tesen hviler på uavklart innhold (§1 «alt står på ett sted», §4.2 FR-4/FR-5, §8 Q-1, Q-3) — den ene tingen siden skal være best på er mest uferdig. Hvis Andreas ikke definerer inkludert og bruksrett, er Tjenester-siden ikke bedre enn konkurrentene, og FR-5 kan ikke fullføres. *Fix:* Løft Q-1, Q-2, Q-3 og Q-6 til en «Innhold som må foreligge før Tjenester kan bygges»-liste med fallback-tekst per punkt (f.eks. «Bruksrett: kun til markedsføring av den aktuelle eiendommen» som forslag Andreas kan godkjenne), og nevn prisrisikoen fra addendum §4.
- **medium** Ingen metrikk validerer tesen om redusert oppfølging (§7) — SM-1 er et leveransemål, ikke et produktmål. *Fix:* Legg til en SM som måler tesen, f.eks. andel bestillinger Andreas kan bekrefte uten oppfølgingsspørsmål, eller antall bestillinger som mangler opplysning for å kunne utføres (da kan SM-C1 knyttes til den).
- **medium** SM-2 er utenfor PRD-ens kontroll og forutsetter trafikk (§7 SM-2 «innen 30 dager etter lansering») — ingen anskaffelsesantakelse. *Fix:* Legg til én `[ASSUMPTION]` eller et ikke-mål: «Hvordan kunder finner siden (nettverk, SEO, utsendelser) er utenfor dette dokumentet», og gjør SM-2 til en observasjon, ikke en suksessterskel.
- **low** SM-3 «minst 4 av 5 … med 3–5 meglere eller bekjente» (§7) er aritmetisk uklar: med 3 deltakere er «4 av 5» umulig. *Fix:* «minst 80 % av deltakerne, minimum 4 deltakere».

## Done-ness clarity — adequate

De fleste FR-er har testbare konsekvenser med konkrete grenser (390 × 844 px uten scrolling, nøyaktig fem felt, Esc og synlig knapp lukker forstørrelse, ingen GPS i filer, «Valgt tjeneste: Video»). Det er en klar styrke. Noen FR-er mangler konsekvenser eller har bare negative betingelser, og noen formuleringer er vage.

### Findings
- **medium** FR-er uten testbare konsekvenser (§4) — FR-17 (egen bestillingsknapp på Galleri), FR-21 (Kontakt viser e-post og telefon), FR-24 (personvernerklæring: ingen innholdskrav), FR-27 (logo: «fire utgaver» uten format/filkrav) og FR-29 (klar for sosiale medier: ingen test for hva «uten omstrukturering» betyr). FR-14 og FR-16 har bare negative konsekvenser («bruker ikke tredjeparts … som setter cookies», «nevner ikke adresse») og sier ikke hva vernet faktisk skal gjøre. *Fix:* Ett testbart utsagn per FR, f.eks. FR-14 «innsending uten at honeypot-feltet er tomt eller under minimumstid avvises og når ikke Andreas», FR-24 «erklæringen sier hvem som er behandlingsansvarlig, hvilke felt som lagres, hvor lenge, og hvor».
- **medium** FR-8 «nøyaktig fem utfyllbare felt» (§4.3) strider mot egen tekst — tjenesten kan byttes fra skjemaet (FR-6, FR-8), og FR-14 forutsetter et skjult honeypot-felt. Testen kan tolkes tre veier. *Fix:* «Fem felt for kundens opplysninger, pluss tjenestevalg; skjult spamvern-felt regnes ikke».
- **medium** Leveringstid «innen 2–3 dager» (FR-5, FR-19) har ikke definert startpunkt (bestilling sendt, tidspunkt bekreftet, fotografering?) og Q-2 spør bare om arbeidsdager. Siden Andreas bekrefter tidspunkt manuelt og kan måtte vente på luftromstillatelse, er løftet ikke testbart. *Fix:* Definer «fra fotografering» eller «fra bekreftet tidspunkt», og avklar Q-2 før FR-5 godkjennes.
- **medium** FR-4 viser pris uten mva-grunnlag (§4.2 FR-4; addendum §3 «Pris») — målgruppen inkluderer forbrukere (Ola), og addendum sier at forbrukerpriser skal vises inkl. mva (prisopplysningsforskriften § 3). FR-4 har ingen konsekvens om mva, og Q-1 er den eneste referansen. *Fix:* Legg inn i FR-4: «Prisen er merket «inkl. mva» eller «eks. mva» etter svar på Q-1», og avklar om Andreas er mva-registrert (addendum: terskel 50 000 kr).
- **medium** FR-18 «anonyme» bilder er udefinert (§4.4 FR-18) — «en begrunnelse for at bildet er anonymt» kan ikke testes når et dronebilde av et hus er gjenkjennelig. *Fix:* Definer minimum (ingen synlig husnummer, skilt, personer; eller samtykke), og la begrunnelsen være «samtykke» som standard.
- **low** «Innen få minutter» (FR-12), «kort» (FR-2, FR-3, FR-20), «rolig» og «subtil» (§1, FR-26) er uten grenser; «kan skrus av» (FR-26) er ikke testet (av hvem? kontroll eller bare `prefers-reduced-motion`?). FR-13 «Knappen dekker ikke innhold på 360 px bredde» er umulig for en fastklistret knapp uten polstring. *Fix:* Tall der det går (f.eks. «innen 5 minutter»); for FR-13 «siste innhold kan scrolles fri av knappen».
- **low** Ingen krav til e-postlevering (FR-11, FR-12, SM-5) — SM-5 forventer «innboks, ikke søppelpost», men ingen krav om avsenderadresse eller domeneautentisering (SPF/DKIM). *Fix:* Ett krav til avsender, under Q-10-svaret.

## Scope honesty — adequate

Ikke-mål er konkrete og gjør reelt arbeid (§5: ingen betaling, innlogging, anmeldelser, effektstatistikk, sporingscookies), §6.2 skiller Could fra utelatelser, og antakelser er merket inline. Constraints sier eksplisitt at siden ikke later som anmeldelser finnes. Det er et heder.

Men åpen-punkt-tettheten (17 Q, 9 indekserte antakelser, 6 inline-tagger) er høy for en side som skal i produksjon og leveres, og PRD-en bruker ikke `[NOTE FOR PM]` på noe sted, til tross for reelle spenninger (se funn over om «uforpliktende» og mva). Antakelsesindeksen stemmer ikke helt med teksten (se Mechanical notes).

### Findings
- **medium** «Bestilling» uten vilkår (§4.3, §5 «Betaling på nett …», Q-12) — PRD-en tar imot betalte bestillinger, men har ingen krav til hva kunden får vite om betaling, faktura, avbestilling og værregel før hen sender (FR-19 «Out of Scope: værregel og avbestilling (avtales ved behov …)»). Dette er de-scoping som ikke er foreslått som beslutning, men som drift av det som lanseres. *Fix:* En eksplisitt konsekvens i FR-8 eller FR-10, f.eks. «Bekreftelsen sier at betaling og vilkår avtales med Andreas», og marker som `[NOTE FOR PM]` til Q-12 er besvart.
- **medium** Personvern og behandlingsansvar mangler (§4.7 FR-24, §8 Q-10/Q-11, NFR-4) — siden samler navn, telefon, e-post og adresse, men det er ingen krav om lagringstid, hvem som er behandlingsansvarlig før foretak finnes, eller databehandleravtale (addendum: «EU/EØS-lagring og databehandleravtale er ikke belagt»). Innholdskrav til erklæringen (GDPR art. 13) er «ikke undersøkt». Dette er lavt i PRD-ens egen prioritering, men en reell lanseringsrisiko. *Fix:* Gjør FR-24 testbar (se Done-ness), og knytt Q-10 og Q-11 til samme blokkerer-merking som i hovedfunnet.
- **low** «Bestilling» og «Kontakt» overlapper i hva som skjer ved utenfor-dekning (UJ-2 edge case «så han ikke bestiller forgjeves», Q-6 «hvordan adresser utenfor dekning … håndteres») — siden sier hvilke områder som dekkes, men skjemaet sjekker ikke, og det er ikke sagt eksplisitt at bestillinger utenfor dekning aksepteres og avvises manuelt. *Fix:* Ett `[NON-GOAL for MVP]`: «Ingen automatisk dekningskontroll i skjemaet».

## Downstream usability — adequate

PRD-en er ment å mate UX, arkitektur og utvikling (§0), så dimensjonen teller. Ordlisten er reell og brukes stort sett konsekvent (Bestilling, Bestillingsskjema, Innholdsfil, Galleri-bilde). Alle fire UJ-er har navngitt protagonist med kontekst. FR/UJ/SM/Q/NFR-ID-ene er sammenhengende og dupliseres ikke.

### Findings
- **medium** «Bestillingsknapp» har to betydninger og strider mot «aldri mer enn én gylden knapp» (Glossary; §4.3 FR-10, FR-13, FR-17, FR-25) — ordlisten definerer bestillingsknappen som den gylne som «følger kunden … og fører til bestillingsskjemaet», men FR-10 omtaler «bestillingsknappen i skjemaet» (sendeknappen) som blir til bekreftelse, FR-17 gir Galleriet «en egen bestillingsknapp», og FR-13 krever at maks én gylden knapp er synlig om gangen. Når skjemaet er på skjermen, er både den fastklistrede og sendeknappen synlige. *Fix:* Skill «Bestillingsknapp» (inngangen) fra «Send-knapp» (i skjemaet) i ordlisten, og si om den fastklistrede knappen skjules når skjemaet vises. FR-17 kan strykes hvis FR-13 allerede gjelder alle sider.
- **medium** Hvor bestillingsskjemaet bor, er uavklart (§6.1, FR-6, FR-10) — §6.1 lister seks sider uten «Bestilling», FR-6 sier at et trykk «fører til bestillingsskjemaet», FR-10 sier «uten ny side», og prototypen i addendum §1 viser Bestilling som egen visning. UX kan ikke vite om det er side, seksjon eller dialog. *Fix:* Si det: «Bestillingsskjemaet er en egen side / en seksjon på Forside / en dialog» (UX-beslutning kan deles som `[NOTE FOR PM]`).
- **medium** «Bekreftelse» brukes om tre ting (Glossary; UJ-1, UJ-4, FR-10, FR-12) — meldingen på siden, e-posten, og Andreas' manuelle «bekrefter tidspunktet». FR-10 må forby at tekst antyder «avtalt tidspunkt» nettopp fordi begrepene smelter sammen. *Fix:* Gi Andreas' tidsavtale et eget ord («Tidsbekreftelse») i ordlisten.
- **low** Ordlisten mangler sidenavn og «FAQ» (Forside, Tjenester, Prosess, Om oss, Kontakt), og «Tjenester» brukes både som sidenavn og som flertall av «Tjeneste». «Bildeeksempel» (FR-4) og «Galleri-bilde» (FR-2) brukes om det samme. *Fix:* Legg til sidenavnene i ordlisten og samle bildebegrepene.
- **low** FR-25, FR-27 og FR-29 mangler «Realizes UJ-x», og FR-17 likeså (§4). *Fix:* Legg til eller marker som «tverrgående».
- **low** Ordlistens «Andreas … Vises kun på Om oss» (Glossary) er i konflikt med FR-21 (Kontakt viser Andreas' e-post og telefon). *Fix:* «Presenteres kun på Om oss; kontaktopplysninger står også på Kontakt».
- **low** Åpent teknisk valg som påvirker FR-7/FR-28/NFR-1 står bare i addendum §2 («hente JSON med JavaScript … eller bygge HTML ved deploy») og ikke i §8. NFR-5 sier «statisk», men FR-11/FR-12 trenger en skjematjeneste eller funksjon. *Fix:* Ta valget inn som arkitekturspørsmål i §8 eller i overleveringen.

## Shape fit — strong

En liten, forbrukerrettet salgsside med bestillingsløp er en form der navngitte UJ-er med protagonist er bærende, og det er det PRD-en har. Rigoren er passe for en reell lansering og skoleinnlevering uten å bli selskapsmessig. Strukturen (visjon, målgruppe, funksjoner, ikke-mål, scope, metrikker, åpne spørsmål, antakelser) passer. Addendum er brukt riktig: palett, teknisk retning og regelverk ligger der, ikke i FR-ene.

### Findings
- **low** Noen FR-er er designvalg eller driftsoppgaver mer enn funksjoner (FR-25 palett, FR-27 logo, FR-29 sosiale medier, FR-28 innholdsfil); 29 FR-er er mange for seks sider. Ikke skadelig, men det fortynner de reelle bestillingsløpskravene. *Fix:* Vurder å flytte FR-25/FR-27 til UX-dokumentet eller merke dem «design».
- **medium** FR-25 sier «den vedtatte paletten» mens addendum §1 kaller paletten «forslag, ikke godkjent av Andreas» og Q-16 ber om godkjenning (§4.8 FR-25; addendum §1). Én av de to er feil. *Fix:* «Den foreslåtte paletten (addendum §1) til Andreas har godkjent (Q-16)».

## Mechanical notes

- **Assumptions Index roundtrip svikter.** Indeksen (§9) har tre punkter som ikke finnes som `[ASSUMPTION]` inline: NFR-1 (LCP/CLS), NFR-3 (WCAG 2.1 AA) og «Mobil er sannsynligvis hovedkanalen for meglere» (NFR-2 sier bare «Mobil er primær»). Seks inline-tagger (FR-2, FR-4, FR-12, §4.5, FR-22, SM-2) står alle i indeksen. Merk at NFR-ene ligger etter §9 (kjent), men tagging mangler uansett.
- **FR-2 motsier seg selv:** «Teksten leveres av Andreas `[ASSUMPTION: teksten skrives av ML og godkjennes av Andreas]`». Velg én, og lag gjerne Q-15 mer eksplisitt om forside- og Om oss-tekst.
- **ID-kontinuitet er god:** FR-1 til FR-29, UJ-1 til UJ-4, SM-1 til SM-5 (+ C1, C2), Q-1 til Q-17 og NFR-1 til NFR-7 er sammenhengende uten dubletter. Kryssreferanser som finnes (Q-3, Q-4, Q-9, Q-12, Q-15, Q-16, NFR-1, NFR-3, FR-5, FR-24, FR-26) peker riktig.
- **Q-er uten FR-referanse:** Q-1, Q-2, Q-5, Q-6, Q-7, Q-8, Q-10, Q-11, Q-13, Q-14 og Q-17 er ikke lenket fra FR-ene de påvirker (FR-4, FR-5, §4.5, FR-5/FR-8, NFR-5, FR-11/FR-14/FR-24, FR-23/FR-22, FR-3/FR-12). Lett å rette.
- **Språkblanding:** Norsk PRD med engelske strukturelle etiketter («Consequences (testable)», «Out of Scope», «Non-Users», «Counter-metrics (do not optimize)», «Key User Journeys», «Persona + context»). Velg ett språk.
- **Kontaktopplysninger** mangler bevisst (offentlig repo), og FR-21 sier «oppgitt av Andreas»; ingen merknad utover at overleveringen til bygging må si hvor de hentes fra (addendum §5 gjør dette).
- **Forventede seksjoner finnes** for stakes og produkttype; ingen mangler annet enn de kjente plasseringene av NFR-er og Constraints.

## Dimension verdicts (sammendrag)

| Dimensjon | Vurdering |
|---|---|
| Decision-readiness | adequate |
| Substance over theater | strong |
| Strategic coherence | adequate |
| Done-ness clarity | adequate |
| Scope honesty | adequate |
| Downstream usability | adequate |
| Shape fit | strong |

Funn etter alvorlighet: critical 0 · high 2 · medium 15 · low 10 (hvor «medium» også teller Shape fit-funnet om «vedtatte paletten»).
