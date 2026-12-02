---
title: "Review: UX-spesifikasjon mot PRD"
created: 2026-12-01
kilder: prd.md og addendum.md (2026-12-01), DESIGN.md, EXPERIENCE.md, .working/design-1/
---

# Review: UX-spesifikasjon mot PRD

## Samlet vurdering

**Ikke i samsvar ennå.** Hovedløpet (bestillingsknapp → `/bestill` → fem felt → «Bestilling sendt kl. HH:MM»), skjematilstandene, tilgjengeligheten og paletten er godt dekket og stemmer med PRD-en. Men spesifikasjonen har flere rester fra eldre PRD-versjoner som nå motsier PRD-en:

- **Pris på forsiden:** DESIGN.md sier «Priser rett på forsiden» (Do) og «Se priser» i hovedbildet, og skissen har en prisliste på forsiden. FR-2 forbyr priser på forsiden. EXPERIENCE.md Flow 2 sier riktig «ingen pris her», så de to filene er også uenige seg imellom.
- **Tjenestesider (FR-31)** mangler i informasjonsarkitekturen. Tjenesterader lenker rett til `/bestill`, tjenestenavn i Galleri lenker til Tjenester, og forsiden lenker ikke til fire tjenestesider.
- **Mva og innhold:** spesifikasjonen venter fortsatt på Q-1 («ingen pris før svaret», «inkl. mva», «alle bildene, redigert»). PRD-en har avklart Q-1: «Ingen mva. i tillegg», og siden skal ikke skrive noe om redigering.
- **Bevegelse:** FR-35 (parallakse) er motsagt («ingen parallakse»), og FR-34 (drone i logo og meny) og FR-37 (landingslys) mangler.
- **Forsideinnhold:** «Bilder tatt av Andreas» står på forsiden i skissen, i strid med FR-2/FR-20.

Tellinger (35 krav vurdert): **dekket 18 · delvis 9 · mangler 4 · motsagt 4.** Funn: **kritisk 2 · høy 6 · middels 6 · lav 4.**

| Krav | Status | Sted | Merknad |
|---|---|---|---|
| FR-1 Forklaring og knapp uten scroll | dekket | EXP Flow 1 steg 1; Voice and Tone | Ordlyden «tar bildene med egen drone og sender dem» er med |
| FR-2 Selskapsbeskrivelse, ≥3 bilder, ingen pris, ingen Andreas | **motsagt** | DESIGN Do's and Don'ts («Priser rett på forsiden»), DESIGN Hovedbilde («Se priser»), EXP skissetabell («prisliste»); skisse forside.html l. 49–62, 75 | Pris og «Bilder tatt av Andreas» på forsiden. Lenker til fire tjenestesider mangler. EXP Flow 2 sier riktig «ingen pris» |
| FR-3 Tillitslinje | dekket | EXP Eksempeltekster, Tillitslinje; DESIGN Hovedbilde | Ingen stjerner, ingen «uforpliktende» |
| FR-4 Tjenester med pris | **motsagt** | EXP Tjenesterad («Ingen pris ved rader uten avklart mva (Q-1)»), Faktaliste, Åpne punkter 3, Inspirasjon («privatpersoner ser pris inkl. mva»), Anti-mønstre («merkes inkl. eller eks. mva») | PRD: Q-1 avklart, «Ingen mva. i tillegg», ikke «inkl./eks. mva». DESIGN Tjenesteseksjon er riktig |
| FR-5 Inkludert, levering, bruksrett, dekning | delvis / **motsagt** | EXP Faktaliste | «Inkludert: alle bildene, redigert» er i strid med FR-5 (ingen omtale av redigering). Mangler «Eks. 10–20 bilder» for Boligfoto og «innhold avtales på forhånd» for Video. Én felles liste for alle fire passer dårlig når innholdet skiller seg |
| FR-6 Forhåndsvalgt bestilling | delvis | EXP Tjenesterad, Forhåndsvalg | PRD: trykk på tjeneste åpner *tjenestesiden*, derfra bestilling. Spec går direkte til `/bestill` |
| FR-7 Strukturert data | dekket | EXP IA (usynlig) | Ingen UX-flate trengs |
| FR-31 Egen side per tjeneste | **mangler** | EXP IA (ikke i tabellen); skissetabell sier «ikke tegnet» | Ingen rad, sti, mal, navigasjon eller lenker til de tre andre tjenestene |
| FR-8 Fem felt + tjenestevalg | dekket | EXP Skjemafelt, Tjenestevalg | |
| FR-9 Validering | dekket | EXP State Patterns, feiltekster | Serverkontroll er arkitektur |
| FR-10 Bekreftelse på siden | dekket | EXP Send-knapp, Bekreftelse, State «Sendt» | «Ny bestilling» er tillegg (antakelse) |
| FR-11 Bestilling til Andreas | dekket | EXP IA, Flow 4 | |
| FR-12 Bekreftelse til kunden | dekket | EXP IA | Innhold i e-posten ikke spesifisert, greit |
| FR-13 Bestillingsknapp følger med | dekket | EXP Bestillingsknapp, Interaction; DESIGN order-dock | Én fylt knapp. NB: forsiden har «Bestill tjeneste» i hovedbilde + toppfelt/dock + avslutningsbånd, så to fylte knapper kan være synlige samtidig (se funn) |
| FR-14 Spamvern | delvis | EXP Skjemafelt, Åpne punkter 6 | Ikke tegnet i skissen |
| FR-36 Lagring | dekket | (ikke UX) | Feilvisning dekket via FR-10/FR-22 |
| FR-15 Rutenett og forstørrelse | dekket | EXP Lightbox | Åpne punkter 8 («forrige/neste antatt utelatt») motsier Lightbox-raden og DESIGN, som har forrige/neste |
| FR-16 Beskrivelse og tjenestenavn | delvis | EXP Galleri-rutenett, Flow 3 | Tjenestenavn lenker til *Tjenester*; PRD krever lenke til *tjenestesiden* |
| FR-17 Bestillingsknapp på Galleri | dekket | EXP Galleri-rutenett | |
| FR-18 Trygge bilder | dekket | EXP Accessibility (alt), Galleri | Samtykke er utenfor UX |
| FR-20 Om oss | dekket | EXP Profilkort; DESIGN Om oss | |
| FR-21 Kontakt | delvis | EXP IA Kontakt | Mangler dekningsområde og «svar innen 24 timer» i formålet. Skissen lar «Kontakt» peke til bunnseksjonen og har ingen Kontakt-side |
| FR-22 Kontaktskjema i bunnseksjon | dekket | EXP Kontaktskjema; DESIGN Bunnseksjon | Telefonlenke i bunnseksjonen er ikke nevnt eksplisitt |
| FR-23 FAQ | delvis | EXP FAQ-element | Avbestilling/flytting uten frist er ikke nevnt. Eksempelsvar bruker «vi», i strid med egen pronomenregel |
| FR-24 Personvernerklæring | dekket | EXP IA, Kontaktskjema; DESIGN Bunnseksjon | Lenke ved bestillingsskjemaet bør nevnes eksplisitt |
| FR-25 Mørk palett, én aksent, ingen fargevelger | dekket | DESIGN Colors | Åpne punkter 4 i EXP («Andreas godkjenner paletten og velger dronesymbol eller sol», «Siden har ingen feilfarge») er utdatert og motsier DESIGN (`error`) |
| FR-26 Lysshow utgått | dekket | EXP Interaction | |
| FR-27 Logo | delvis | DESIGN Shapes, Toppfelt | Fire utgaver og 150 px-krav ikke nevnt |
| FR-28 Navn og kreditering | dekket | EXP Voice, Kreditering | |
| FR-29 Innholdsfil | dekket | EXP Tjenesterad | |
| FR-30 Sosiale lenker | dekket | EXP IA Bunnseksjon | |
| FR-32 Husfilm | dekket | EXP Interaction; DESIGN Hovedbilde | |
| FR-33 Droneovergang | dekket | EXP Interaction; DESIGN page-transition | 0,4 s stemmer |
| FR-34 Drone i logo og meny | **mangler** | DESIGN Toppfelt (bare «strek på 2 px») | Ingen propellsnurr på logo, ingen kort/langt trykk, ingen menydrone |
| FR-35 Myke scrolleeffekter | **motsagt** | EXP Interaction «Scroll» («ingen parallakse») | Innglidning er dekket; parallakse på toppbildet er motsagt |
| FR-37 Landingslys | **mangler** | — | Ikke nevnt i noen av filene eller i skissen |
| NFR-1 Ytelse | dekket | EXP Bilde laster; DESIGN Layout (faste formater), Typography | |
| NFR-2 Mobil og nettlesere | dekket | EXP Responsive | DESIGN bruker 600/900/1000 px, EXP 420/640 px; brytepunktene er uenige |
| NFR-3 Tilgjengelighet | dekket | EXP Accessibility Floor; DESIGN kontrasttabell | Forbilledlig |
| NFR-4 Cookies | delvis | EXP Foundation, Droneovergang-notat | `sessionStorage` i skissen er flagget for arkitektur |
| NFR-8 Tone | delvis | EXP Voice and Tone | «vi» i FAQ-eksempel; «Store tall» (`fact`) på forsiden og Om oss grenser mot effektpreg; «Dine bilder» er ikke et tall |
| Ordliste (§3) | delvis | EXP/DESIGN gjennomgående | «Bestill tjeneste» og «Send bestilling» stemmer. «Bestill …» i prisboks er riktig (uten fyll?) — ikke sagt at den er uten fyll. «Lightbox»/«Lysboks» og «tjenesterad»/«prisrad» brukes om hverandre; PRD-begrepet «Tjenesteside» mangler |

## Funn

- **[kritisk]** Pris på forsiden motsier FR-2 («Forsiden viser ingen priser») og addendum §5 («Pris på forsiden: forkastet»). DESIGN.md har «Priser rett på forsiden» som Do, hovedbildet har «Se priser», EXP-skissetabellen viser «prisliste», og skissen har priser i flere seksjoner. *Retting:* fjern Do-raden (erstatt med «Pris samlet under Tjenester og på tjenestesidene»), bytt «Se priser» til «Se tjenester», ta prislisten ut av forsiden i skissen eller merk den som avvik i skissetabellen.
- **[kritisk]** Tjenestesider (FR-31) mangler i informasjonsarkitekturen, og flyten FR-6/FR-16 går utenom dem. *Retting:* legg til rad «Tjenesteside `/tjenester/<tjeneste>`» (navn, beskrivelse, pris, bilde, FR-5-fakta, bestillingslenke uten fyll, lenker til de tre andre og tilbake), la tjenesterader og tjenestenavn i Galleri lenke dit, og oppdater Flow 2 og Flow 3.
- **[høy]** Mva-tekst er utdatert: «Ingen pris ved rader uten avklart mva (Q-1)», Åpne punkter 3, «privatpersoner ser pris inkl. mva» og «merkes inkl. eller eks. mva» motsier FR-4 («Ingen mva. i tillegg», ikke «inkl./eks. mva»). *Retting:* skriv om til FR-4-ordlyden og fjern åpent punkt 3.
- **[høy]** Faktalisten sier «alle bildene, redigert», som FR-5 uttrykkelig har erstattet. Den mangler «Eks. 10–20 bilder» (Boligfoto) og «avtales på forhånd» (Video). *Retting:* fjern redigering, gjør faktalisten per tjeneste fra Innholdsfilen.
- **[høy]** FR-37 landingslys mangler helt. *Retting:* legg til interaksjonsprimitiv med FR-37-kravene (tennes ved trykk, ingen blink, ikke forlenge 0,4 s, `aria-hidden`, av ved reduced motion, slukket ved tilbake) og visuell spesifikasjon i DESIGN.md.
- **[høy]** FR-34 drone i logo og meny mangler; DESIGN markerer gjeldende side bare med strek. *Retting:* beskriv propellsnurr ved hover/trykk-og-hold, kort trykk = Forside, liten drone ved aktiv menylenke, og behold strek + `aria-current` som reserve.
- **[høy]** FR-35 motsagt: «Ingen scroll-jacking, ingen parallakse». *Retting:* tillat langsom parallakse på forsidens toppbilde (bare `transform`, av med reduced motion), behold forbudet mot scroll-kapring.
- **[høy]** «Bilder tatt av Andreas» på forsiden (skisse) bryter FR-2/FR-20 («ingen omtale av ham» på forsiden; navnet kan stå i løpende tekst). Eyebrow er grensetilfelle, men forsideteksten i skissen nevner Andreas mange ganger. *Retting:* skriv «Bilder fra oppdrag» eller lignende; noter i EXP at forsiden ikke presenterer Andreas.
- **[middels]** FR-21 Kontakt: dekningsområde og 24-timers svar mangler, og skissens menylenke peker til bunnseksjonen. *Retting:* utvid IA-raden og gi Kontakt en egen tilstand/mal.
- **[middels]** FR-23: avbestilling/flytting uten frist mangler i FAQ-kravene, og værsvaret bruker «vi». *Retting:* legg inn spørsmålet og skriv om svaret uten «vi».
- **[middels]** Forsiden har «Bestill tjeneste» fylt i hovedbilde, toppfelt/dock og avslutningsbånd. Øverst på forsiden kan to fylte knapper synes samtidig (FR-13). *Retting:* skjul docken/toppknappen mens hovedbildets knapp er synlig, eller gjør hovedbildeknappen til den eneste.
- **[middels]** Interne motsigelser i EXP: Åpne punkter 4 (logo «sol», «ingen feilfarge») og 8 (forrige/neste utelatt) motsier DESIGN og egne tabeller. *Retting:* oppdater eller fjern.
- **[middels]** Brytepunkter er ulike i DESIGN (600/900/1000) og EXP (420/640). *Retting:* samle i DESIGN og la EXP vise dit.
- **[middels]** Åpne punkter 5 «rader eller kort» henger igjen mens DESIGN har valgt `service-section` med prisboks. *Retting:* avgjør og fjern punktet.
- **[lav]** FR-27: fire logoutgaver og lesbarhet ned til 150 px er ikke nevnt. *Retting:* én linje i DESIGN Shapes.
- **[lav]** Tillegg PRD ikke ber om: «Store tall» (`fact`), mosaikk, tre steg og avslutningsbånd på forsiden; filterknapper i Galleri; hurtiglenker på Tjenester; «Ny bestilling»; 404. De fleste er greie, men «Store tall» bør sjekkes mot NFR-8 (ingen effektstatistikk) og ikke inneholde pris. *Retting:* merk dem som tillegg og la Andreas godkjenne.
- **[lav]** Begrepsbruk: «Lightbox»/«Lysboks», «tjenesterad»/«prisrad»/«tjenesteseksjon»; PRD-ordet «Tjenesteside» mangler. *Retting:* bruk ordlistens ord.
- **[lav]** Bestillingslenken i prisboksen («Bestill …») skal ifølge ordlisten være uten fyll; DESIGN sier ikke det. *Retting:* angi `button-ghost` eller tekstlenke.
