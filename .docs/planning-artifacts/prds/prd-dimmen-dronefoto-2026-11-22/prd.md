---
title: "PRD: Dimmen Dronefoto – nettside"
status: final
created: 2026-11-22
updated: 2026-11-29
---

# PRD: Dimmen Dronefoto – nettside
*Arbeidstittel. Antakelser er merket `[ASSUMPTION]` og samlet i §9. Åpne spørsmål (§8) er merket med hva de blokkerer.*

## 0. Dokumentformål

Dette dokumentet beskriver kravene til nettsiden til Dimmen Dronefoto, slik at UX, arkitektur og utvikling (ML) kan bygge den, og slik at Andreas Dimmen kan godkjenne hva som lanseres. Der brainstormingen og briefen er uenige, gjelder brainstormingen og bekreftelsene fra ML 22. november 2026. Kildene er briefen med tillegg (`briefs/brief-dimmen-dronefoto-2026-11-21/`), konkurranseanalysen og tre research-rapporter i `research/` (regelverk, teknisk løsning, kundestemme), og brainstormingen (`brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md`). Ordlisten (§3) styrer ordbruken. Teknisk dybde, palett, logo og avveininger ligger i `addendum.md`.

**Må avklares før lansering:** pris og mva (Q-1), samtykke til bilder (Q-4), hosting (Q-7), skjematjeneste og personvern (Q-10), foretak (Q-11) og tillatelser (Q-13). Se §8.

## 1. Visjon

Dimmen Dronefoto er et nytt, lite firma drevet av Andreas Dimmen som tar dronefoto og dronevideo av bolig, tomt og næringsbygg i Oslo og omegn. Nettsiden er firmaets første og eneste kanal: logo, sosiale medier og anmeldelser finnes ikke ennå. Den skal la en eiendomsmegler eller boligselger forstå hva som tilbys, hva det koster og hvordan man bestiller, og gi nok tillit til at de bestiller hos en ukjent aktør.

Det som betyr noe for kunden er at oppfølgingen forsvinner. En megler har mange oppdrag samtidig og vil bruke tiden på å selge boliger, ikke på å følge opp dronefoto. Siden skal derfor ha ett enkelt løp: velg tjeneste, skriv inn adresse og ønsket dato, send, og få en bekreftelse. Resten tar Andreas seg av. Det eneste leddet kunden merker som manuelt, er Andreas' bekreftelse av tidspunktet; han svarer på bestillinger og spørsmål innen 24 timer.

Det som gjør siden annerledes er klarhet og tillit. Åpen pris er ikke forskjellen, for de fleste konkurrenter viser pris åpent. Alt står på ett sted (pris, hva som er inkludert, leveringstid, bruksrett, dekningsområde, ansvarsforsikring), og Andreas står som en ekte, navngitt person bak. Siden er stilren og rolig: lite tekst, få knapper, en myk overgang fra lys topp til mørk bunn, og den gylne bestillingsknappen som eneste sterke farge. Tonen er ærlig om at firmaet er nytt (NFR-8).

## 2. Målgruppe

### 2.1 Jobs To Be Done

- **Megler:** «Når jeg har et nytt oppdrag, vil jeg bestille dronefoto raskt, til en klar pris og uten oppfølging, slik at tiden går til å selge boliger.»
- **Privat boligselger:** «Når jeg skal selge boligen min, vil jeg forstå hva jeg får og hva det koster, og være trygg på at en ukjent aktør leverer.»
- **Andreas:** «Jeg vil ha en troverdig nettside som skaffer de første kundene, og som jeg kan stå inne for som firmaets ansikt utad.»
- **ML (bygger):** levere en ferdig, vedlikeholdbar side innen 15. desember 2026 (IBE160).

### 2.2 Non-Users (v1)

- Kunder som vil ha 3D-visning, plantegning eller andre fototjenester enn dronefoto og dronevideo.
- Kunder utenfor Oslo, Asker, Drammen og Lillestrøm.
- Brukere som forventer innlogging, betaling på nett eller kalenderbooking.

### 2.3 Key User Journeys

- **UJ-1. Kari bestiller dronefoto mellom to visninger.**
  - **Persona + context:** Kari, eiendomsmegler i Oslo, har mange oppdrag og lite tid. Hun har hørt om Dimmen fra en kollega.
  - **Entry state:** mobil, i bilen mellom to visninger, kommer fra en lenke.
  - **Path:** åpner forsiden og forstår på noen sekunder hva Dimmen gjør, trykker den gylne bestillingsknappen, ser Boligfoto forhåndsvalgt og skriver adresse, ønsket dato, navn, e-post og telefon, og sender.
  - **Climax:** send-knappen blir til «Bestilling sendt kl. 14:32» på samme sted, uten ny side.
  - **Resolution:** hun får en bekreftelse på e-post. Andreas bekrefter tidspunktet og sender senere bildene som lenke på e-post.
  - **Edge case:** sendingen feiler (dårlig dekning). Bestillingsskjemaet viser en tydelig feilmelding, beholder det hun har skrevet og viser ikke «sendt».

- **UJ-2. Ola vurderer prisen før han tar kontakt.**
  - **Persona + context:** Ola selger egen leilighet uten å kjenne bransjen. Han vil vite hva han får for pengene.
  - **Entry state:** laptop, kommer fra Google.
  - **Path:** forsiden, Tjenester (pris, hva som er inkludert, leveringstid, bruksrett, dekningsområde), nederst på siden finner han FAQ og stiller et spørsmål i kontaktskjemaet.
  - **Climax:** han ser prisen og hva som er inkludert uten å måtte spørre.
  - **Resolution:** han bestiller selv eller får svar på e-post.
  - **Edge case:** adressen hans ligger utenfor dekningsområdet. Siden sier tydelig hvilke områder som dekkes, så han ikke bestiller forgjeves.

- **UJ-3. Kari sjekker om Dimmen er til å stole på.**
  - **Persona + context:** Kari vil ikke bruke en ukjent aktør på et viktig oppdrag uten å se dokumentasjon på kvalitet.
  - **Entry state:** forsiden, har ikke bestilt ennå.
  - **Path:** Galleri (rutenett, forstørrer bilder), Om oss (bilde, navn, sertifikater og erfaring), tilbake til bestilling.
  - **Climax:** hun ser faktiske bilder og en ekte person med dokumentert erfaring.
  - **Resolution:** hun bestiller.
  - **Edge case:** hun leter etter anmeldelser og finner ingen. Siden later ikke som om de finnes.

- **UJ-4. Andreas tar imot en bestilling.**
  - **Persona + context:** Andreas har ingen egen bestillingsløsning og følger med på e-posten.
  - **Entry state:** e-postklient.
  - **Path:** mottar bestillingen (tjeneste, adresse, ønsket dato, navn, e-post, telefon), sjekker luftrom og tidspunkt, bekrefter overfor megleren, fotograferer og redigerer bildene, og sender lenke på e-post.
  - **Climax:** bestillingen har alt han trenger, så han slipper å ringe tilbake.
  - **Resolution:** oppdraget er levert. Selve flyvingen, utvalget og Leveransen skjer utenfor nettsiden.

## 3. Glossary

- **Dimmen Dronefoto** — firmaets fulle navn. **Dimmen** er kortformen i hverdagsbruk. «Dronefoto» skal alltid være med utad første gang kunden møter navnet.
- **Andreas** — Andreas Dimmen, innehaver og fotograf. Vises bare på Om oss.
- **Megler** — eiendomsmegler som bestiller. **Boligselger** — privatperson som selger egen bolig. **Kunde** — samlebegrep for begge.
- **Tjeneste** — en av fire: **Boligfoto**, **Video** (all film: bolig, næring og annet), **Tomt/næringsbygg** (foto), **Annet dronefoto** (generelle fotooppdrag).
- **Bestilling** — en kundes forespørsel om en tjeneste på en adresse og dato, sendt via **bestillingsvisningen**.
- **Bestillingsvisning** — visningen med bestillingsskjemaet. Den er ikke i menyen og åpnes fra bestillingsknappen eller fra en Tjeneste. Den er en egen side (`/bestill`), ikke en dialog (UX, avgjort 2026-11-22).
- **Bestillingsskjema** — feltene i bestillingsvisningen: adresse, ønsket dato, navn, e-post og telefon, pluss den forhåndsvalgte tjenesten.
- **Bestillingsknapp** — den gylne inngangsknappen som følger kunden gjennom siden og åpner bestillingsvisningen. **Send-knapp** — knappen i bestillingsskjemaet som sender bestillingen. Begge er gylne, men bare én gylden knapp er synlig om gangen (FR-13). «Send melding» i kontaktskjemaet er ikke gylden.
- **Bekreftelse** — meldingen «Bestilling sendt kl. HH:MM» som send-knappen blir til etter vellykket sending, og e-posten kunden får.
- **Kontaktskjema** — skjema i bunnseksjonen for spørsmål (ikke bestilling). **Bunnseksjon** — den mørke delen nederst på alle sider, med kontaktskjema og FAQ.
- **Galleri** — siden med Galleri-bilder i rutenett. **Galleri-bilde** — et bilde tatt av Andreas, publisert med beskrivelse og tjenestenavn.
- **Innholdsfil** — den ene filen som inneholder tekst, priser og bildelister.
- **Leveranse** — Andreas sender de ferdige bildene til megleren som lenke på e-post. Nettsiden leverer ikke bilder.
- **Lysshow** — den rolige overgangen fra lys topp til mørk bunn mens man scroller.

## 4. Features

### 4.1 Forside

**Description:** Den første siden en kunde ser. Den skal på noen sekunder på mobil forklare hva Dimmen gjør og få kunden til bestillingsknappen. Ingen pris og ingen Andreas-seksjon. Realizes UJ-1, UJ-2, UJ-3.

#### FR-1: Forklaring og bestillingsknapp uten å scrolle

Kunden ser logo, en kort setning om hva Dimmen gjør og bestillingsknappen uten å scrolle. Realizes UJ-1.

**Consequences (testable):**
- På en mobilskjerm på 390 × 844 px vises firmanavn, forklaringssetning og bestillingsknapp uten scrolling.
- Ordlyden sier at Dimmen *tar bildene med egen drone og sender dem*; den sier ikke at Dimmen leverer droner.

#### FR-2: Selskapsbeskrivelse og bildeeksempler

Forsiden viser en kort beskrivelse av selskapet og hva det gjør, og minst tre Galleri-bilder. Andreas leverer opplysningene om selskapet; ML skriver teksten, og Andreas godkjenner den. Realizes UJ-3.

**Consequences (testable):**
- Forsiden viser minst tre Galleri-bilder med tjenestenavn.
- Forsiden viser ingen priser og ingen Andreas-presentasjon.
- Teksten er godkjent av Andreas før lansering.

#### FR-3: Tillitslinje

Under hovedbildet står en kort linje med løfter Andreas faktisk kan holde, for eksempel hvilke områder som dekkes og leveringstiden i FR-5. Realizes UJ-1.

**Consequences (testable):**
- Linjen kan si at Andreas svarer innen 24 timer (bekreftet 2026-11-29).
- Linjen inneholder ingen Google-stjerner eller kundeomtaler.
- Linjen sier ikke «uforpliktende».

### 4.2 Tjenester og pris

**Description:** Alt kunden trenger for å vurdere tilbudet samlet på ett sted: fire tjenester med pris, hva som er inkludert, leveringstid, bruksrett, dekningsområde og ansvarsforsikring. Realizes UJ-2.

#### FR-4: Liste over tjenester med pris

Tjenester viser Boligfoto, Video, Tomt/næringsbygg og Annet dronefoto som rader med navn, kort beskrivelse og pris til høyre, og et Galleri-bilde per tjeneste der det finnes. Realizes UJ-2.

**Consequences (testable):**
- Alle fire tjenester står med pris per oppdrag. Foto koster 2 000 kr (Boligfoto, Tomt/næringsbygg og Annet dronefoto), og film koster 3 000 kr (Video). Prisene er låst av ML 2026-11-29.
- All film bestilles som Video, uansett motiv. Annet dronefoto har samme vilkår som Boligfoto.
- Hver pris er tydelig merket som inkl. eller eks. mva, i tråd med Andreas' svar på Q-1. Overfor privatpersoner vises prisen inkl. mva. Siden lanseres ikke med umerket pris.
- Prisene hentes fra Innholdsfilen, ikke skrevet inn flere steder.

#### FR-5: Hva som er inkludert, leveringstid, bruksrett, dekning og trygghet

Siden sier for hver tjeneste hva som er inkludert (prisen er «alt inkludert», med en liste over hva som inngår), når kunden får bildene, hvordan bildene kan brukes, og hvilke områder som dekkes (Oslo, Asker, Drammen, Lillestrøm). Ansvarsforsikring kan nevnes som tillitssignal. Realizes UJ-2.

**Consequences (testable):**
- Leveringstid står som «1–3 dager etter at bildene er tatt» (bekreftet 2026-11-29). Siden sier «dager», ikke «arbeidsdager» `[ASSUMPTION: Andreas har ikke sagt om han mener arbeidsdager]`.
- Siden nevner ikke reisetillegg (Andreas 2026-11-29).
- Siden sier at kunden får alle bildene, redigert (bekreftet 2026-11-29). Hva en Video inneholder, er ikke avklart (Q-1).
- Siden sier at adresser nær flyplasser eller i restriksjonsområder kan kreve tillatelse og ta lengre tid.
- Bruksrett står som «Du kan bruke bildene så lenge du vil, til det du ønsker.» Innholdet er bekreftet av Andreas (2026-11-29), og han godkjenner ordlyden før lansering (Q-3).
- Siden sier ikke at forsikring er lovpålagt.

#### FR-6: Trykk på tjeneste gir forhåndsvalgt bestilling

Et trykk på en tjeneste åpner bestillingsvisningen med den tjenesten forhåndsvalgt. Realizes UJ-1.

**Consequences (testable):**
- Etter trykk på Video viser bestillingsvisningen «Valgt tjeneste: Video».
- Kunden kan bytte tjeneste fra bestillingsvisningen uten å gå tilbake.

#### FR-7: Maskinlesbare priser og tjenester *(Should)*

Tjenestene og prisene er også tilgjengelige som strukturert data som søkemotorer og AI-agenter som bestiller kan lese. Realizes UJ-2.

**Consequences (testable):**
- Strukturert data validerer uten feil i et vanlig valideringsverktøy.
- Felt som krever foretaksopplysninger Andreas ikke har ennå (for eksempel adresse og `LocalBusiness`), legges ikke inn før opplysningene finnes.

### 4.3 Bestilling

**Description:** Ett enkelt løp: kunden sender en bestilling med fem felt og får umiddelbar bekreftelse. Andreas får bestillingen på e-post, og kunden får en automatisk bekreftelse. Nettsiden leverer ikke bildene; Andreas sender dem selv. Realizes UJ-1, UJ-4.

#### FR-8: Bestillingsskjema med fem felt

Kunden fyller ut adresse, ønsket dato, navn, e-post og telefon. Tjenesten er forhåndsvalgt og vises som tekst med mulighet til å bytte. Realizes UJ-1.

**Consequences (testable):**
- Skjemaet har fem synlige utfyllbare felt, pluss visning av valgt tjeneste. Skjulte felt som vern mot søppelpost (FR-14) kommer i tillegg.
- Hvert felt har synlig etikett (ikke bare plassholdertekst).

**Out of Scope:** betaling, kalender, fritekst om oppdraget.

#### FR-9: Validering

Bestillingsskjemaet kontrollerer at alle felt er fylt ut, at e-post og telefon har gyldig format, og at datoen ikke ligger i fortiden. Realizes UJ-1.

**Consequences (testable):**
- Et skjema med manglende eller ugyldig felt sendes ikke og viser en feilmelding ved det aktuelle feltet.

#### FR-10: Bekreftelse på siden

Etter vellykket sending blir send-knappen til en bekreftelse med klokkeslett («Bestilling sendt kl. HH:MM») på samme sted, uten ny side. Realizes UJ-1.

**Consequences (testable):**
- Bekreftelsen vises bare etter at sendingen har lyktes. Ved feil vises en feilmelding og innholdet i bestillingsskjemaet beholdes.
- Klokkeslettet viser når bestillingen ble sendt, ikke når den kom fram.
- Teksten sier ikke at fototidspunktet er avtalt eller at bildene er levert.

#### FR-11: Bestillingen kommer til Andreas

Hver bestilling sendes som e-post til Andreas med alle felt og valgt tjeneste. Realizes UJ-4.

**Consequences (testable):**
- En testbestilling dukker opp i Andreas' innboks (ikke i søppelpost) med alle fem felt og tjenestenavn.

#### FR-12: Automatisk bekreftelse til kunden

Kunden får en e-post som oppsummerer bestillingen og sier hva som skjer videre (Andreas bekrefter tidspunkt, og bildene sendes som lenke på e-post). Realizes UJ-1.

**Consequences (testable):**
- E-posten sendes innen få minutter, inneholder oppsummeringen, kan si at Andreas svarer innen 24 timer, og lover ikke noe Andreas ikke har bekreftet. `[ASSUMPTION: Andreas bekrefter tidspunktet manuelt per e-post eller telefon.]`

#### FR-13: Bestillingsknapp som følger med

Bestillingsknappen er synlig på alle sider og følger kunden under scrolling. Mot bunnen av siden synker den inn i bunnseksjonen og lyser gylden mot den mørke flaten. Realizes UJ-1.

**Consequences (testable):**
- Det er aldri mer enn én gylden knapp synlig om gangen. Bestillingsknappen skjules mens send-knappen i bestillingsvisningen er synlig. «Send melding» i kontaktskjemaet er gjennomsiktig (ML 2026-11-29).
- Nederst på siden er bestillingsknappen synlig og gylden mot bunnseksjonen.
- Knappen skjuler ikke innhold på 360 px bredde og kan nås med tastatur.

#### FR-14: Vern mot søppelpost uten cookies

Bestillingsskjemaet og kontaktskjemaet har vern mot automatisk søppelpost som ikke setter cookies. Realizes UJ-4.

**Consequences (testable):**
- En vanlig innsending (honeypot-feltet (et skjult felt bare roboter fyller ut) urørt, rimelig tid brukt) går gjennom og kommer til Andreas.
- En innsending der honeypot-feltet er fylt ut avvises.
- Skjemaene bruker ikke tredjeparts sporings- eller captcha-tjenester før cookiebruken er undersøkt (Q-10).

### 4.4 Galleri

**Description:** Eksempler på Andreas' arbeid, som bevis på kvalitet, fordi anmeldelser ikke finnes. Bildene vises i rutenett med tjenestenavn, slik at kunden ser hva hver tjeneste gir. Realizes UJ-3.

#### FR-15: Rutenett med forstørrelse

Galleriet viser Galleri-bilder i rutenett; et trykk forstørrer bildet. Realizes UJ-3.

**Consequences (testable):**
- Forstørret bilde kan lukkes med Esc og med en synlig knapp.
- Galleri-bildene er bilder tatt av Andreas.

#### FR-16: Beskrivelse og tjenestenavn under bildet

Under hvert Galleri-bilde står en kort beskrivelse og tjenestenavnet, og tjenestenavnet leder til Tjenester. Ingen pris under bildene. Realizes UJ-3.

**Consequences (testable):**
- Hvert Galleri-bilde har både en beskrivelse og et tjenestenavn, og tjenestenavnet lenker til Tjenester.
- Beskrivelsene nevner ikke adresse, personer eller bilskilt.

#### FR-17: Bestillingsknapp på Galleri

Galleriet viser bestillingsknappen (FR-13). Bestilling skjer ikke via selve bildet. Realizes UJ-1.

**Consequences (testable):**
- Knappen åpner bestillingsvisningen.
- Et trykk på et bilde åpner forstørrelse, ikke bestillingsvisningen.

#### FR-18: Trygge bilder

Alle publiserte bilder er skalert for nett, har alternativ tekst og mangler posisjonsdata (GPS/EXIF). Bilder av andres boliger publiseres bare etter samtykke fra eieren eller når de er gjort anonyme. Realizes UJ-3.

**Consequences (testable):**
- Ingen publisert bildefil inneholder GPS-data.
- Før lansering finnes det for hvert publiserte Galleri-bilde enten samtykke fra eier eller en begrunnelse for at bildet er anonymt (Q-4).
- Samtykket gjelder visning i markedsføringen til Dimmen Dronefoto, har en avtalt varighet og kan trekkes tilbake; bildet fjernes eller anonymiseres på forespørsel.

### 4.5 Prosess (utgått)

**Description:** Siden Prosess er tatt ut etter svar fra Andreas 2026-11-29 (Q-5). Det kunden trenger å vite om veien videre, står i bekreftelsen (FR-10, FR-12) og i FAQ-en (FR-23). Seksjonsnummeret beholdes så henvisningene stemmer.

#### FR-19: Utgått

ID-en brukes ikke på nytt.

### 4.6 Om oss

**Description:** Andreas som ekte, navngitt person: Siden skaper tillit til en ukjent aktør. Andreas vises bare her. Realizes UJ-3.

#### FR-20: Presentasjon av Andreas

Om oss viser profilbilde av Andreas, navn, kort presentasjon, og sertifikater og erfaring. Realizes UJ-3.

**Consequences (testable):**
- Andreas vises ikke på forsiden.
- Presentasjonen bygger på Andreas' egen tekst (mottatt 2026-11-22): erfaring med foto og video fra drone til eiendomssalg, over fire års erfaring som droneoperatør, gjennomført kurs og eksamen for A1/A3, og hovedutstyret DJI Mini 4 Pro `[ASSUMPTION: Andreas skrev «DJI Mini Pro 4», men modellen heter Mini 4 Pro]`.
- Utstyret kan beskrives slik Andreas sier det: bilder opptil 48 MP i RAW og JPG, med dobbel nativ ISO-fusjon for bedre dynamisk omfang. Video opptil 4K/60 fps HDR, sakte film i 4K/100 fps og FHD/200 fps, med opptil 150 Mbps. Tekniske tall brukes sparsomt og bare på Om oss og Video, ikke i løpende tekst (NFR-8).
- Andreas skriver i førsteperson. Teksten på siden skrives om til en kort presentasjon, og Andreas godkjenner den før lansering (Q-15).
- Ansvarsforsikring kan nevnes som tillitssignal, men siden sier ikke at forsikring er lovpålagt for slike droner.
- Registreringsnummer og lignende dokumentasjon vises ikke før dokumentasjon foreligger.

### 4.7 Kontakt og bunnseksjon

**Description:** Kunden kan stille spørsmål uten å bestille. Realizes UJ-2.

#### FR-21: Kontakt

Kontakt viser Andreas' e-post og telefon (oppgitt av Andreas) og en lenke til bestilling. Realizes UJ-2.

**Consequences (testable):**
- E-post og telefon er lenker og hentes fra Innholdsfilen.
- Kontakt har en lenke til bestillingsvisningen.

#### FR-22: Kontaktskjema i bunnseksjonen

Alle sider har en mørk bunnseksjon med kontaktskjema for spørsmål. Realizes UJ-2.

**Consequences (testable):**
- Kontaktskjemaet har navn, e-post og melding `[ASSUMPTION: feltene er et forslag fra prototypen, Andreas bekrefter, Q-14]`.
- Meldingen kommer til Andreas på e-post.
- Tekst og skjemafelt i bunnseksjonen oppfyller kontrastkravene i NFR-3.

#### FR-23: FAQ

Bunnseksjonen har en FAQ med minst fire spørsmål (bildelevering, pris, dårlig vær, leveringstid). Svarene godkjennes av Andreas. Realizes UJ-2.

**Consequences (testable):**
- Ingen svar lover noe Andreas ikke har bekreftet.
- Svaret om dårlig vær sier at oppdraget flyttes til første egnede dag.
- Siden beskriver ikke hvordan betalingen skjer; det avtales direkte (bekreftet 2026-11-29).

#### FR-24: Personvernerklæring

Siden har en kort personvernerklæring, lenket fra bunnseksjonen og fra begge skjemaene. Realizes UJ-1, UJ-2.

**Consequences (testable):**
- Erklæringen sier hvilke opplysninger skjemaene samler inn, hvorfor, hvem som mottar dem og hvor lenge de lagres. Innholdet avklares i Q-10.
- Lenken til erklæringen finnes på alle sider og ved begge skjemaene.

### 4.8 Visuell stil og lysshow

**Description:** Siden er stilren, med svart og grått på lyse flater og én sterk farge. Følelsen er en myk bris i lavt, gyllent lys. Palett, logo og detaljer står i addendum. Realizes UJ-1.

#### FR-25: Palett, og gull bare på knapper og logo

Siden bruker paletten som er foreslått i addendum, og Andreas godkjenner den (Q-16). Gull brukes som fyll på bestillingsknappen og send-knappen og i logosymbolet, aldri som tekstfarge på lys bakgrunn.

**Consequences (testable):**
- Alle tekst- og bakgrunnspar oppfyller kontrastkravet i NFR-3.

#### FR-26: Lysshow *(Should)*

Mens kunden scroller, går siden rolig fra lys topp til mørk bunn. Effekten er subtil, og kunden kan slå den av. Realizes UJ-1.

**Consequences (testable):**
- Med `prefers-reduced-motion` er det ingen bevegelse utover fargeovergangen.
- Lysshowet forverrer ikke ytelsesmålene i NFR-1.

#### FR-27: Logo

Dimmen Dronefoto har en logo (ordmerke og symbol) i fire utgaver: farge på lys bakgrunn, farge på mørk bakgrunn, svart på hvit og hvit på svart (begge uten gull). Hvilket symbol som velges, godkjennes av Andreas (Q-16).

**Consequences (testable):**
- Alle fire utgavene finnes som vektorfiler (SVG).
- Logoen er lesbar ned til 150 px bredde.

#### FR-28: Navn og kreditering

Firmanavnet står som «Dimmen Dronefoto» der kunden først møter det (logo, sidetittel, forside), og som «Dimmen» først etter det. Bilder krediteres «Foto: Dimmen Dronefoto». Realizes UJ-1.

**Consequences (testable):**
- «Dronefoto» er med i navnet i logo, sidetittel og forside.
- Krediteringen på bilder er ren tekst i grått og leses likt høyt og på trykk.

### 4.9 Innhold og drift

**Description:** Siden skal kunne vedlikeholdes uten å røre koden. Realizes UJ-4.

#### FR-29: Innholdsfil

Tekst, priser og bildelister ligger i én Innholdsfil som kan endres uten kodeendringer. Realizes UJ-4.

**Consequences (testable):**
- En endret pris i Innholdsfilen oppdaterer prisen overalt den vises.
- ML kan endre innholdet i versjon 1. Andreas' egen redigering avtales etter prosjektet (Q-9).

#### FR-30: Klar for sosiale medier *(Should)*

Siden kan få lenker til Instagram, Facebook og YouTube senere uten omstrukturering, og kontoene trenger ikke å finnes ved lansering.

**Consequences (testable):**
- Bunnseksjonen eller Om oss har plass til tre lenker som kan slås på ved å legge dem i Innholdsfilen, uten kodeendring.

### 4.10 Felles kvalitetskrav (NFR)

- **NFR-1 Ytelse:** På mobil er LCP ≤ 2,5 s og CLS ≤ 0,1 på Forside og Galleri `[ASSUMPTION: målene er fra research, ikke fra briefen]`. Bildene er skalert for nett, og hovedbildet lastes først (ikke utsatt). Realiserer SM-4.
- **NFR-2 Mobil og nettlesere:** Alle sider fungerer fra 360 px bredde og i gjeldende versjoner av Chrome, Safari, Firefox, Edge og Opera. Mobil er primær `[ASSUMPTION: meglere ser siden mest på mobil]`.
- **NFR-3 Tilgjengelighet:** Kontrasten oppfyller minst WCAG 2.1 AA for all tekst (også i bunnseksjonen) `[ASSUMPTION: AA er nivået]`, synlig fokusmarkering, tastaturbruk i hele bestillingsløpet og galleriet, etiketter på alle skjemafelt, alternativ tekst på bilder, og respekt for `prefers-reduced-motion`.
- **NFR-4 Personvern:** Ingen analyse- eller sporingscookies, og ingen innebygde kart eller videoer som setter cookies. Skjemadata brukes bare til å behandle bestillingen eller spørsmålet, og personvernerklæringen (FR-24) sier det.
- **NFR-5 Hosting og drift:** Siden er statisk og kan flyttes mellom verter. Den ligger ikke hos en vert som forbyr kommersiell bruk. HTTPS.
- **NFR-6 Språk:** Norsk bokmål.
- **NFR-7 Søkbarhet:** Unike sidetitler og søkebeskrivelser, alternativ tekst, og strukturert data (FR-7). Ingen markering som krever foretaksopplysninger før de finnes.
- **NFR-8 Tone og tekstmengde:** Tekstene er korte, rolige og ærlige: profesjonelle uten overdrevet salgsspråk, uten å late som om firmaet er større enn det er, og uten effektstatistikk. Få knapper og lite tekst. Advarselen fra Andreas' favorittside («litt for proff») gjelder: siden skal være enklere og varmere enn siden til en stor aktør.

### 4.11 Begrensninger og rekkverk

- **Markedsføring og ærlighet:** Siden bruker ikke effektstatistikk uten kilde, sier ikke at forsikring er lovpålagt, later ikke som anmeldelser eller kundelogoer finnes, og viser ikke digitalt redigerte bilder som skjuler forhold ved boligen.
- **Luftrom:** Siden lover ikke at dronen kan fly på alle adresser (FR-5).
- **Ordlyd:** Ingen tekst skal antyde at Dimmen leverer droner. Dimmen leverer bilder.
- **Bilder av boliger:** se FR-16 og FR-18.
- **Kostnad og frist:** Budsjett er ikke oppgitt. Gratisnivå brukes der vilkårene tillater kommersiell bruk, ellers avtales kostnad med Andreas. Fristen er 15. desember 2026 (SM-1).

## 5. Non-Goals (Explicit)

- Betaling på nett, kalenderbooking og oppdragsstyring.
- Innlogging og eget adminpanel.
- Nettsiden leverer ikke bilder; Andreas sender dem selv.
- Kundeanmeldelser, blogg og referanser (finnes ikke ennå, og siden later ikke som om de finnes).
- Aktive sosiale medier.
- Effekt- eller salgsstatistikk («raskere salg») uten sporbar kilde.
- Å bli en bred fotografbedrift: ingen 3D-visning, plantegning eller bedriftsfoto.
- Analyse- og sporingscookies.

## 6. MVP Scope

### 6.1 In Scope

- **Must:** fem sider (Forside, Tjenester, Galleri, Om oss, Kontakt) med bunnseksjon (kontaktskjema og FAQ) på alle; bestillingsskjema med fem felt, bekreftelse på siden og automatisk bekreftelse på e-post, og bestillingen til Andreas på e-post; bestillingsknapp som følger med; stilrent design med logo og palett; Galleri med bilder tatt av Andreas, og samtykke eller anonymisering på plass; personvernerklæring, innholdsfil og vern mot søppelpost uten cookies.
- **Should:** lysshow (FR-26), strukturert prisdata (FR-7), klar for sosiale medier (FR-30). Siden fungerer uten dem. Lysshowet er Should, ikke Must, fordi lastetid og lesbarhet på mobil går foran, men det er Andreas' uttalte ønske og prioriteres først blant Should.

### 6.2 Out of Scope for MVP

- **Could, bare hvis det er tid:** gylden knapp som spretter mykt, lydsignal ved bestilling (av som standard, ingen automatisk avspilling), gatebilde til naboene i samme bestilling, stor video øverst på forsiden uten lyd (kan stride mot ytelsesmålet), veilederen «Finn riktig tjeneste» på Tjenester (ML 2026-11-29).
- Alt i §5 (Non-Goals).
- Video i galleriet (kommer når Andreas har en videokanal).
- «Flyvær i dag», bildesammenligning i Galleri, og valgknapper og adressefelt i kontaktskjemaet (ML 2026-11-29). Kontaktskjemaet holdes adskilt fra bestillingen (FR-22).
- LocalBusiness-markering og organisasjonsnummer på siden før foretak finnes.

## 7. Success Metrics

**Primary**
- **SM-1**: Siden og BMAD-dokumentasjonen er levert i IBE160 innen 15. desember 2026, med alle Must-krav bygget og testet. Validates alle Must-FR i §4.
- **SM-1b**: Siden er lansert for ekte kunder når alle spørsmål merket «Må avklares før lansering» i §8 er avklart. Dato avtales med Andreas. Validates FR-4, FR-5, FR-18, FR-24, NFR-5.
- **SM-2**: Første ekte bestilling eller henvendelse (via skjema eller telefon) kommer innen 30 dager etter at Andreas har delt lenken med de første kundene `[ASSUMPTION]`. Det er ingen mål for besøkstall. Andreas' egne mål avklares i Q-18. Validates FR-8 til FR-12, FR-21, FR-22.
- **SM-3**: En femsekundstest på mobil og en enkel oppgavetest med minst 5 meglere eller bekjente: minst 4 av 5 kan si hva Dimmen gjør, finne bestillingsknappen og si hva boligfoto koster og hvordan man bestiller uten å spørre om noe `[ASSUMPTION]`. Validates FR-1, FR-4, FR-13.

**Secondary**
- **SM-4**: Lighthouse mobil: LCP ≤ 2,5 s og CLS ≤ 0,1 på Forside og Galleri. Validates NFR-1.
- **SM-5**: 100 % av testinnsendinger (bestilling og kontakt) når Andreas' innboks, ikke søppelpost, ved lansering. Validates FR-11, FR-12, FR-22.
- **SM-6**: Andreas kan bekrefte minst 8 av de 10 første bestillingene uten å stille kunden oppfølgingsspørsmål `[ASSUMPTION]`. Måler at oppfølgingen forsvinner. Validates FR-8, FR-11, FR-12.

**Counter-metrics (do not optimize)**
- **SM-C1**: Antall innsendte bestillinger bør ikke økes på bekostning av riktige bestillinger. Bestillinger utenfor dekningsområdet eller uten gyldig adresse regnes ikke som riktige. Counterbalances SM-2.
- **SM-C2**: Visuelle effekter (lysshow, animasjon, bilder) skal ikke optimaliseres på bekostning av lastetid og lesbarhet. Counterbalances SM-4 og FR-26.

## 8. Open Questions

Standardtekst vises i parentes og brukes under byggingen inntil svaret foreligger. Alle spørsmålene er til Andreas, med mindre noe annet står.

### Må avklares før lansering (A)

- **Q-1 Pris og mva** *(beløpene er låst 2026-11-29: foto 2 000 kr, film 3 000 kr. Kunden får alle bildene, redigert):* Er prisene inkl. eller eks. mva., og er Andreas mva-registrert? (Ikke besvart.) Hva inneholder en Video (lengde, redigering)? Skal siden vise pris med og uten mva.? (Ingen standardtekst: prisen vises ikke før mva er avklart.)
- **Q-4 Samtykke** *(delvis besvart 2026-11-29: en megler har ifølge Andreas sagt ja til at bildene brukes):* Andreas har gitt ML tilgang til bildene og tillatelse til å bruke dem på siden (opphavsrett er avklart). Gjenstår: har eierne av de to boligene som kan kjennes igjen samtykket, eller kan megleren svare for dem? Hvilke bilder gjelder ja-et, og finnes det skriftlig? *Nytt svar 2026-11-29:* Andreas regner det som mest sannsynlig at megleren ordner dette, og sier megleren har sagt ja til bruk av bildene. Eiernes samtykke er ikke bekreftet. Bildene ligger allerede i det offentlige repoet. Ellers må bildene anonymiseres eller byttes. Avklar også om Datatilsynets veiledning om filming gjelder stillbilder.
- **Q-7 Hosting (ML og Andreas):** Hvilken produksjonsvert? Vercel Hobby er ikke tillatt for kommersiell bruk.
- **Q-10 Skjematjeneste (ML):** Hvilken tjeneste, og lagres data i EU/EØS? Hva må personvernerklæringen inneholde?
- **Q-11 Foretak** *(delvis besvart 2026-11-29: foretak og organisasjonsnummer kommer):* Når er det på plass, og hva er organisasjonsnummeret? Hvordan har han fakturert tidligere oppdrag? Hva skal stå på siden?
- **Q-13 Tillatelser (Andreas)** *(delvis besvart 2026-11-29; detaljene holdes ute av det offentlige repoet):* Andreas' vurdering er at det ikke trengs noe mer for å ta betalt. Dette er ikke bekreftet skriftlig av Luftfartstilsynet. ML avgjør om vurderingen er nok, eller om Andreas skal avklare skriftlig. Før ansvarsforsikring nevnes på siden, bekreftes det at den dekker betalte oppdrag.

### Kan bygges med standardtekst, bekreftes før lansering (B)

- **Q-3 Bruksrett** *(innholdet besvart 2026-11-29: så lenge megleren vil, til alt de ønsker. Om ordlyden i FR-5 svarte Andreas «mest sannsynlig ja»):* Andreas godkjenner ordlyden endelig. (Standard: ordlyden i FR-5.)
- **Q-6 Dekning** *(reisetillegg besvart 2026-11-29: nevnes ikke):* Hvordan håndteres adresser utenfor dekning eller i luftromsrestriksjon? (Standard: luftromsforbehold som i FR-5.)
- **Q-14 Tekster:** Kontaktskjemaets felt og FAQ-innhold. (Standard: feltene i FR-22 og FAQ som i FR-23.)
- **Q-15 Om oss:** Erfaring, kurs og utstyr er mottatt fra Andreas (FR-20). To bilder av ham ute med utstyret er mottatt 2026-11-29, og ML har valgt dronebildet som profilbilde (Andreas overlot valget til ML). Andreas har også tilbudt et bilde der ansiktet vises tydelig. Mangler: forsidetekst, om det finnes flere sertifikater enn A1/A3 som skal listes, og modellnavnet på dronen (Mini 4 Pro). (Standard: opplysningene i FR-20.)
- **Q-16 Godkjenning:** Andreas må godkjenne farger og logo (dronesymbol eller sol), og layout bør sjekkes visuelt mot konkurrentene. (Standard: forslaget i addendum.)

### Kan vente til etter lansering (C)

- **Q-19 Tidligere oppdrag:** Andreas har hatt betalte oppdrag. Kan noen av kundene (meglere eller selgere) gi en kort omtale, la seg nevne ved navn eller godkjenne bilder fra oppdraget til Galleriet? Hvilken pris tok han? Siden viser ingen omtale eller kundenavn før noen har sagt ja (FR-3, §5). *Delvis besvart 2026-11-29:* ifølge Andreas kan navnet og firmaet til en megler brukes (navnet holdes ute av repoet). Megleren har ikke skrevet noen omtale. Ingen sitat publiseres i meglerens navn før megleren selv har skrevet eller skriftlig godkjent ordlyden. Om navnet skal vises uten omtale, er ikke avgjort.
- **Q-9 Redigering:** Hvordan skal Andreas selv endre tekst, priser og bilder etter prosjektet?
- **Q-18 Mål:** Hva er Andreas' egne mål og tall for de første månedene, og teller telefonhenvendelser?

### Avklart

- **Q-2 Leveringstid** (2026-11-29): 1–3 dager etter at bildene er tatt (FR-5).
- **Q-5 Prosess** (2026-11-29): Andreas svarte at siden kanskje kan fjernes. ML godkjente å fjerne den (§4.5).
- **Q-8 Domene** (2026-11-29): Andreas ordner domenet `[ASSUMPTION: Andreas blir eier og betaler]`. Det må være registrert før lansering.
- **Q-12 Vilkår** (2026-11-29): ved dårlig vær flyttes oppdraget til første egnede dag. Kunden kan bestille ny dato. Betaling nevnes ikke på siden, og siden nevner ingen gebyrer.
- **Q-17 Svartid** (2026-11-29): Andreas svarer på bestillinger og spørsmål innen 24 timer (FR-3, FR-12).

## 9. Assumptions Index

- FR-5 — siden sier «dager»; det er ikke avklart om Andreas mener arbeidsdager.
- Q-8 — Andreas blir eier av domenet og betaler det.
- FR-12 — Andreas bekrefter tidspunktet manuelt, og den automatiske e-posten lover ikke mer.
- FR-22 — kontaktskjemaets felt er navn, e-post og melding (Q-14).
- NFR-1 — LCP ≤ 2,5 s og CLS ≤ 0,1 på mobil (fra research, ikke fra briefen).
- NFR-2 — meglere ser siden mest på mobil.
- NFR-3 — WCAG 2.1 AA som tilgjengelighetsnivå.
- SM-2 — første bestilling eller henvendelse innen 30 dager etter at lenken er delt.
- SM-3 — 4 av 5 testpersoner klarer testen.
- SM-6 — minst 8 av 10 bestillinger kan bekreftes uten oppfølgingsspørsmål.
