---
title: "EXPERIENCE: Dimmen Dronefoto"
status: final
created: 2026-11-22
updated: 2026-11-29
name: Dimmen Dronefoto
sources:
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - .docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md
  - .docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/farger-og-logo-v2.html
  - .docs/planning-artifacts/research/competitive-dimmen-dronefoto-konkurrenter-2026-11-21/research.md
design: DESIGN.md
---

# Dimmen Dronefoto – Experience Spine

> Ferdigstilt 2026-11-29. Fanger det som er bestemt i PRD, addendum, brainstorming og prototypen, og merker hull med [ASSUMPTION]. PRD-en gjelder foran alt annet; denne filen gjentar ikke PRD-tekst, men viser hvilket krav (FR/NFR) hver flate leverer. Paret med `DESIGN.md` (utseende). Prototypen `farger-og-logo-v2.html` er komposisjonsreferanse for Forside, Tjenester-rad, Bestilling og Galleri. Denne filen og `DESIGN.md` vinner ved uenighet med prototypen og skissene.

## Foundation

Statisk nettside, norsk bokmål (NFR-6), mobil er primær fra 360 px (NFR-2). Ren HTML, CSS og JavaScript uten rammeverk og uten UI-bibliotek (addendum §2), så det er ingen komponentbibliotek å arve fra. `DESIGN.md` eier utseendet; tokens refereres her som `{colors.gold}`, `{typography.button}`, `{spacing.tap-min}`. Siden setter ingen cookies (NFR-4), har ingen innlogging og ingen betaling. Nettsiden leverer ikke bilder: den tar imot en bestilling, og Andreas sender bildene selv på e-post.

Posture: en liten, ærlig aktør med én person bak, ikke en stor leverandør (NFR-8). Hovedløpet er ett: velg tjeneste, skriv fem felt, send, få bekreftelse.

## Information Architecture

Fem sider (PRD §6.1), en bestillingsvisning som ikke ligger i menyen, og en bunnseksjon på alle sider. Hver rad sier hvilke krav flaten leverer og hvilken reise som lander der.

| Flate | Nås fra | Formål | Leverer | Reise |
|---|---|---|---|---|
| **Forside** `/` | Logo, meny, lenke utenfra | Forklare på noen sekunder hva Dimmen gjør og få kunden til bestillingsknappen | FR-1, FR-2, FR-3, FR-28 | UJ-1, UJ-2, UJ-3 (start) |
| **Tjenester** `/tjenester` | Meny, «Se alle tjenester» på Forside, tjenestenavn under Galleri-bilde | Fire tjenester med pris, inkludert, levering, bruksrett, dekning, trygghet | FR-4, FR-5, FR-6, FR-7 (usynlig) | UJ-2 |
| **Galleri** `/galleri` | Meny, Forside | Bevis på kvalitet i rutenett med forstørrelse | FR-15, FR-16, FR-17, FR-18 | UJ-3 |
| **Om oss** `/om-oss` | Meny | Andreas som ekte person, sertifikater og erfaring | FR-20 | UJ-3 |
| **Kontakt** `/kontakt` | Meny | E-post, telefon og lenke til bestilling | FR-21 | UJ-2 (gren) |
| **Bestillingsvisning** `/bestill` | Bestillingsknapp, tjenesterad, lenke på Kontakt | Bestillingsskjema med fem felt, bekreftelse på siden | FR-6, FR-8, FR-9, FR-10, FR-14 | UJ-1, UJ-2, UJ-3 (slutt) |
| **Bunnseksjon** (alle sider) | Scroll til bunnen | Kontaktskjema, FAQ, personvernlenke, sosiale lenker | FR-22, FR-23, FR-24, FR-30 *(Should)* | UJ-2 |
| **Personvern** `/personvern` | Bunnseksjon, begge skjemaene | Kort personvernerklæring | FR-24 | sidesteg i UJ-1 og UJ-2 |
| **Lightbox** (over Galleri) | Trykk på Galleri-bilde | Forstørret bilde | FR-15 | UJ-3 |
| **Bestillings-e-post til Andreas** (utenfor siden) | Sendt bestilling | Alt Andreas trenger for å bekrefte | FR-11, FR-14 | UJ-4 |
| **Bekreftelses-e-post til kunden** (utenfor siden) | Sendt bestilling | Oppsummering og hva som skjer videre | FR-12 | UJ-1 |

[ASSUMPTION: stiene er forslag (/tjenester, /galleri, /om-oss, /kontakt, /bestill, /personvern). Tjenesten forhåndsvelges med ?service=boligfoto, video, tomt-naeringsbygg eller annet-dronefoto, slik oslodroneogfoto.no gjør (addendum §5).]

**Skisser.** Forslag til layout, ikke spesifikasjon. Ved uenighet vinner `DESIGN.md` og denne filen.

| Skisse | Viser | Avvik fra spesifikasjonen |
|---|---|---|
| [Tjenester](.working/key-tjenester.html) | Fire tjenester, faktaliste, bunnseksjon | Viser tjenestene som kort i to kolonner, ikke tjenesterader (åpent punkt) |
| [Tjenester med veileder](.working/key-tjenester-veileder.html) | Veilederen (Could) | Samme som over |
| [Galleri](.working/key-galleri.html) | Rutenett og lightbox | Lightbox er en `div` i skissen; siden bruker `<dialog>` |
| [Om oss](.working/key-om-oss.html) | Presentasjon av Andreas | Teksten er utkast (Q-15) |
| [Kontakt](.working/key-kontakt.html) | Kontaktkort og skjema | Kart, kopier-knapper, tillitsblokk, skjema i hoveddelen og «Takk!» med droneanimasjon er ikke besluttet og bygges ikke ut fra skissen. «Send melding» står på lys flate og har derfor ink-kant |

Forside og bestillingsvisning har bare prototypen. Personvern og 404 bygges ut fra tabellene her. Skissene oppfyller ikke alle krav til fokus og statusmeldinger.

**Navigasjon.** Menyen har Forside, Tjenester, Galleri, Om oss og Kontakt (brainstorming §3; Prosess tatt ut 2026-11-29, PRD Q-5). Prototypen har bare logoen som lenke til Forside; begge fungerer, og menyen har Forside i tillegg. Bestillingsvisningen og Personvern står aldri i menyen. Bestillingsknappen og bunnseksjonen finnes på alle sider. Ingen drop-down, ingen undermenyer, ingen søk.

**Bestillingsvisning: egen side eller dialog.** PRD lot dette stå åpent (ordliste, §3). Avgjort av ML 2026-11-22: egen side på `/bestill`, ikke dialog. Begrunnelse: (1) den virker uten dialog-teknikk, har en delbar lenke og en bakoverknapp som gjør det folk forventer; (2) på mobil med tastatur og datovelger i bilen (UJ-1) er en hel side enklere enn en dialog med fokusfelle og skjermtastatur; (3) forhåndsvalg via URL er gratis (`?service=`, FR-6); (4) «skjul bestillingsknappen når send-knappen er synlig» (FR-13) blir enkelt, fordi bestillingsknappen ikke vises på siden i det hele tatt. Prisen er at kunden forlater siden hun var på; hun kommer tilbake med bakoverknappen.

**Lukkingen.** Hver flate over har en reise, og hver reise ender på en flate. To avvik: Personvern er et sidesteg (ingen reise lander der som mål), og Kontakt nås bare som gren i UJ-2 (hovedløpet i UJ-2 bruker bunnseksjonen).

## Voice and Tone

Mikrotekst. Merkestemmen (rolig, varm, enkel) ligger i `DESIGN.md.Brand & Style`. Norsk bokmål. Korte setninger, du-form, ingen utropstegn, ingen emojier. Dimmen sier hva som skjer og ikke mer. Eksemplene er forslag, og Andreas godkjenner tekstene før lansering (FR-2, FR-23).

| Do | Don't |
|---|---|
| «Dimmen tar bildene med egen drone og sender dem til deg på e-post.» | «Vi leverer droner», «Dronen kommer til deg», alt som får Dimmen til å virke som en dronetjeneste (PRD §4.11) |
| «Bestill foto» (bestillingsknapp) | «BESTILL NÅ!», «Få tilbud» |
| «Send bestilling» (send-knapp) · «Sender …» | «Bestill foto» på send-knappen (forveksles med bestillingsknappen) |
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
| Sending feilet | «Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.» (med lenker, fra Innholdsfilen, FR-21) |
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
| **Bestillingsknapp** (`button-order`) | Alle sider unntatt bestillingsvisningen (FR-13, FR-17) | Lenke til `/bestill`, utseende som knapp. Etikett «Bestill foto». Sticky nederst, følger med under scrolling og blir liggende nederst i bunnseksjonen. Fra Tjenester-raden, Forside eller Galleri er standard tjeneste Boligfoto [ASSUMPTION]. Aldri to gylne knapper synlig samtidig (FR-13). |
| **Send-knapp** (`button-send`) | Bestillingsvisningen | Sender skjemaet. Under sending «Sender …», med `aria-disabled="true"` (ikke `disabled`, som kan ta fokus fra knappen). Nye trykk og Enter ignoreres i koden, mot dobbeltsending. Ved suksess byttes den ut med **bekreftelsen** på samme sted (FR-10). Ved feil beholdes alt innhold, knappen blir aktiv igjen og en melding vises over den. |
| **Bekreftelse** (`confirmation`) | Bestillingsvisningen | «Bestilling sendt kl. HH:MM» med hake. Vises bare etter at sendingen har lyktet. Klokkeslettet er sendetidspunkt i 24-timersformat med kolon, satt av nettleseren (ikke `toLocaleTimeString`, som kan gi punktum). Blir stående til kunden forlater siden; den går ikke tilbake til «Bestill foto» etter noen sekunder, slik prototypen demonstrerer. Feltene låses. [ASSUMPTION: en tekstlenke «Ny bestilling» låser opp og tømmer skjemaet.] |
| **Tjenesterad** (`service-row`) | Tjenester | Hele raden er en lenke til `/bestill?service=…` (FR-6). Pris og mva-merking hentes fra Innholdsfilen (FR-4, FR-29). Ingen pris ved rader uten avklart mva (Q-1). Tjeneste uten Galleri-bilde viser rad uten miniatyr. |
| **Valgt tjeneste** | Bestillingsvisningen | «Valgt tjeneste: Video» som tekst, med knappen «Bytt tjeneste». Den åpner fire alternativer (radioknapper) på stedet, så kunden kan bytte uten å gå tilbake (FR-6, FR-8). Valget oppdaterer teksten og `?service=` uten ny innlasting, og den nye teksten leses opp i en polite-region (se Statusmeldinger). Prototypen sender kunden tilbake til Tjenester; PRD overstyrer. |
| **Skjemafelt** (`field`) | Bestillingsskjema, kontaktskjema | Synlig etikett over feltet (FR-8, NFR-3). Bestilling: adresse (`autocomplete="off"`, siden det er eiendommens adresse), ønsket dato (datovelger med `min` = i dag), navn, e-post (`type=email`), telefon (`type=tel`). [ASSUMPTION: navn, e-post og telefon får `autocomplete` slik at telefonen kan fylle ut (UJ-1, i bilen). Prototypen slår autofyll av.] Validering ved sending (FR-9): første ugyldige felt får fokus, og feilmelding står ved hvert ugyldig felt. Ved retting fjernes meldingen på feltet når verdien er gyldig. Skjult honeypot-felt (FR-14) er utenfor tabulatorrekkefølgen og skjult for skjermleser. |
| **Kontaktskjema** (i bunnseksjonen `footer`; felt `field-on-night`; knapp «Send melding» `button-contact-send`) | Bunnseksjon, alle sider | Navn, e-post og melding (FR-22, Q-14), uten valgknapper og adressefelt, så det ikke forveksles med bestillingen. Sendingsmønster som bestillingsskjemaet (sender, sendt, feilet), men «Melding sendt kl. HH:MM» står som tekst under knappen, ikke i en gylden flate, og fokus flyttes ikke. Lenke til personvernerklæring ved skjemaet (FR-24). |
| **FAQ-element** (`faq-item`) | Bunnseksjon | `<details>`: Enter/mellomrom åpner og lukker. Flere kan stå åpne. Minst fire spørsmål (FR-23). Svaret om dårlig vær: «Da flytter vi oppdraget til første egnede dag.» (omskrives etter pronomenvalget under). Betalingsmåte omtales ikke. Fungerer uten JavaScript. |
| **Navigasjon** | Alle sider | Skrivebord: åpen liste. Mobil: menyknapp (`aria-expanded`) som åpner et panel som skyver innholdet ned. Esc eller nytt trykk lukker panelet og setter fokus tilbake på knappen. Gjeldende side har `aria-current="page"` og understrek. |
| **Tillitslinje** (`trust-line`) | Forside under hovedbildet | Ren tekst, ingen lenker. Innholdet er bare løfter Andreas kan holde (FR-3). |
| **Galleri-rutenett og -bilde** (`gallery-grid`, `gallery-tile`) | Galleri, delvis Forside | Trykk på bildet åpner lightbox, aldri bestilling (FR-17). Under bildet: beskrivelse, tjenestenavn som lenke til Tjenester (FR-16), kreditering. Ingen pris. Bildene lastes sent (`loading="lazy"`), unntatt hovedbildet på Forside (NFR-1). Ingen filter i v1 [ASSUMPTION: åtte bilder trenger ikke filter; tjenestenavnet fungerer som kategori]. |
| **Lightbox** (`lightbox`) | Galleri | Åpnes fra bildet. Lukkes med Esc, med «Lukk»-knappen og med trykk på mørk bakgrunn (FR-15). Fokus flyttes til «Lukk» ved åpning og tilbake til bildet som åpnet den. Viser bilde og kreditering. [ASSUMPTION: ingen forrige/neste-piler i v1; kunden lukker og velger et nytt bilde.] |
| **Kreditering** (`credit`) | Galleri-bilder og lightbox | Ren tekst «Foto: Dimmen Dronefoto» (FR-28). [ASSUMPTION: bare på Galleri og i lightbox, ikke på Forside og Tjenester, der bildene er illustrasjon.] |
| **Faktaliste** | Tjenester | Etikett og tekst for inkludert, leveringstid, bruksrett, dekningsområde og trygghet (FR-5). [ASSUMPTION: én felles liste som gjelder alle fire tjenestene, så lenge Innholdsfilen ikke skiller dem.] Inkludert: alle bildene, redigert. Leveringstid: 1–3 dager etter at bildene er tatt. Reisetillegg nevnes ikke. Bruksrett: «Du kan bruke bildene så lenge du vil, til det du ønsker.» (ordlyden godkjennes av Andreas, Q-3). Prisvisningen venter på Q-1. |
| **Veileder «Finn riktig tjeneste»** *(Could)* | Tjenester | Bygges bare hvis det blir tid. To spørsmål (motiv og foto/video/begge). Video gir Video; foto gir Boligfoto, Tomt/næringsbygg eller Annet dronefoto etter motiv; begge gir begge. Lukkbar. Resultatet leses opp i en polite-region. Uten JavaScript vises den ikke, og tjenestelisten virker som før. |
| **Profilkort** | Om oss | Bilde (hvis det finnes), navn, kort presentasjon og liste over sertifikater og erfaring (FR-20). |

## State Patterns

| Tilstand | Flate | Behandling |
|---|---|---|
| Skjema tomt | Bestilling, kontakt | Etiketter og plassholder-eksempler synlige. Send-knappen er aktiv (ikke deaktivert), så kunden ser feilmeldingene i stedet for en stum knapp. |
| Valideringsfeil | Bestilling, kontakt | Ingen sending. Feilmelding ved hvert ugyldig felt (FR-9), 2 px kant (ink; `{colors.on-night}` i bunnseksjonen, `DESIGN.md.Components`), fokus på første felt. Ikke bare farge (NFR-3). Det som er skrevet står igjen. |
| Sender | Bestilling, kontakt | Send-knappen viser «Sender …» og har `aria-disabled="true"`. Teksten skrives også i skjemaets statusregion. Feltene er skrivebeskyttet (`readonly`, ikke `disabled`). |
| Sendt | Bestilling | Send-knappen blir «Bestilling sendt kl. HH:MM» på samme sted (FR-10). Teksten under: «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.» [ASSUMPTION: teksten kan også si «Du får svar innen 24 timer.»] Samme tekst skrives i statusregionen, og fokus flyttes til bekreftelsen. |
| Sendt | Kontakt | «Melding sendt kl. HH:MM» skrives i statusregionen under knappen. Fokus flyttes ikke. |
| Sending feilet | Bestilling, kontakt | Feilmeldingen skrives i feilregionen (`role="alert"`) over send-knappen, som finnes tom fra før. Innholdet beholdes, ingen «sendt» (FR-10, UJ-1 kant). Knappen er aktiv for nytt forsøk. Telefon og e-post til Andreas som reserve. I bunnseksjonen står meldingen i `{colors.on-night}`. |
| Galleri med få bilder | Galleri, Forside | Rutenettet bruker `auto-fill`, så ett eller to bilder blir ikke strukket. Ingen tomme plassholdere og ingen «flere bilder kommer». Forside viser minst tre (FR-2); under tre bilder er Forside ikke klar for lansering. |
| Tjeneste uten bilde | Forside, Tjenester | Kort viser en blå flate med spill-av-sirkel (Video); tjenesterad utelater miniatyr. |
| Bilde laster | Alle | Beholderen har fast størrelse og `{colors.blue}` som bakgrunn, så ingenting hopper (CLS, NFR-1). Hovedbildet på Forside lastes først og ikke utsatt. |
| Bilde feiler | Alle | Blå flate beholdes og alternativ tekst står. Ingen ødelagt-bilde-ikon. |
| Manglende JavaScript | Alle | Innhold, meny, FAQ og tjenesteliste virker uten JavaScript. Menypanelet er åpent. Galleri-bilder er vanlige lenker til bildefilen. Bestillings- og kontaktskjemaet vises ikke; i stedet står «Bestilling krever JavaScript» med telefon og e-post (lenker). [ASSUMPTION: klokkeslett, spamvern (FR-14) og sending uten ny side krever JavaScript, så skjemaene har ingen reserve uten det.] |
| Utenfor dekning | Bestilling, Tjenester, Forside | Ingen automatisk sjekk (adressen er fritekst). Dekningsområdet står i tillitslinjen, i faktalisten og som hjelpetekst under adressefeltet (UJ-2 kant, SM-C1). Bestilling blokkeres ikke. |
| Luftromsrestriksjon | Tjenester, bekreftelses-e-post | Forbeholdet står i faktalisten (FR-5). Siden lover ikke at dronen kan fly overalt. |
| Ingen anmeldelser | Alle | Siden har ingen tom «Omtaler»-seksjon og sier ingenting om dem (UJ-3 kant). Tillit bygges med Galleri og Om oss. |
| Profilbilde mangler | Om oss | Seksjonen vises uten bilde, ikke med plassholder, til Andreas leverer et (Q-15). |
| Side finnes ikke | 404 | [ASSUMPTION: enkel side som sier at siden ikke finnes, med lenker til Forside og bestilling.] |
| Fokus | Alle | Synlig ring på alt som kan få fokus, valgt etter underlag (`DESIGN.md.Components`, Fokusmarkering). |
| Hover | Menylenker, tjenesterad, bestillingsknapp | Understrek, `{colors.row-hover}`, 2 px løft. Ingen hover-avhengig funksjon. |

## Interaction Primitives

- **Bestillingsknappen som følger med.** Sticky nederst i vinduet. Mobil: full bredde minus 16 px kant. Skrivebord: forankret til høyre. Når kunden nærmer seg bunnen, slutter den å følge med og blir liggende nederst i bunnseksjonen, gylden mot `{colors.night}` (FR-13). Den bevegelsen er ingenting mer enn sticky-posisjonens naturlige hvile; en ekstra «synkende» bevegelse hører til lysshowet (Should). [ASSUMPTION]. Siste innhold har `{spacing.footer-clearance}` under seg, og `scroll-padding-bottom` på siden er minst 88 px, så fokuserte elementer ikke havner under knappen (FR-13: skjuler ikke innhold på 360 px).
- **Én gylden knapp om gangen (FR-13).** På bestillingsvisningen er send-knappen den eneste gylne knappen, og bestillingsknappen vises ikke. Bunnseksjonens «Send melding» er gjennomsiktig.
- **Ikke i versjon 1:** «Flyvær i dag», bildesammenligning i Galleri, og valgknapper og adressefelt i kontaktskjemaet (ML 2026-11-29). Lysshowet er fortsatt Should og veilederen Could.
- **Forhåndsvalg.** Tjenesterad og bestillingsknapp åpner `/bestill?service=…`. Uten parameter er Boligfoto valgt [ASSUMPTION].
- **Tastatur.** Tab-rekkefølge: hopp-lenker («Hopp til innhold», «Hopp til bestilling»), header og meny, innhold, bestillingsknappen, bunnseksjonen. Bestillingsknappen står i DOM-en rett etter innholdet og før bunnseksjonen, så den nås uten å passere skjemaene i bunnen [ASSUMPTION]. Enter og mellomrom aktiverer knapper. Esc lukker lightbox og mobilmeny. Piltaster bytter mellom tjenestealternativene (native radioknapper). Hele bestillingsløpet og Galleri kan brukes uten mus (NFR-3).
- **Lightbox.** Native `<dialog>` med `showModal()`: Esc, fokusfelle og bakgrunn følger med. Trykk på bakgrunnen lukker.
- **Scroll.** Standard nettleserscroll. Ingen scroll-jacking, ingen parallakse. `scroll-behavior: smooth` bare uten `prefers-reduced-motion`.
- **Lysshow (Should, FR-26).** Rolig toning fra lys topp til mørk bunn. Siden er helt brukbar uten den (statisk overgang). Bevegelsen er bare `opacity` og `transform` på dekorlag, og den påvirker ikke tekstflater. Kunden kan slå den av: [ASSUMPTION: via nettleserens eller systemets «reduser bevegelse» (`prefers-reduced-motion`), uten egen bryter i v1. Hvis PRD mener en synlig bryter, er det et åpent punkt.]
- **`prefers-reduced-motion: reduce`.** Ingen hover-løft, ingen sprett, ingen smooth scroll, ingen scroll-drevet animasjon, bare fargeovergang (FR-26, NFR-3).
- **Lyd og video.** Ingen lyd. Ingen video som starter selv. (Lydsignal, sprettende knapp og hero-video er Could, PRD §6.2; hvis de bygges, er lyd av som standard.)
- **Forbudt:** karuseller, popup-vinduer, chat-widgets, informasjonskapsel-banner (siden setter ingen, NFR-4), nedtellinger, «bare i dag»-presspråk, scroll-hijacking, marquee, kornete bakgrunner, automatisk avspilling.

## Accessibility Floor

Oppførsel. Visuell kontrast ligger i `DESIGN.md.Colors`. Nivå: WCAG 2.1 AA (NFR-3, [ASSUMPTION: nivået er AA, som i PRD]).

- Tekst og bakgrunn følger kontrasttabellen i `DESIGN.md`. Bunnseksjonen er dekket (FR-22). Ikke-tekst (feltkant, fokusring) minst 3:1.
- `lang="nb"` på alle sider. Én `h1` per side, overskrifter i rekkefølge. Landemerker: header, nav, main, footer.
- Synlig fokusmarkering overalt, også på lenker, FAQ-`summary`, galleribilder, radioknapper, menyknapp, hopp-lenker og Lukk i lightbox. Ringen velges etter underlag: ink på lys flate, on-night på natta, dobbel ring på gull, foto, overlay og gradient (`DESIGN.md.Components`, Fokusmarkering).
- Alle skjemafelt har synlig etikett og er koblet til feltet (`for`/`id`). Feilmeldinger er koblet med `aria-describedby`, felt får `aria-invalid`.
- Alle informasjonsbilder har alternativ tekst som beskriver bildet. Dekorative miniatyrer har tom `alt`. Beskrivelser nevner ikke adresse, personer eller bilskilt (FR-16).
- Trykkflater er minst 48 × 48 px (lightbox-Lukk minst 44 px). Skjemafelt er 16 px eller større.
- Feil og tilstander vises aldri bare med farge. Gull er aldri bærer av informasjon alene.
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

1. Kari åpner lenken fra en kollega. Forsiden viser logo, forklaringen, tillitslinjen og den gylne bestillingsknappen uten scrolling på 390 × 844 (FR-1).
2. Hun trykker «Bestill foto». `/bestill` åpnes med «Valgt tjeneste: Boligfoto».
3. Hun fyller adresse, ønsket dato, navn, e-post og telefon. Telefonen fyller ut navn, e-post og telefon.
4. Hun trykker «Send bestilling». Knappen viser «Sender …».
5. **Klimaks:** knappen blir «Bestilling sendt kl. 14:32» på samme sted, uten ny side (FR-10). Under står «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.»
6. Hun får bekreftelses-e-posten (FR-12). Andreas bekrefter tidspunktet og sender senere bildene som lenke.

Feilvei: mister dekning ved sending. Meldingen «Bestillingen ble ikke sendt …» vises over knappen, alt hun skrev står igjen, og «sendt» vises ikke. Hun prøver igjen når dekningen er tilbake, eller ringer. Valideringsfeil (for eksempel dato i fortiden): feltmelding og fokus på feltet, ingenting sendes.

### Flow 2 — UJ-2 «Ola vurderer prisen før han tar kontakt» (Ola, privat boligselger, laptop, kommer fra Google)

1. Ola kommer fra Google til Forside og leser forklaringen. Siden viser ingen pris her (FR-2).
2. Han åpner Tjenester i menyen.
3. **Klimaks:** fire tjenester med pris og mva-merking og, rett under, hva som er inkludert, leveringstid, bruksrett, dekningsområde og trygghet. Han trenger ikke spørre (FR-4, FR-5).
4. Han trykker raden Boligfoto, og bestillingsvisningen åpnes med tjenesten valgt. Eller: han scroller til bunnseksjonen, leser FAQ og sender et spørsmål. Skjemaet svarer «Melding sendt kl. HH:MM» (FR-22, FR-23). Eller: han går til Kontakt og ringer (FR-21).

Feilvei (utenfor dekning): adressen hans er i en kommune som ikke står i listen. Dekningsområdet står i tillitslinjen, i faktalisten og under adressefeltet. Han ser det før han bestiller og forlater siden uten å sende en bestilling som ikke kan tas (SM-C1).

### Flow 3 — UJ-3 «Kari sjekker om Dimmen er til å stole på» (Kari, megler, mobil eller laptop)

1. Kari står på Forside og har ikke bestilt ennå. Hun åpner Galleri.
2. Hun ser bildene i rutenett og trykker på ett. Lightbox åpner det stort. Hun lukker med Lukk eller Esc.
3. Hun trykker tjenestenavnet under et bilde og kommer til Tjenester (FR-16).
4. Hun åpner Om oss: bilde, navn, sertifikater og erfaring (FR-20).
5. **Klimaks:** hun ser faktiske bilder og en ekte person med dokumentert erfaring.
6. Hun trykker «Bestill foto» og bestiller (Flow 1).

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
- **Pris med og uten mva.** Hos dem totalpris først og eks. mva. under. Hos Dimmen samme tanke, men den avhenger av Q-1; privatpersoner ser pris inkl. mva (FR-4).
- **Bestilling med tjenesten forhåndsvalgt.** Hos dem `?service=`. Samme mekanisme hos Dimmen, og kunden kan bytte tjeneste på stedet.
- **Portefølje delt etter tjeneste, med kategori under bildet.** Hos Dimmen er tjenestenavnet en lenke til Tjenester.
- **Rolig, redaksjonell tekststil** med små etiketter og tynne skillelinjer.

**Gjort annerledes**

- Tillit bygges på Andreas på Om oss, med sertifikater og erfaring, ikke på kundelogoer og omtaler (de finnes ikke).
- Egen Tjenester-side i stedet for priser som ankerseksjon på en lang forside.
- Fem definerte felt i stedet for ett fritekstfelt.
- Fire tjenester i stedet for seks.
- Eget uttrykk i stedet for deres «Hele historien. Fra bakken og opp.»: solnedgangen, navnet og den gylne knappen.

**Ikke for proft.** Andreas er amatør, og favorittsiden hans er «litt for proff» (NFR-8). Dimmen holder seg enklere og varmere:

| Oslo Drone og Foto (research) | Dimmen |
|---|---|
| Mørkeblå palett med blågrønn aksent, Georgia og Inter | Off-white og dus blå, én systemfont, ett gull |
| Korn, drivende hero, marquee, scroll-reveal, uskarphet | Én rolig overgang, utenom det ingen effekter |
| Seks tjenester, ankerseksjoner, mange etiketter | Fire tjenester, få seksjoner, få knapper |
| Kundelogoer, selvrapportert «Google 5,0» uten antall | Ingen omtaler, Andreas som navngitt person |
| Fritekstskjema | Fem felt, én tydelig knapp |

**Anti-mønstre fra konkurrentene (research)**

- **Defekte skjemaer og døde knapper** (reCAPTCHA-feil hos Kvadratfoto, døde knapper hos Nyebilder): skjemaene testes ved lansering, alle tilstander er spesifisert over.
- **Loopet bakgrunnsvideo i hero** (Foss) og animert Lottie-logo (Kvadratfoto): ikke i v1, kan skade LCP.
- **Karuseller** (Kvadratfoto): rutenett og lightbox i stedet.
- **Rotete skriftblanding** (Foss): én skrift.
- **Umerket pris eller «fra»-pris uten innhold**: pris merkes inkl. eller eks. mva og sier hva som er inkludert.
- **Selvrapporterte stjerner og tall uten kilde:** ikke brukt.
- **Ingen leveringstid og bruksrett** (de fleste): synlig på Tjenester.

## Responsive & Platform

Mobil først, enkelt oppsett. Prototypen er tegnet på 390 px. Bredder og oppsett står i `DESIGN.md.Layout & Spacing`; her er det som endrer oppførsel.

| Bredde | Endring |
|---|---|
| 360 px (minste, NFR-2) | Én kolonne. Menyknapp. Sticky bestillingsknapp i full bredde. Galleri i én kolonne. Ingen innhold skjult under knappen. |
| under 420 px | Tjenesterad uten miniatyr. |
| fra 640 px | Åpen meny, to kolonner i hero og bunnseksjon, to kolonner for tjenestekort [ASSUMPTION: fire kort i 2 × 2; fire i bredden på skrivebord vurderes visuelt], bestillingsknappen forankres til høyre (minst 240 px). Galleri flere kolonner (`auto-fill`, 250 px). |
| skrivebord (høyst 1200 px innhold) | Samme oppsett, mer luft. Bestillingsskjemaet er høyst 520 px bredt. |

Nettlesere: gjeldende Chrome, Safari, Firefox, Edge og Opera (NFR-2). Bevegelse og scroll-drevet effekt har reserve (`@supports`, addendum §2). Ingen plattformspesifikke mønstre (ikke app, ikke PWA).

## Åpne punkter

Ingen av disse stopper arbeidet med arkitekturen. De fleste må avklares før lansering eller før den aktuelle delen bygges.

1. **Lysshowets «kan slås av».** Er `prefers-reduced-motion` nok, eller skal siden ha en synlig bryter? (FR-26)
2. **Pronomen.** «Vi» (prototypen) eller «Dimmen»/«jeg» (forslaget). Andreas bestemmer sammen med tekstene (FR-2, FR-20).
3. **Pris og mva-visning.** Beløpene er låst, men mva-merkingen venter på Q-1. Ingen pris publiseres før svaret.
4. **Farger, logo og feilfarge.** Andreas godkjenner paletten og velger dronesymbol eller sol (Q-16). Siden har ingen feilfarge.
5. **Tjenester: rader eller kort.** Spesifikasjonen sier tjenesterader, skissene viser kort. ML velger før siden bygges; rader gjelder til noe annet er sagt.
6. **Tidsjekk mot spam og autofyll.** En tidsjekk i JavaScript (addendum §2) må tåle at telefonen fyller hele skjemaet på noen sekunder, ellers avvises ekte bestillinger (UJ-1). Arkitekturen velger terskel.
7. **Innhold uten JavaScript.** Om Innholdsfilen leses med JavaScript eller bygges til HTML ved deploy (addendum §2) avgjør om siden er lesbar uten JavaScript, slik tilstandstabellen krever.
8. **Forrige/neste i lightbox.** Antatt utelatt i versjon 1.
9. **Resterende reviewfunn.** De tre høye tilgjengelighetsfunnene (F-01 til F-03) er rettet i spesifikasjonen. Middels og lave funn i [review-accessibility.md](review-accessibility.md) og [review-rubric.md](review-rubric.md) er ikke systematisk behandlet. Arkitektur og oppgaver tar dem med som akseptansekriterier, særlig F-07 til F-15 (lenker, hopp-lenker, skjema, alternativ tekst, lav skjermhøyde, trykkflater, sidetitler, lightbox).
