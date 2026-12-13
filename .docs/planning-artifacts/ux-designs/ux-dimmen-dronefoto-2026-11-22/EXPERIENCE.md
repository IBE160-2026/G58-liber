---
title: "EXPERIENCE: Dimmen Dronefoto"
status: final
created: 2026-11-22
updated: 2026-12-10
name: Dimmen Dronefoto
sources:
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - .docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/
  - .docs/planning-artifacts/research/competitive-dimmen-dronefoto-konkurrenter-2026-11-21/research.md
design: DESIGN.md
---

# Dimmen Dronefoto – Experience Spine

> Oppdatert 2026-12-01 til designforslag 1 («Mørk premium», grafitt), som Andreas har godkjent. Referanseskissen er [`.working/design-1/`](.working/design-1/forside.html), og endringene fra Forslag B står i [`design-endringer/`](design-endringer/README.md). PRD-en gjelder foran alt annet. Filen gjentar ikke PRD-tekst, men viser hvilket krav (FR/NFR) hver flate leverer. Paret med `DESIGN.md` (utseende). Denne filen og `DESIGN.md` vinner ved uenighet med skissene.

## Foundation

Nettside, norsk bokmål (NFR-6), mobil er primær fra 360 px (NFR-2). Bygges i Next.js (ML 2026-11-29) uten UI-bibliotek, så det er ingen komponentbibliotek å arve fra. Skissen er ren HTML, CSS og JavaScript. `DESIGN.md` eier utseendet; tokens refereres her som `{colors.accent}`, `{typography.button}`, `{spacing.tap-min}`. De offentlige sidene setter ingen cookies (NFR-4) og har ingen innlogging eller betaling. Bare Andreas logger inn, på adminsiden (FR-38), som bruker en nødvendig øktcookie (arkitektur AD-9, AD-10). Nettsiden leverer ikke bilder: den tar imot en bestilling, og Andreas sender bildene selv på e-post.

Posture: en liten, ærlig aktør med én person bak, ikke en stor leverandør (NFR-8). Hovedløpet er ett: velg tjeneste, skriv fem felt, send, få bekreftelse.

## Information Architecture

Fem sider i menyen (PRD §6.1), fire tjenestesider (FR-31), en bestillingsvisning som ikke ligger i menyen, og en bunnseksjon på alle sider. Hver rad sier hvilke krav flaten leverer og hvilken reise som lander der.

| Flate | Nås fra | Formål | Leverer | Reise |
|---|---|---|---|---|
| **Forside** `/` | Logo, meny, lenke utenfra | Forklare på noen sekunder hva Dimmen gjør og få kunden til bestillingsknappen | FR-1, FR-2, FR-3, FR-28 | UJ-1, UJ-2, UJ-3 (start) |
| **Tjenester** `/tjenester` | Meny, «Se tjenestene» og tekstlenke på Forside | Fire tjenester med pris, inkludert, levering, bruksrett, dekning, trygghet | FR-4, FR-5, FR-6, FR-7 (usynlig) | UJ-2 |
| **Tjenesteside** `/tjenester/<tjeneste>` (fire sider) | «Les mer» på Tjenester, tjenesteradene på Forside, tjenestenavn under Galleri-bilde | Én tjeneste: pris, hva som er inkludert, bilder, og «Bestill <tjeneste>» | FR-31, FR-4, FR-5, FR-6, FR-16 | UJ-2 |
| **Galleri** `/galleri` | Meny, Forside | Bevis på kvalitet i rutenett med forstørrelse | FR-15, FR-16, FR-17, FR-18 | UJ-3 |
| **Om** `/om-oss` (overskrift «Om Andreas») | Meny | Andreas som ekte person, sertifikater og erfaring | FR-20 | UJ-3 |
| **Kontakt** `/kontakt` | Meny | E-post, telefon, dekningsområde, «Svar innen 24 timer» og lenke til bestilling. Egen side; skissen peker foreløpig til bunnseksjonen | FR-21 | UJ-2 (gren) |
| **Bestillingsvisning** `/bestill` | Bestillingsknapp, tjenesterad, lenke på Kontakt | Bestillingsskjema med fem felt, bekreftelse på siden | FR-6, FR-8, FR-9, FR-10, FR-14 | UJ-1, UJ-2, UJ-3 (slutt) |
| **Bunnseksjon** (alle sider) | Scroll til bunnen | Kontaktskjema, FAQ, personvernlenke, sosiale lenker | FR-22, FR-23, FR-24, FR-30 *(Should)* | UJ-2 |
| **Personvern** `/personvern` | Bunnseksjon, begge skjemaene | Kort personvernerklæring | FR-24 | sidesteg i UJ-1 og UJ-2 |
| **Ikke funnet** (404) | Feil adresse | Kort melding og lenker til Forside og Tjenester | – | – |
| **Admin** `/admin`, innlogging `/admin/logg-inn` | Bare direkte adresse, ingen lenke fra de offentlige sidene | Andreas ser bestillinger og meldinger med e-poststatus og kan sende e-posten på nytt. Enkel layout med de samme tokens, uten bunnseksjon, bestillingsknapp eller droneovergang | FR-38 | UJ-4 |
| **Lightbox** (over Galleri) | Trykk på Galleri-bilde | Forstørret bilde | FR-15 | UJ-3 |
| **Bestillings-e-post til Andreas** (utenfor siden) | Sendt bestilling | Alt Andreas trenger for å bekrefte | FR-11, FR-14 | UJ-4 |
| **Bekreftelses-e-post til kunden** (utenfor siden) | Sendt bestilling | Oppsummering og hva som skjer videre | FR-12 | UJ-1 |

Stiene er låst i arkitekturen (AD-15, 2026-12-06). Tjenesten forhåndsvelges med `?service=boligfoto`, `video`, `tomt-naeringsbygg` eller `annet-dronefoto`. Mangler verdien eller er den ukjent, er Boligfoto valgt.

**Skisser (designforslag 1).** Forslag til layout, ikke spesifikasjon. Ved uenighet vinner `DESIGN.md` og denne filen.

| Skisse | Viser | Avvik fra spesifikasjonen |
|---|---|---|
| [Forside](.working/design-1/forside.html) | Hovedbilde med husfilm, prisliste, store tall, mosaikk, tre steg, avslutningsbånd | «Kontakt» i menyen peker til bunnseksjonen, ikke til en egen side |
| [Tjenester](.working/design-1/tjenester.html) | Hurtiglenker, fire tjenester med prisboks, faktaliste | Egne sider for hver tjeneste (FR-31) er ikke tegnet |
| [Galleri](.working/design-1/galleri.html) | Filtre, rutenett, lysboks med forrige/neste | — |
| [Om oss](.working/design-1/om-oss.html) | Profil, store tall, erfaring og utstyr, mosaikk | Teksten er utkast (Q-15) |
| [Bestill](.working/design-1/bestill.html) | Tjenestevalg som kort, fem felt, oppsummering | Spamvern (FR-14) er ikke tegnet |

Kontakt, Personvern og 404 bygges ut fra tabellene her, med samme sidetopp som de andre undersidene. Eldre skisser (`key-*.html`, `forslag-b-*.html`) er bare historikk.

**Navigasjon.** Menyen har Forside, Tjenester, Galleri, Om og Kontakt (brainstorming §3; Prosess tatt ut 2026-11-29, PRD Q-5; «Om oss» ble «Om» 2026-12-10, fordi Dimmen drives av én person. Adressen er fortsatt `/om-oss`). Prototypen har bare logoen som lenke til Forside; begge fungerer, og menyen har Forside i tillegg. Bestillingsvisningen og Personvern står aldri i menyen. Bestillingsknappen og bunnseksjonen finnes på alle sider. Ingen drop-down, ingen undermenyer, ingen søk.

**Bestillingsvisning: egen side eller dialog.** PRD lot dette stå åpent (ordliste, §3). Avgjort av ML 2026-11-22: egen side på `/bestill`, ikke dialog. Begrunnelse: (1) den virker uten dialog-teknikk, har en delbar lenke og en bakoverknapp som gjør det folk forventer; (2) på mobil med tastatur og datovelger i bilen (UJ-1) er en hel side enklere enn en dialog med fokusfelle og skjermtastatur; (3) forhåndsvalg via URL er gratis (`?service=`, FR-6); (4) «skjul bestillingsknappen når send-knappen er synlig» (FR-13) blir enkelt, fordi bestillingsknappen ikke vises på siden i det hele tatt. Prisen er at kunden forlater siden hun var på; hun kommer tilbake med bakoverknappen.

**Lukkingen.** Hver flate over har en reise, og hver reise ender på en flate. To avvik: Personvern er et sidesteg (ingen reise lander der som mål), og Kontakt nås bare som gren i UJ-2 (hovedløpet i UJ-2 bruker bunnseksjonen).

## Voice and Tone

Mikrotekst. Merkestemmen (rolig, varm, enkel) ligger i `DESIGN.md.Brand & Style`. Norsk bokmål. Korte setninger, du-form, ingen utropstegn, ingen emojier. Dimmen sier hva som skjer og ikke mer. Eksemplene er forslag, og Andreas godkjenner tekstene før lansering (FR-2, FR-23).

| Do | Don't |
|---|---|
| «Dimmen tar bildene med egen drone og sender dem til deg på e-post.» | «Vi leverer droner», «Dronen kommer til deg», alt som får Dimmen til å virke som en dronetjeneste (PRD §4.11) |
| «Bestill tjeneste» (bestillingsknapp; Andreas lager også video) | «BESTILL NÅ!», «Få tilbud», «Bestill foto» |
| «Send bestilling» (send-knapp) · «Sender …» | «Bestill tjeneste» på send-knappen (forveksles med bestillingsknappen) |
| «Bestilling sendt kl. 14:32» | «Takk for din bestilling! Bildene er på vei» (FR-10: ikke lov levert eller avtalt) |
| «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.» | «Du hører fra oss i løpet av noen timer» (løftet er svar innen 24 timer, ikke noe kortere) |
| «Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.» | «Hele Østlandet» |
| «Enkelte adresser nær flyplasser eller i restriksjonsområder krever tillatelse og kan ta lengre tid.» | «Vi flyr overalt» |
| «Bildene styles ikke digitalt for å skjule forhold ved boligen.» | «68 % raskere salg» eller annen tall uten kilde |
| Navngi firmaet «Dimmen Dronefoto» første gang, «Dimmen» etterpå (FR-28) | «Dimmen» alene i logo, tittel og Forside |
| Ingenting om anmeldelser (de finnes ikke) | «Uforpliktende» (FR-3), Google-stjerner, kundelogoer |

**Pronomen.** [ASSUMPTION: «vi» unngås, fordi det får ett-manns-firmaet til å høres større ut (NFR-8). Tekst på Forside, Tjenester og i skjemaer skrives med «Dimmen» eller uten subjekt («Du bestiller. Dimmen tar bildene.»). På Om oss bruker presentasjonen første person, som Andreas selv skriver (FR-20). Prototypen sier «vi» i flere tekster; de skrives om.]

**Eksempeltekster**

| Sted | Tekst |
|---|---|
| Feltfeil: adresse | «Skriv inn adressen der bildene skal tas.» |
| Feltfeil: dato | «Velg en dato fra i dag eller senere.» |
| Feltfeil: navn | «Skriv inn navnet ditt.» |
| Feltfeil: e-post | «E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no» |
| Feltfeil: telefon | «Telefonnummeret ser ikke riktig ut.» |
| Sending feilet | «Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.» (med lenker, fra miljøverdiene, FR-21, arkitektur AD-7) |
| Kontaktskjema sendt | «Melding sendt kl. 14:32.» |
| Kontaktskjema feilet | «Meldingen ble ikke sendt. Det du har skrevet er beholdt. Prøv igjen, eller send e-post direkte.» |
| Tillitslinje (Forside) | «Oslo, Asker, Drammen og Lillestrøm · Svar innen 24 timer · Bilder 1–3 dager etter opptak» |
| Ærlig om å være ny (Om oss eller Forside) | «Dimmen Dronefoto er nytt. Se bildene, og les om Andreas.» (forslag, Andreas godkjenner) |
| Kreditering | «Foto: Dimmen Dronefoto» |
| Ingen JavaScript | «Bestilling krever JavaScript. Ring eller send e-post til Andreas.» (med lenker) |
| Hjelpetekst under adressefeltet | «Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.» |

Eyebrow-teksten i prototypen («Dronefoto for eiendomsmeglere») utelukker boligselgere som Ola (PRD §2). [ASSUMPTION: eyebrow skrives nøytralt, for eksempel «Dronefoto av bolig, tomt og næringsbygg».]

## Component Patterns

Oppførsel. Utseende står i `DESIGN.md.Components`.

| Komponent | Brukes på | Oppførsel |
|---|---|---|
| **Bestillingsknapp** (`button-primary`, `order-dock`) | Alle sider unntatt bestillingsvisningen (FR-13, FR-17) | Lenke til `/bestill`, utseende som knapp, etikett «Bestill tjeneste». Alltid synlig: i det faste toppfeltet fra 900 px, og fast nederst på skjermen under 900 px. Forsiden har den i tillegg i hovedbildet og i avslutningsbåndet. Fra en tjeneste åpnes `/bestill?service=…`; ellers er Boligfoto valgt [ASSUMPTION]. |
| **Send-knapp** (`button-send`) | Bestillingsvisningen | Sender skjemaet. Under sending «Sender …», med `aria-disabled="true"` (ikke `disabled`, som kan ta fokus fra knappen). Nye trykk og Enter ignoreres i koden, mot dobbeltsending. Ved suksess byttes den ut med **bekreftelsen** på samme sted (FR-10). Ved feil beholdes alt innhold, knappen blir aktiv igjen og en melding vises over den. |
| **Bekreftelse** (`confirmation`) | Bestillingsvisningen | «Bestilling sendt kl. HH:MM» med hake. Vises bare etter at sendingen har lyktet. Klokkeslettet er sendetidspunkt i 24-timersformat med kolon, satt av nettleseren (ikke `toLocaleTimeString`, som kan gi punktum). Blir stående til kunden forlater siden. Feltene låses. [ASSUMPTION: en tekstlenke «Ny bestilling» låser opp og tømmer skjemaet.] |
| **Tjenesterad** (`service-row`) | Forside | Hele raden er en lenke til tjenestesiden (FR-2, FR-31). Viser bilde, navn og kort beskrivelse, **ingen pris** (FR-2). |
| **Tjenesteseksjon og prisboks** (`service-section`, `price-box`) | Tjenester, tjenestesidene | Pris med «per oppdrag. Ingen mva. i tillegg.» (FR-4), hentet fra Innholdsfilen (FR-29). «Bestill <tjeneste>» åpner `/bestill?service=…` (FR-6). «Les mer» går til tjenestesiden (FR-31). |
| **Hurtiglenker** | Tjenester | Én pille per tjeneste med navn og pris, som anker til seksjonen. Raden kan skrolles sidelengs på mobil. |
| **Filterknapper** (`filter-chip`) | Galleri | Se Galleri-rutenett. Minst 48 px høye. |
| **Husfilm og pauseknapp** | Forside | Se Interaction Primitives. |
| **Droneovergang** (`page-transition`) | Alle sider | Se Interaction Primitives. Sløret er `aria-hidden`, og fokus flyttes ikke mens det ligger over siden. |
| **Mobilmeny** | Alle sider under 900 px | Se Navigasjon. Uten JavaScript står menyen åpen. |
| **Tjenestevalg og oppsummering** (`choice-card`, `order-summary`) | Bestillingsvisningen | De fire tjenestene vises alltid som radioknapper med navn og pris, så kunden kan bytte uten å gå tilbake (FR-6, FR-8). `?service=` velger på forhånd. Oppsummeringen «Du bestiller …» viser valgt tjeneste og pris og oppdateres straks når valget endres. På PC står den ved siden av skjemaet, og på mobil som en linje over send-knappen. |
| **Skjemafelt** (`field`) | Bestillingsskjema, kontaktskjema | Synlig etikett over feltet (FR-8, NFR-3). Bestilling: adresse (`autocomplete="off"`, siden det er eiendommens adresse), ønsket dato (datovelger med `min` = i dag), navn, e-post (`type=email`), telefon (`type=tel`). [ASSUMPTION: navn, e-post og telefon får `autocomplete` slik at telefonen kan fylle ut (UJ-1, i bilen). Prototypen slår autofyll av.] Validering ved sending (FR-9): første ugyldige felt får fokus, og feilmelding står ved hvert ugyldig felt. Ved retting fjernes meldingen på feltet når verdien er gyldig. Skjult honeypot-felt (FR-14) er utenfor tabulatorrekkefølgen og skjult for skjermleser. |
| **Kontaktskjema** (i bunnseksjonen `footer`; felt `field`; knapp «Send melding» `button-ghost`) | Bunnseksjon, alle sider | Navn, e-post og melding (FR-22, Q-14), uten valgknapper og adressefelt, så det ikke forveksles med bestillingen. Sendingsmønster som bestillingsskjemaet (sender, sendt, feilet), men «Melding sendt kl. HH:MM» står som tekst under knappen, ikke på knappen, og fokus flyttes ikke. Lenke til personvernerklæring ved skjemaet (FR-24). |
| **FAQ-element** (`faq-item`) | Bunnseksjon | `<details>`: Enter/mellomrom åpner og lukker. Flere kan stå åpne. Minst fire spørsmål (FR-23). Svaret om dårlig vær: «Da flytter vi oppdraget til første egnede dag.» (omskrives etter pronomenvalget under). Betalingsmåte omtales ikke. Fungerer uten JavaScript. |
| **Navigasjon** | Alle sider | Skrivebord: åpen liste. Mobil: menyknapp (`aria-expanded`) som åpner et panel som skyver innholdet ned. Esc eller nytt trykk lukker panelet og setter fokus tilbake på knappen. Gjeldende side har `aria-current="page"` og understrek. |
| **Tillitslinje** (`trust-line`) | Forside under hovedbildet | Ren tekst, ingen lenker. Innholdet er bare løfter Andreas kan holde (FR-3). |
| **Galleri-rutenett og -bilde** (`gallery-grid`, `gallery-tile`) | Galleri, delvis Forside | Trykk på bildet åpner lightbox, aldri bestilling (FR-17). Under bildet: beskrivelse, tjenestenavn som lenke til Tjenester (FR-16), kreditering. Ingen pris. Bildene lastes sent (`loading="lazy"`), unntatt hovedbildet på Forside (NFR-1). Filterknapper over rutenettet: Alle, Boligfoto, Tomt og næringsbygg, Annet dronefoto (`aria-pressed`). Filtrene skjuler bilder uten å laste siden på nytt, og antallet («Viser 5 bilder») leses opp i en statusregion. `?kategori=` velger filter på forhånd. |
| **Lightbox** (`lightbox`) | Galleri | Åpnes fra bildet. Lukkes med Esc, med «Lukk»-knappen og med trykk på mørk bakgrunn (FR-15). Fokus flyttes til «Lukk» ved åpning og tilbake til bildet som åpnet den. Viser bilde og kreditering. Forrige og neste med knapper, piltaster og sveip. De blar bare blant bildene som vises med gjeldende filter. Telleren («3 av 8») leses opp. |
| **Kreditering** (`credit`) | Galleri-bilder og lightbox | Ren tekst «Foto: Dimmen Dronefoto» (FR-28). [ASSUMPTION: bare på Galleri og i lightbox, ikke på Forside og Tjenester, der bildene er illustrasjon.] |
| **Faktaliste** | Tjenester | Etikett og tekst for inkludert, leveringstid, bruksrett, dekningsområde og trygghet (FR-5). [ASSUMPTION: én felles liste som gjelder alle fire tjenestene, så lenge Innholdsfilen ikke skiller dem.] Inkludert: «Alt er med i prisen». Boligfoto: «Eks. 10–20 bilder». Video: «Innholdet avtales på forhånd med Andreas». Tomt og næringsbygg og Annet dronefoto: «Bildene som trengs for et godt resultat». Leveringstid: 1–3 dager etter at bildene er tatt. Reisetillegg nevnes ikke. Bruksrett: «Du kan bruke bildene så lenge du vil, til det du ønsker.» (ordlyden godkjennes av Andreas, Q-3). Pris: «Ingen mva. i tillegg» (Q-1 avklart). |
| **Veileder «Finn riktig tjeneste»** *(Could)* | Tjenester | Bygges bare hvis det blir tid. To spørsmål (motiv og foto/video/begge). Video gir Video; foto gir Boligfoto, Tomt/næringsbygg eller Annet dronefoto etter motiv; begge gir begge. Lukkbar. Resultatet leses opp i en polite-region. Uten JavaScript vises den ikke, og tjenestelisten virker som før. |
| **Profilkort** | Om oss | Bilde (hvis det finnes), navn, kort presentasjon og liste over sertifikater og erfaring (FR-20). |

## State Patterns

| Tilstand | Flate | Behandling |
|---|---|---|
| Skjema tomt | Bestilling, kontakt | Etiketter og plassholder-eksempler synlige. Send-knappen er aktiv (ikke deaktivert), så kunden ser feilmeldingene i stedet for en stum knapp. |
| Valideringsfeil | Bestilling, kontakt | Ingen sending. Feilmelding ved hvert ugyldig felt (FR-9), kant og tekst i `{colors.error}` (`DESIGN.md.Components`), fokus på første felt. Ikke bare farge (NFR-3). Det som er skrevet står igjen. |
| Sender | Bestilling, kontakt | Send-knappen viser «Sender …» og har `aria-disabled="true"`. Teksten skrives også i skjemaets statusregion. Feltene er skrivebeskyttet (`readonly`, ikke `disabled`). |
| Sendt | Bestilling | Send-knappen blir «Bestilling sendt kl. HH:MM» på samme sted (FR-10). Teksten under: «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.» [ASSUMPTION: teksten kan også si «Du får svar innen 24 timer.»] Samme tekst skrives i statusregionen, og fokus flyttes til bekreftelsen. |
| Sendt | Kontakt | «Melding sendt kl. HH:MM» skrives i statusregionen under knappen. Fokus flyttes ikke. |
| Sending feilet | Bestilling, kontakt | Feilmeldingen skrives i feilregionen (`role="alert"`) over send-knappen, som finnes tom fra før. Innholdet beholdes, ingen «sendt» (FR-10, UJ-1 kant). Knappen er aktiv for nytt forsøk. Telefon og e-post til Andreas som reserve. Meldingen står i `{colors.error}`. |
| Galleri med få bilder | Galleri, Forside | Rutenettet bruker `auto-fill`, så ett eller to bilder blir ikke strukket. Ingen tomme plassholdere og ingen «flere bilder kommer». Forside viser minst tre (FR-2); under tre bilder er Forside ikke klar for lansering. |
| Tjeneste uten bilde | Forside, Tjenester | Video viser videoklippet uten lyd; finnes ikke noe klipp, vises en `{colors.surface}`-flate med spill-av-sirkel. Tjenesterad utelater bildet. |
| Bilde laster | Alle | Beholderen har fast størrelse og `{colors.surface}` som bakgrunn, så ingenting hopper (CLS, NFR-1). Hovedbildet på Forside lastes først og ikke utsatt. |
| Bilde feiler | Alle | `{colors.surface}`-flaten beholdes og alternativ tekst står. Ingen ødelagt-bilde-ikon. |
| Manglende JavaScript | Alle | Innhold, meny, FAQ og tjenesteliste virker uten JavaScript. Menypanelet er åpent. Galleri-bilder er vanlige lenker til bildefilen. Bestillings- og kontaktskjemaet kan sendes uten JavaScript, og svaret vises etter at siden lastes på nytt. Da gjelder bare honeypot-feltet mot spam, ikke tidssjekken (arkitektur AD-8, AD-14). |
| Utenfor dekning | Bestilling, Tjenester, Forside | Ingen automatisk sjekk (adressen er fritekst). Dekningsområdet står i tillitslinjen, i faktalisten og som hjelpetekst under adressefeltet (UJ-2 kant, SM-C1). Bestilling blokkeres ikke. |
| Luftromsrestriksjon | Tjenester, bekreftelses-e-post | Forbeholdet står i faktalisten (FR-5). Siden lover ikke at dronen kan fly overalt. |
| Ingen anmeldelser | Alle | Siden har ingen tom «Omtaler»-seksjon og sier ingenting om dem (UJ-3 kant). Tillit bygges med Galleri og Om oss. |
| Profilbilde mangler | Om oss | Seksjonen vises uten bilde, ikke med plassholder, til Andreas leverer et (Q-15). |
| Side finnes ikke | 404 | [ASSUMPTION: enkel side som sier at siden ikke finnes, med lenker til Forside og bestilling.] |
| Fokus | Alle | Synlig `{components.focus-ring}` på alt som kan få fokus (`DESIGN.md.Components`, Fokusmarkering). |
| Hover | Menylenker, tjenesterad, bestillingsknapp | Understrek, `{colors.surface-hover}`, 2 px løft. Ingen hover-avhengig funksjon. |

## Interaction Primitives

- **Bestillingsknappen er alltid synlig.** Fra 900 px ligger den i toppfeltet, som er fast øverst. Under 900 px ligger den fast nederst i full bredde, og siden har `{spacing.dock-clearance}` luft nederst, så innhold ikke skjules (FR-13). Kunden når tjenester, priser og bestilling med høyst to klikk fra forsiden.
- **Én fylt hovedknapp om gangen (FR-13).** På bestillingsvisningen er send-knappen den eneste fylte knappen, og den faste bestillingsknappen vises ikke. «Send melding» i bunnseksjonen er en strekknapp.
- **Ikke i versjon 1:** «Flyvær i dag», bildesammenligning i Galleri, og valgknapper og adressefelt i kontaktskjemaet (ML 2026-11-29). Lysshowet er utgått (FR-26). Veilederen er Could.
- **Forhåndsvalg.** Tjenesterad og bestillingsknapp åpner `/bestill?service=…`. Uten parameter er Boligfoto valgt [ASSUMPTION].
- **Tastatur.** Tab-rekkefølge: hopp-lenker («Hopp til innhold», «Hopp til bestilling»), header og meny, innhold, bestillingsknappen, bunnseksjonen. Bestillingsknappen står i DOM-en rett etter innholdet og før bunnseksjonen, så den nås uten å passere skjemaene i bunnen [ASSUMPTION]. Enter og mellomrom aktiverer knapper. Esc lukker lightbox og mobilmeny. Piltaster bytter mellom tjenestealternativene (native radioknapper). Hele bestillingsløpet og Galleri kan brukes uten mus (NFR-3).
- **Lightbox.** Native `<dialog>` med `showModal()`: Esc, fokusfelle og bakgrunn følger med. Trykk på bakgrunnen lukker.
- **Scroll.** Standard nettleserscroll. Ingen scroll-jacking. Myke scrolleeffekter (FR-35, Should): hovedbildet beveger seg litt saktere enn siden, og innholdet lenger ned toner inn (innglidning). Alt innhold er synlig uten effektene. `scroll-behavior: smooth` bare uten `prefers-reduced-motion`.
- **Husfilm (Should, FR-32).** Fire stillbilder av samme bolig tones over i hverandre hvert 6. sekund, med en langsom zoom. Pauseknappen (`aria-pressed`, «Pause bildeserien» / «Spill av bildeserien») kan brukes med tastatur. Med `prefers-reduced-motion` vises bare det første bildet, uten pauseknapp.
- **Droneovergang (Should, FR-33).** Ved trykk på en lenke til en annen side toner skjermen over til `{colors.background}`, og dronen flyr inn. Etter ca. 0,2 s byttes siden (ML 2026-12-12, før 0,4 s). På den nye siden flyr dronen ut når bildene øverst er klare, senest etter 0,6 s, og sløret fjernes alltid innen 4 s. Gjelder også tilbake og frem i nettleseren. Ikke ved anker på samme side, ny fane, nedlasting, lenker ut av nettstedet eller tastekombinasjoner (Ctrl/Cmd/Shift-klikk). Med `prefers-reduced-motion` byttes siden uten animasjon og uten ventetid. Overgangen vises aldri ved første innlasting, bruker ingen lagring på enheten og brukes ikke på adminsiden (arkitektur AD-10, AD-16).
- **Drone i logo og meny (Should, FR-34).** Propellene i logoen snurrer mens kunden holder musepekeren eller fingeren på logoen. Et kort trykk går til Forside, mens et langt trykk (over ca. 0,5 s) bare snurrer. En liten drone står ved gjeldende menyside i stedet for en strek. Teksten er også lysere, og `aria-current="page"` leses opp; begge virker uten dronen og uten bevegelse.
- **Landingslys (Should, FR-37).** *Endret 13. desember 2026 (ML): de små lysene ble for mye og ble hengende igjen etter knappen. I stedet har den fylte knappen et svakt lys rundt seg når pekeren er over den eller den trykkes.* Ved trykk på «Bestill tjeneste» tennes små lys i `{colors.accent}` rundt knappen. De blinker ikke, er tent før siden byttes og forlenger ikke ventetiden i FR-33. Med `prefers-reduced-motion` tennes de uten overgang.
- **Innglidning.** Seksjoner glir 18 px opp og tones inn første gang de kommer til syne. Bare når JavaScript kjører, slik at innholdet alltid er synlig ellers.
- **`prefers-reduced-motion: reduce`.** Ingen husfilm, droneovergang, innglidning, hover-løft eller smooth scroll (FR-32, FR-33, NFR-3).
- **Lyd og video.** Ingen lyd. Ingen video som starter selv. (Lydsignal, sprettende knapp og hero-video er Could, PRD §6.2; hvis de bygges, er lyd av som standard.)
- **Forbudt:** karuseller, popup-vinduer, chat-widgets, informasjonskapsel-banner (de offentlige sidene setter ingen, NFR-4), nedtellinger, «bare i dag»-presspråk, scroll-hijacking, marquee, kornete bakgrunner, automatisk avspilling.

## Accessibility Floor

Oppførsel. Visuell kontrast ligger i `DESIGN.md.Colors`. Nivå: WCAG 2.1 AA (NFR-3, [ASSUMPTION: nivået er AA, som i PRD]).

- Tekst og bakgrunn følger kontrasttabellen i `DESIGN.md`. Bunnseksjonen er dekket (FR-22). Ikke-tekst (feltkant, fokusring) minst 3:1.
- `lang="nb"` på alle sider. Én `h1` per side, overskrifter i rekkefølge. Landemerker: header, nav, main, footer.
- Synlig fokusmarkering overalt, også på lenker, FAQ-`summary`, galleribilder, radioknapper, menyknapp, hopp-lenker og Lukk i lightbox. Ringen er `{components.focus-ring}` på alle flater (`DESIGN.md.Components`).
- Alle skjemafelt har synlig etikett og er koblet til feltet (`for`/`id`). Feilmeldinger er koblet med `aria-describedby`, felt får `aria-invalid`.
- Alle informasjonsbilder har alternativ tekst som beskriver bildet. Dekorative miniatyrer har tom `alt`. Beskrivelser nevner ikke adresse, personer eller bilskilt (FR-16).
- Trykkflater er minst 48 × 48 px (lightbox-Lukk minst 44 px). Skjemafelt er 16 px eller større.
- Feil og tilstander vises aldri bare med farge. Aksentfargen er aldri bærer av informasjon alene.
- Siden kan forstørres til 200 % og bryter om ved 320 px uten vannrett scroll.
- Menyknappen har en tilgjengelig etikett («Meny») og `aria-expanded`.
- `prefers-reduced-motion` respekteres som beskrevet over.
- Lightbox og meny: Esc lukker, fokus tilbake til utløseren.
- Hopp-lenker først i tabulatorrekkefølgen.

### Statusmeldinger

Gjelder alt som endrer seg uten at siden lastes på nytt (WCAG 4.1.3).

- **Regionene finnes fra sidelasting, og de er tomme.** Hvert skjema har en statusregion (`<div role="status" aria-live="polite" aria-atomic="true">`) og en feilregion (`<div role="alert">`). Bare teksten byttes. En region som settes inn sammen med innholdet, blir ofte ikke lest opp. Tomme regioner skjules ikke med `display: none`.
- **Bestilling:** «Sender …» og «Bestilling sendt kl. HH:MM. Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.» skrives i statusregionen. Fokus flyttes til bekreftelsesboksen, som har `tabindex="-1"`. Boksen har ikke selv `role="status"`.
- **Kontaktskjema:** «Sender …» og «Melding sendt kl. HH:MM» skrives i statusregionen. Fokus flyttes ikke, fordi brukeren allerede står ved skjemaet. Har fokus vært på et element som forsvinner, flyttes det til statusteksten (`tabindex="-1"`).
- **Sending feilet:** teksten skrives i feilregionen. Fokus blir på send-knappen.
- **Send-knappen** bruker `aria-disabled="true"` under sending, ikke `disabled`.
- **«Valgt tjeneste»** (og resultatet i veilederen) leses opp i en polite-region.
- **Test:** NVDA, VoiceOver og TalkBack når siden er bygget. Sjekk særlig at bekreftelsen ikke leses to ganger; skjer det, beholdes fokusflyttet, og bestillingsteksten i statusregionen kortes ned.

## Key Flows

### Flow 1 — UJ-1 «Kari bestiller dronefoto mellom to visninger» (Kari, megler, mobil i bilen)

1. Kari åpner lenken fra en kollega. Forsiden viser logo, forklaringen, tillitslinjen og «Bestill tjeneste» uten scrolling på 390 × 844 (FR-1).
2. Hun trykker «Bestill tjeneste», som ligger fast nederst på skjermen. `/bestill` åpnes med Boligfoto valgt, og oppsummeringen viser «Du bestiller Boligfoto · 2 000 kr».
3. Hun fyller adresse, ønsket dato, navn, e-post og telefon. Telefonen fyller ut navn, e-post og telefon.
4. Hun trykker «Send bestilling». Knappen viser «Sender …».
5. **Klimaks:** knappen blir «Bestilling sendt kl. 14:32» på samme sted, uten ny side (FR-10). Under står «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.»
6. Hun får bekreftelses-e-posten (FR-12). Andreas bekrefter tidspunktet og sender senere bildene som lenke.

Feilvei: mister dekning ved sending. Meldingen «Bestillingen ble ikke sendt …» vises over knappen, alt hun skrev står igjen, og «sendt» vises ikke. Hun prøver igjen når dekningen er tilbake, eller ringer. Valideringsfeil (for eksempel dato i fortiden): feltmelding og fokus på feltet, ingenting sendes.

### Flow 2 — UJ-2 «Ola vurderer prisen før han tar kontakt» (Ola, privat boligselger, laptop, kommer fra Google)

1. Ola kommer fra Google til Forside og leser forklaringen. Siden viser ingen pris her (FR-2).
2. Han åpner Tjenester i menyen.
3. **Klimaks:** fire tjenester med pris («Ingen mva. i tillegg») og, rett under, hva som er inkludert, leveringstid, bruksrett, dekningsområde og trygghet. Han trenger ikke spørre (FR-4, FR-5).
4. Han trykker raden Boligfoto, og bestillingsvisningen åpnes med tjenesten valgt. Eller: han scroller til bunnseksjonen, leser FAQ og sender et spørsmål. Skjemaet svarer «Melding sendt kl. HH:MM» (FR-22, FR-23). Eller: han går til Kontakt og ringer (FR-21).

Feilvei (utenfor dekning): adressen hans er i en kommune som ikke står i listen. Dekningsområdet står i tillitslinjen, i faktalisten og under adressefeltet. Han ser det før han bestiller og forlater siden uten å sende en bestilling som ikke kan tas (SM-C1).

### Flow 3 — UJ-3 «Kari sjekker om Dimmen er til å stole på» (Kari, megler, mobil eller laptop)

1. Kari står på Forside og har ikke bestilt ennå. Hun åpner Galleri.
2. Hun ser bildene i rutenett og trykker på ett. Lightbox åpner det stort. Hun lukker med Lukk eller Esc.
3. Hun trykker tjenestenavnet under et bilde og kommer til Tjenester (FR-16).
4. Hun åpner Om oss: bilde, navn, sertifikater og erfaring (FR-20).
5. **Klimaks:** hun ser faktiske bilder og en ekte person med dokumentert erfaring.
6. Hun trykker «Bestill tjeneste» og bestiller (Flow 1).

Feilvei: hun leter etter anmeldelser og finner ingen. Siden har ingen tom omtaleseksjon og lover ingenting; hun har Galleri og Om oss å vurdere ut fra.

### Flow 4 — UJ-4 «Andreas tar imot en bestilling» (Andreas, innehaver, e-postklient)

1. Andreas får bestillings-e-posten med tjeneste, adresse, ønsket dato, navn, e-post og telefon (FR-11).
2. Han sjekker luftrom og tidspunkt (utenfor siden).
3. Han bekrefter overfor megleren, fotograferer og redigerer bildene.
4. Han sender bildene som lenke på e-post (utenfor siden).
5. **Klimaks:** e-posten har alt han trenger, så han slipper å ringe tilbake. Det forutsetter at hvert skjemafelt er påkrevd og validert (FR-9), at adressefeltet ber om gate, nummer og sted, og at tjenestenavnet alltid står med.

Feilvei: e-posten havner i søppelpost. Testes ved lansering (SM-5). Uklar adresse: Andreas må spørre; måles i SM-6.

## Inspiration & Anti-patterns

Kilde: brainstorming §7 og addendum §5 (oslodroneogfoto.no lest som tekst, ikke vurdert visuelt) og konkurranseanalysen. Funn om design er lest ut av tekst og kode og er uverifisert; layout bør sjekkes visuelt mot konkurrentene (Q-16).

**Lånt fra oslodroneogfoto.no, tilpasset**

- **Tillitslinje under hovedbildet.** Hos dem: svartid og «Uforpliktende». Hos Dimmen: bare det Andreas kan love (dekning, svartid og leveringstid), ingen stjerner, ingen «uforpliktende».
- **Pris med og uten mva.** Hos dem totalpris først og eks. mva. under. Hos Dimmen er Q-1 avklart: prisen er endelig, med «Ingen mva. i tillegg» (FR-4).
- **Bestilling med tjenesten forhåndsvalgt.** Hos dem `?service=`. Samme mekanisme hos Dimmen, og kunden kan bytte tjeneste på stedet.
- **Portefølje delt etter tjeneste, med kategori under bildet.** Hos Dimmen er tjenestenavnet en lenke til Tjenester.
- **Rolig, redaksjonell tekststil** med små etiketter og tynne skillelinjer.
- **Tydelig kunde (2026-12-10).** Hos dem snakker teksten til meglere og profesjonelle bestillere. Hos Dimmen begynner forsiden med «For eiendomsmeglere og boligselgere.», og hovedoverskriften er «Dronefoto og video til boligsalg, levert på 1–3 dager.».
- **Nummererte seksjoner (2026-12-10).** Hos dem nummererte tjenester og menypunkter. Hos Dimmen et dempet nummer foran småoverskriftene, i monospace og sammen med koordinatene over hovedoverskriften, som en flylogg.
- **Én person i front (2026-12-10).** Hos dem går henvendelsen «direkte til» innehaveren. Hos Dimmen heter menypunktet «Om», og siden har overskriften «Om Andreas».

**Gjort annerledes**

- Tillit bygges på Andreas på Om oss, med sertifikater og erfaring, ikke på kundelogoer og omtaler (de finnes ikke).
- Egen Tjenester-side i stedet for priser som ankerseksjon på en lang forside.
- Fem definerte felt i stedet for ett fritekstfelt.
- Fire tjenester i stedet for seks.
- Eget uttrykk i stedet for deres «Hele historien. Fra bakken og opp.»: grafitt, dronen i logoen og overgangen, og enkle overskrifter i én skrift og én tykkelse. Den kursive serifen på andre linje er fjernet (2026-12-10), fordi den var nesten lik deres (samme skrift, samme to-linjers oppsett). Begrunnelsen står i `DESIGN.md`, «Overskriftsstil».

**Ikke for proft.** Andreas er amatør, og favorittsiden hans er «litt for proff» (NFR-8). Dimmen holder seg enklere og varmere:

| Oslo Drone og Foto (research) | Dimmen |
|---|---|
| Mørkeblå palett med blågrønn aksent, Georgia og Inter | Grafitt, systemfont i én tykkelse i overskriftene, monospace i småoverskriftene, én lys knapp |
| Korn, drivende hero, marquee, scroll-reveal, uskarphet | Rolig husfilm som kan pauses, droneovergang og diskret innglidning; alt slås av med «reduser bevegelse» |
| Seks tjenester, ankerseksjoner, mange etiketter | Fire tjenester, få seksjoner, få knapper |
| Kundelogoer, selvrapportert «Google 5,0» uten antall | Ingen omtaler, Andreas som navngitt person |
| Fritekstskjema | Fem felt, én tydelig knapp |

**Anti-mønstre fra konkurrentene (research)**

- **Defekte skjemaer og døde knapper** (reCAPTCHA-feil hos Kvadratfoto, døde knapper hos Nyebilder): skjemaene testes ved lansering, alle tilstander er spesifisert over.
- **Loopet bakgrunnsvideo i hero** (Foss) og animert Lottie-logo (Kvadratfoto): ikke i v1, kan skade LCP.
- **Karuseller** (Kvadratfoto): rutenett og lightbox i stedet.
- **Rotete skriftblanding** (Foss): én skriftfamilie, med monospace bare i småoverskriftene.
- **Umerket pris eller «fra»-pris uten innhold**: pris står med «Ingen mva. i tillegg» og hva som er inkludert.
- **Selvrapporterte stjerner og tall uten kilde:** ikke brukt.
- **Ingen leveringstid og bruksrett** (de fleste): synlig på Tjenester.

## Responsive & Platform

Mobil først, enkelt oppsett. Skissen er testet på 375 px og 1440 px. Brytepunktene er de samme som i `DESIGN.md.Layout & Spacing`. Bredder og oppsett står i `DESIGN.md.Layout & Spacing`; her er det som endrer oppførsel.

| Bredde | Endring |
|---|---|
| 360 px (minste, NFR-2) | Én kolonne. Menyknapp. Sticky bestillingsknapp i full bredde. Galleri i én kolonne. Ingen innhold skjult under knappen. |
| under 600 px | Galleri i én kolonne. Tjenestevalg i én kolonne. E-post og telefon under hverandre. |
| fra 600 px | Galleri i to kolonner, tjenestevalg og e-post/telefon i to kolonner. |
| fra 900 px | Åpen meny og «Bestill tjeneste» i toppfeltet; den faste knappen nederst forsvinner. Prisliste og tjenester i to kolonner, oppsummering ved siden av bestillingsskjemaet, bunnseksjon i to kolonner. |
| fra 1000 px (høyst 1180 px innhold) | Galleri i tre kolonner. |

Nettlesere: gjeldende Chrome, Safari, Firefox, Edge og Opera (NFR-2). Bevegelse og scroll-drevet effekt har reserve (`@supports`, addendum §2). Ingen plattformspesifikke mønstre (ikke app, ikke PWA).

## Åpne punkter

Ingen av disse stopper arbeidet med arkitekturen. De fleste må avklares før lansering eller før den aktuelle delen bygges.

1. **Bevegelse som kan slås av.** `prefers-reduced-motion` slår av husfilm, droneovergang og innglidning. Husfilmen har i tillegg en synlig pauseknapp. Ingen egen bryter for hele siden i v1.
2. **Pronomen.** «Vi» (prototypen) eller «Dimmen»/«jeg» (forslaget). Andreas bestemmer sammen med tekstene (FR-2, FR-20).
3. **Pris og mva-visning.** Avklart (Q-1): «Ingen mva. i tillegg». Prisen vises ikke på Forside (FR-2).
4. **Farger og logo.** Avklart: grafitt og dronesymbolet er godkjent av Andreas (Q-16). Feilfargen er `{colors.error}`, og feil vises alltid også med tekst.
5. **Tjenestesidene (FR-31) er ikke tegnet** i designforslag 1. De bygges med sidetoppen og tjenesteseksjonen fra Tjenester, utvidet med flere bilder.
6. **Tidsjekk mot spam og autofyll.** Avklart i arkitekturen (AD-8): minstetiden er 3 sekunder og kontrolleres på serveren. En stoppet innsending får en vanlig feilmelding med telefon og e-post, ikke en falsk bekreftelse. Terskelen prøves med autofyll på ekte telefon.
7. **Innhold uten JavaScript.** Avklart i arkitekturen (AD-14): de offentlige sidene bygges til HTML fra Innholdsfilen og kan leses uten JavaScript.
8. **Drone i logo og meny (FR-34) og landingslys (FR-37)** er Should og ikke tegnet i designforslag 1. Se Interaction Primitives for oppførselen.
9. **Resterende reviewfunn (validering 2026-12-01).** Se [validation-report.md](validation-report.md). Kritiske og høye funn er rettet eller står som åpne punkter her. Middels og lave funn i [review-accessibility.md](review-accessibility.md) og [review-rubric.md](review-rubric.md) er ikke systematisk behandlet. Arkitektur og oppgaver tar dem med som akseptansekriterier, og [review-prd.md](review-prd.md) tas med som akseptansekriterier i arkitektur og stories.
