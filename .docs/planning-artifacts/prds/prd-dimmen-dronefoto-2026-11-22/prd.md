---
title: "PRD: Dimmen Dronefoto – nettside"
status: final
created: 2026-11-22
updated: 2026-12-13
---

# PRD: Dimmen Dronefoto – nettside
*Arbeidstittel. Antakelser er merket `[ASSUMPTION]` og samlet i §9. Åpne spørsmål (§8) er merket med hva de blokkerer.*

## 0. Dokumentformål

Dette dokumentet beskriver kravene til nettsiden til Dimmen Dronefoto, slik at UX, arkitektur og utvikling (ML) kan bygge den, og slik at Andreas Dimmen kan godkjenne hva som lanseres. Der brainstormingen og briefen er uenige, gjelder brainstormingen og bekreftelsene fra ML 22. november 2026. Kildene er briefen med tillegg (`briefs/brief-dimmen-dronefoto-2026-11-21/`), konkurranseanalysen og tre research-rapporter i `research/` (regelverk, teknisk løsning, kundestemme), og brainstormingen (`brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md`). Ordlisten (§3) styrer ordbruken. Teknisk dybde, palett, logo og avveininger ligger i `addendum.md`.

**Designretning:** den mørke retningen gjelder, i utgaven designforslag 1 (skissene i `ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/design-1/`, en finpusset Forslag B). Endringene fra Forslag B står i `ux-designs/ux-dimmen-dronefoto-2026-11-22/design-endringer/`. Andreas har sagt ja til fargene og logoen i den (Q-16). Den lyse retningen er beholdt som skisser. `DESIGN.md` og `EXPERIENCE.md` er oppdatert til designforslag 1 (2026-12-01). Der de eller eldre kilder er uenige med denne PRD-en, gjelder PRD-en.

**Status 2026-12-01:** PRD-en er lukket. Ingen åpne spørsmål stopper UX, arkitektur eller utvikling. **Før lansering** gjenstår samtykke til bildene (Q-4), publisering (Q-7) og e-post, lagring og personvern (Q-10), i tillegg til godkjenningene i §8 B.

**Oppdatert 2026-12-06 etter arkitekturen:** arkitekturen er ferdig (`architecture/architecture-dimmen-dronefoto-2026-11-29/ARCHITECTURE-SPINE.md`). ML la til en adminside (FR-38), som erstatter «ingen adminside». Leveransen i IBE160 kjører lokalt. Q-7 og Q-10 er avgjort for innleveringen og står åpne for lanseringen. Der PRD-en og arkitekturen er uenige om teknisk løsning, gjelder arkitekturen.

## 1. Visjon

Dimmen Dronefoto er et nytt, lite firma drevet av Andreas Dimmen som tar dronefoto og dronevideo av bolig, tomt og næringsbygg i Oslo og omegn. Nettsiden er firmaets første og eneste kanal: logo, sosiale medier og anmeldelser finnes ikke ennå. Den skal la en eiendomsmegler eller boligselger forstå hva som tilbys, hva det koster og hvordan man bestiller, og gi nok tillit til at de bestiller hos en ukjent aktør.

Det som betyr noe for kunden er at oppfølgingen forsvinner. En megler har mange oppdrag samtidig og vil bruke tiden på å selge boliger, ikke på å følge opp dronefoto. Siden skal derfor ha ett enkelt løp: velg tjeneste, skriv inn adresse og ønsket dato, send, og få en bekreftelse. Resten tar Andreas seg av. Det eneste leddet kunden merker som manuelt, er Andreas' bekreftelse av tidspunktet; han svarer på bestillinger og spørsmål innen 24 timer.

Det som gjør siden annerledes er klarhet og tillit. Åpen pris er ikke forskjellen, for de fleste konkurrenter viser pris åpent. Det kunden trenger å vite (pris, hva som er inkludert, leveringstid, bruksrett, dekningsområde) er samlet under Tjenester, og Andreas står som en ekte, navngitt person bak. Siden er mørk, matt og rolig, slik at bildene lyser fram: lite tekst, få knapper, én aksentfarge og rolig bevegelse som gir følelsen av å se boligen fra en drone. Tonen er ærlig om at firmaet er nytt (NFR-8).

## 2. Målgruppe

### 2.1 Jobs To Be Done

- **Megler:** «Når jeg har et nytt oppdrag, vil jeg bestille dronefoto raskt, til en klar pris og uten oppfølging, slik at tiden går til å selge boliger.»
- **Privat boligselger:** «Når jeg skal selge boligen min, vil jeg forstå hva jeg får og hva det koster, og være trygg på at en ukjent aktør leverer.»
- **Andreas:** «Jeg vil ha en troverdig nettside som skaffer de første kundene, og som jeg kan stå inne for som firmaets ansikt utad.»
- **ML (bygger):** levere en ferdig, vedlikeholdbar side innen 15. desember 2026 (IBE160).

### 2.2 Non-Users (v1)

- Kunder som vil ha 3D-visning, plantegning eller andre fototjenester enn dronefoto og dronevideo.
- Kunder utenfor Oslo, Asker, Drammen og Lillestrøm.
- Brukere som forventer innlogging som kunde, betaling på nett eller kalenderbooking. Bare Andreas logger inn, på adminsiden (FR-38).

### 2.3 Key User Journeys

- **UJ-1. Kari bestiller dronefoto mellom to visninger.**
  - **Persona + context:** Kari, eiendomsmegler i Oslo, har mange oppdrag og lite tid. Hun har hørt om Dimmen fra en kollega.
  - **Entry state:** mobil, i bilen mellom to visninger, kommer fra en lenke.
  - **Path:** åpner forsiden og forstår på noen sekunder hva Dimmen gjør, trykker bestillingsknappen, ser Boligfoto forhåndsvalgt og skriver adresse, ønsket dato, navn, e-post og telefon, og sender.
  - **Climax:** send-knappen blir til «Bestilling sendt kl. 14:32» på samme sted, uten ny side.
  - **Resolution:** hun får en bekreftelse på e-post. Andreas bekrefter tidspunktet og sender senere bildene som lenke på e-post.
  - **Edge case:** sendingen feiler (dårlig dekning). Bestillingsskjemaet viser en tydelig feilmelding, beholder det hun har skrevet og viser ikke «sendt».

- **UJ-2. Ola vurderer prisen før han tar kontakt.**
  - **Persona + context:** Ola selger egen leilighet uten å kjenne bransjen. Han vil vite hva han får for pengene.
  - **Entry state:** laptop, kommer fra Google.
  - **Path:** forsiden, Tjenester og siden for den aktuelle tjenesten (pris, hva som er inkludert, leveringstid, bruksrett, dekningsområde), nederst på siden finner han FAQ og stiller et spørsmål i kontaktskjemaet.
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
- **Bestillingsvisning** — visningen med bestillingsskjemaet. Den er ikke i menyen og åpnes fra bestillingsknappen, fra en tjenesteside eller fra Kontakt. Den er en egen side (`/bestill`), ikke en dialog (UX, avgjort 2026-11-22).
- **Bestillingsskjema** — feltene i bestillingsvisningen: adresse, ønsket dato, navn, e-post og telefon, pluss valg av tjeneste, der én er forhåndsvalgt.
- **Bestillingsknapp** — den fylte inngangsknappen «Bestill tjeneste» som følger kunden gjennom siden og åpner bestillingsvisningen. **Send-knapp** — knappen i bestillingsskjemaet som sender bestillingen. Begge har aksentfarget fyll, men bare én fylt hovedknapp er synlig om gangen (FR-13). «Send melding» i kontaktskjemaet og bestillingslenken inne på en tjenesteside har ikke fyll.
- **Tjenesteside** — siden for én tjeneste (FR-31).
- **Bekreftelse** — meldingen «Bestilling sendt kl. HH:MM» som send-knappen blir til etter vellykket sending, og e-posten kunden får.
- **Kontaktskjema** — skjema i bunnseksjonen for spørsmål (ikke bestilling). **Bunnseksjon** — den avsluttende delen nederst på alle sider, med kontaktskjema og FAQ.
- **Galleri** — siden med Galleri-bilder i rutenett. **Galleri-bilde** — et bilde tatt av Andreas, publisert med beskrivelse og tjenestenavn.
- **Innholdsfil** — den ene filen som inneholder tekst, priser og bildelister.
- **Leveranse** — Andreas sender de ferdige bildene til megleren som lenke på e-post. Nettsiden leverer ikke bilder.
- **Husfilm** — rolig animasjon av stillbilder øverst på forsiden (FR-32). Den er ikke et videoopptak. **Droneovergang** — den korte animasjonen med en drone mellom to sider (FR-33).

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
- Forsiden lenker til de fire tjenestesidene og til Galleriet, og kan forklare veien fra bestilling til ferdige bilder i få steg.
- Forsiden viser ingen priser og ingen Andreas-presentasjon.
- Teksten er godkjent av Andreas før lansering.

#### FR-3: Tillitslinje

Under hovedbildet står en kort linje med løfter Andreas faktisk kan holde, for eksempel hvilke områder som dekkes og leveringstiden i FR-5. Realizes UJ-1.

**Consequences (testable):**
- Linjen kan si at Andreas svarer innen 24 timer (bekreftet 2026-11-29).
- Linjen inneholder ingen Google-stjerner eller kundeomtaler.
- Linjen sier ikke «uforpliktende».

### 4.2 Tjenester og pris

**Description:** Alt kunden trenger for å vurdere tilbudet samlet på ett sted: fire tjenester med pris, hva som er inkludert, leveringstid, bruksrett og dekningsområde. Realizes UJ-2.

#### FR-4: Liste over tjenester med pris

Tjenester viser Boligfoto, Video, Tomt/næringsbygg og Annet dronefoto med navn, kort beskrivelse, pris og lenke til tjenestesiden, og et Galleri-bilde per tjeneste der det finnes. Realizes UJ-2.

**Consequences (testable):**
- Alle fire tjenester står med pris per oppdrag. Foto koster 2 000 kr (Boligfoto, Tomt/næringsbygg og Annet dronefoto), og film koster 3 000 kr (Video). Prisene er låst av ML 2026-11-29.
- All film bestilles som Video, uansett motiv. Annet dronefoto har samme vilkår som Boligfoto.
- Prisen er det kunden betaler. Siden nevner ikke mva. i det hele tatt (Andreas 2026-12-13; erstatter «Ingen mva. i tillegg»). Andreas er ikke mva-registrert i denne tidlige fasen (svar 2026-12-01). Blir Andreas mva-registrert, må prisene og teksten oppdateres før det gjelder.
- Prisene hentes fra Innholdsfilen, ikke skrevet inn flere steder.

#### FR-5: Hva som er inkludert, leveringstid, bruksrett, dekning og trygghet

Siden sier for hver tjeneste hva som er inkludert (prisen er «alt inkludert», med en liste over hva som inngår), når kunden får bildene, hvordan bildene kan brukes, og hvilke områder som dekkes (Oslo, Asker, Drammen, Lillestrøm). Realizes UJ-2.

**Consequences (testable):**
- Leveringstid står som «1–3 dager etter at bildene er tatt» (bekreftet 2026-11-29). Siden sier «dager», ikke «arbeidsdager» `[ASSUMPTION: Andreas har ikke sagt om han mener arbeidsdager]`.
- Siden nevner ikke reisetillegg (Andreas 2026-11-29).
- For Boligfoto kan siden skrive «Eks. 10–20 bilder» (Andreas 2026-12-01). Det er et eksempel og ikke et lovet antall. For Tomt/næringsbygg og Annet dronefoto oppgir siden ikke antall. Kunden får det som trengs for et godt resultat.
- For Video sier siden at innholdet kan avtales på forhånd. Bestillingsskjemaet har ikke fritekst, så avtalen gjøres direkte med Andreas.
- Siden skriver ikke noe om redigering (Andreas 2026-12-01). Det erstatter kravet fra 2026-11-29 om «alle bildene, redigert».
- Siden sier at adresser nær flyplasser eller i restriksjonsområder kan kreve tillatelse og ta lengre tid.
- Bruksrett står som «Du kan bruke bildene så lenge du vil, til det du ønsker.» Andreas har godkjent ordlyden (2026-12-01).
- Siden skriver ikke noe om forsikring, tillatelse til å ta betalt eller operatørregistrering (Andreas 2026-12-01). Forbeholdet om luftrom over gjelder fortsatt.

#### FR-6: Fra tjeneste til forhåndsvalgt bestilling

Et trykk på en tjeneste åpner tjenestesiden (FR-31). Derfra åpner kunden bestillingsvisningen med den tjenesten forhåndsvalgt. Realizes UJ-1.

**Consequences (testable):**
- Både bestillingslenken på siden for Video og bestillingsknappen der åpner bestillingsvisningen med Video valgt.
- Fra sider som ikke gjelder én tjeneste, er Boligfoto forhåndsvalgt.
- Kunden kan bytte tjeneste i bestillingsvisningen uten å gå tilbake.

#### FR-7: Maskinlesbare priser og tjenester *(Should)*

Tjenestene og prisene er også tilgjengelige som strukturert data som søkemotorer og AI-agenter som bestiller kan lese. Realizes UJ-2.

**Consequences (testable):**
- Strukturert data validerer uten feil i et vanlig valideringsverktøy.
- Felt som krever foretaksopplysninger Andreas ikke har ennå (for eksempel adresse og `LocalBusiness`), legges ikke inn før opplysningene finnes.

#### FR-31: Egen side per tjeneste

Hver av de fire tjenestene har sin egen side med samme oppbygning. Realizes UJ-1, UJ-2.

**Consequences (testable):**
- Siden viser navn, kort beskrivelse, pris, et Galleri-bilde der det finnes, og opplysningene i FR-5.
- Siden har en bestillingslenke for tjenesten (FR-6), lenker til de tre andre tjenestene og en vei tilbake til Tjenester.
- Alt innholdet hentes fra Innholdsfilen (FR-29).

### 4.3 Bestilling

**Description:** Ett enkelt løp: kunden sender en bestilling med fem felt og får umiddelbar bekreftelse. Bestillingen lagres, Andreas får den på e-post, og kunden får en automatisk bekreftelse. Nettsiden leverer ikke bildene; Andreas sender dem selv. Realizes UJ-1, UJ-4.

#### FR-8: Bestillingsskjema med fem felt

Kunden fyller ut adresse, ønsket dato, navn, e-post og telefon. De fire tjenestene vises som valg, med én forhåndsvalgt. Realizes UJ-1.

**Consequences (testable):**
- Skjemaet har fem synlige utfyllbare felt, pluss valg av tjeneste, der det alltid er tydelig hvilken som er valgt. Skjulte felt som vern mot søppelpost (FR-14) kommer i tillegg.
- Hvert felt har synlig etikett (ikke bare plassholdertekst).

**Out of Scope:** betaling, kalender, fritekst om oppdraget.

#### FR-9: Validering

Bestillingsskjemaet kontrollerer at alle felt er fylt ut, at e-post og telefon har gyldig format, og at datoen ikke ligger i fortiden. Realizes UJ-1.

**Consequences (testable):**
- Et skjema med manglende eller ugyldig felt sendes ikke og viser en feilmelding ved det aktuelle feltet.
- De samme reglene kontrolleres på serveren. En ugyldig bestilling blir verken lagret eller sendt, selv om kontrollen i nettleseren omgås.

#### FR-10: Bekreftelse på siden

Etter vellykket sending blir send-knappen til en bekreftelse med klokkeslett («Bestilling sendt kl. HH:MM») på samme sted, uten ny side. Realizes UJ-1.

**Consequences (testable):**
- Bekreftelsen vises bare når bestillingen er lagret og e-posten til Andreas er sendt (ML 2026-12-01). Ellers vises en feilmelding med en annen måte å ta kontakt på, og innholdet i bestillingsskjemaet beholdes. Svikter bare e-posten til kunden, vises bekreftelsen.
- Klokkeslettet viser når bestillingen ble sendt, ikke når den kom fram.
- Teksten sier ikke at fototidspunktet er avtalt eller at bildene er levert.

#### FR-11: Bestillingen kommer til Andreas

Hver bestilling sendes som e-post til Andreas med alle felt og valgt tjeneste. Realizes UJ-4.

**Consequences (testable):**
- En testbestilling dukker opp i Andreas' innboks (ikke i søppelpost) med alle fem felt og tjenestenavn. Under utvikling og i lokale tester kontrolleres e-posten i testmodus (NFR-9).

#### FR-12: Automatisk bekreftelse til kunden

Kunden får en e-post som oppsummerer bestillingen og sier hva som skjer videre (Andreas bekrefter tidspunkt, og bildene sendes som lenke på e-post). Realizes UJ-1.

**Consequences (testable):**
- E-posten sendes innen få minutter, inneholder oppsummeringen, kan si at Andreas svarer innen 24 timer, og lover ikke noe Andreas ikke har bekreftet. `[ASSUMPTION: Andreas bekrefter tidspunktet manuelt per e-post eller telefon.]`

#### FR-13: Bestillingsknapp som følger med

Bestillingsknappen er synlig på alle sider unntatt bestillingsvisningen, og følger kunden under scrolling. Realizes UJ-1.

**Consequences (testable):**
- Det er aldri mer enn én fylt hovedknapp synlig om gangen. I bestillingsvisningen er det send-knappen, og bestillingsknappen vises ikke. «Send melding» i kontaktskjemaet har ikke fyll (ML 2026-11-29).
- Nederst på siden er bestillingsknappen fortsatt synlig og dekker verken tekst eller skjemafelt.
- Knappen skjuler ikke innhold på 360 px bredde og kan nås med tastatur.

#### FR-14: Vern mot søppelpost uten cookies

Bestillingsskjemaet og kontaktskjemaet har vern mot automatisk søppelpost som ikke setter cookies. Realizes UJ-4.

**Consequences (testable):**
- En vanlig innsending (honeypot-feltet (et skjult felt bare roboter fyller ut) urørt, rimelig tid brukt) går gjennom og kommer til Andreas.
- En innsending der honeypot-feltet er fylt ut avvises.
- Skjemaene bruker ingen tredjepartstjeneste for spamvern eller captcha. Vernet er et skjult honeypot-felt og en minstetid på serveren (arkitektur AD-8).

#### FR-36: Lagring av bestillinger og meldinger

Hver gyldige bestilling og hver gyldige melding fra kontaktskjemaet lagres før e-postene sendes, slik at de ikke går tapt hvis e-posten feiler. Andreas ser dem på adminsiden (FR-38, ML 2026-12-06). Hva kunden ser ved feil, står i FR-10 og FR-22. Realizes UJ-1, UJ-4.

**Consequences (testable):**
- En gyldig bestilling finnes lagret med alle fem felt, valgt tjeneste, tidspunktet den ble mottatt og om e-posten til Andreas ble sendt.
- En innsending som avvises av FR-9 eller FR-14, lagres ikke.
- En gyldig melding finnes lagret med navn, e-post, melding, tidspunktet den ble mottatt og om e-posten til Andreas ble sendt.
- Hvis e-posten til Andreas feiler, står bestillingen eller meldingen fortsatt lagret og er merket som ikke sendt.
- Lagrede opplysninger kan bare hentes ut av innlogget admin (FR-38).

#### FR-38: Adminside

Andreas logger inn med e-post og passord og ser bestillinger og meldinger, med nyeste først og om e-posten til ham er sendt. Han kan åpne hver av dem og sende e-posten på nytt når den har feilet. Det finnes én adminrolle og ingen åpen registrering (ML 2026-12-06). Realizes UJ-4.

**Consequences (testable):**
- Uten innlogging gir `/admin` og hver adminhandling ingen tilgang, også når noen går rett til adressen eller kaller handlingen direkte.
- Listen viser e-poststatus (venter, sendes, sendt, feilet) for hver bestilling og melding.
- «Send e-post på nytt» sender én e-post til Andreas også ved dobbelttrykk, og oppdaterer statusen. Kunden får ingen ny bekreftelse.
- Admin-brukeren opprettes med en kommando og ikke gjennom nettsiden.

### 4.4 Galleri

**Description:** Eksempler på Andreas' arbeid, som bevis på kvalitet, fordi anmeldelser ikke finnes. Bildene vises i rutenett med tjenestenavn, slik at kunden ser hva hver tjeneste gir. Realizes UJ-3.

#### FR-15: Rutenett med forstørrelse

Galleriet viser Galleri-bilder i rutenett; et trykk forstørrer bildet. Realizes UJ-3.

**Consequences (testable):**
- Forstørret bilde kan lukkes med Esc og med en synlig knapp.
- Galleri-bildene er bilder tatt av Andreas.

#### FR-16: Beskrivelse og tjenestenavn under bildet

Under hvert Galleri-bilde står en kort beskrivelse og tjenestenavnet, og tjenestenavnet leder til tjenestesiden. Ingen pris under bildene. Realizes UJ-3.

**Consequences (testable):**
- Hvert Galleri-bilde har både en beskrivelse og et tjenestenavn, og tjenestenavnet lenker til siden for tjenesten.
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

I menyen heter siden «Om», og overskriften er «Om Andreas», fordi firmaet drives av én person (ML 2026-12-10). Adressen er fortsatt `/om-oss`, og dokumentene kaller siden «Om oss».

#### FR-20: Presentasjon av Andreas

Om oss viser profilbilde av Andreas, navn, kort presentasjon, og sertifikater og erfaring. Realizes UJ-3.

**Consequences (testable):**
- Andreas presenteres ikke på forsiden: ingen portrett eller omtale av ham. Navnet kan stå i løpende tekst og i bunnseksjonen.
- Presentasjonen bygger på Andreas' egen tekst (mottatt 2026-11-22): erfaring med foto og video fra drone til eiendomssalg, over fire års erfaring som droneoperatør, gjennomført kurs og eksamen for A1/A3, og hovedutstyret DJI Mini 4 Pro `[ASSUMPTION: Andreas skrev «DJI Mini Pro 4», men modellen heter Mini 4 Pro]`.
- Utstyret kan beskrives slik Andreas sier det: bilder opptil 48 MP i RAW og JPG, med dobbel nativ ISO-fusjon for bedre dynamisk omfang. Video opptil 4K/60 fps HDR, sakte film i 4K/100 fps og FHD/200 fps, med opptil 150 Mbps. Tekniske tall brukes sparsomt og bare på Om oss og Video, ikke i løpende tekst (NFR-8).
- Andreas skriver i førsteperson. Teksten på siden skrives om til en kort presentasjon, og Andreas godkjenner den før lansering (Q-15).
- Siden nevner ikke ansvarsforsikring (FR-5).
- Registreringsnummer og lignende dokumentasjon vises ikke før dokumentasjon foreligger.
- Beviset for A1/A3 kan omtales med utsteder og gyldighet (Luftfartstilsynet, gyldig til 6. februar 2030) når Andreas har godkjent teksten (Q-15). Sertifikatnummer, personopplysninger og QR-kode publiseres aldri, og selve beviset legges ikke i repoet.

### 4.7 Kontakt og bunnseksjon

**Description:** Kunden kan stille spørsmål uten å bestille. Realizes UJ-2.

#### FR-21: Kontakt

Kontakt viser Andreas' e-post og telefon (oppgitt av Andreas) og en lenke til bestilling. Realizes UJ-2.

**Consequences (testable):**
- E-post og telefon er lenker. De hentes fra miljøverdier, ikke fra Innholdsfilen, slik at repoet bare har testverdier (arkitektur AD-7, ML 2026-12-06).
- Kontakt har en lenke til bestillingsvisningen.
- Kontakt sier hvilke områder som dekkes, og at Andreas svarer innen 24 timer.

#### FR-22: Kontaktskjema i bunnseksjonen

Alle sider har en bunnseksjon med kontaktskjema for spørsmål og telefonnummeret til Andreas som lenke. Realizes UJ-2.

**Consequences (testable):**
- Kontaktskjemaet har navn, e-post og melding `[ASSUMPTION: feltene er et forslag fra prototypen, Andreas bekrefter, Q-14]`.
- Meldingen lagres og sendes til Andreas på e-post (FR-36). Kunden får vite at den er sendt bare når begge deler har lyktes. Ellers beholdes teksten, og siden viser en feilmelding med en annen måte å ta kontakt på.
- Tekst og skjemafelt i bunnseksjonen oppfyller kontrastkravene i NFR-3.

#### FR-23: FAQ

Bunnseksjonen har en FAQ med minst fire spørsmål (bildelevering, pris, dårlig vær, leveringstid). Svarene godkjennes av Andreas. Realizes UJ-2.

**Consequences (testable):**
- Ingen svar lover noe Andreas ikke har bekreftet.
- Svaret om dårlig vær sier at vær og vind kan gjøre at oppdraget må flyttes, og at det da flyttes til første egnede dag.
- FAQ-en sier at kunden kan avbestille eller flytte datoen. Versjon 1 har ingen avbestillingsfrist (Andreas 2026-12-01). Andreas kan innføre vilkår senere.
- Siden beskriver ikke hvordan betalingen skjer; det avtales direkte (bekreftet 2026-11-29).

#### FR-24: Personvernerklæring

Siden har en kort personvernerklæring, lenket fra bunnseksjonen og fra begge skjemaene. Realizes UJ-1, UJ-2.

**Consequences (testable):**
- Erklæringen sier hvilke opplysninger skjemaene samler inn, hvorfor, hvem som mottar dem og hvor lenge de lagres. Lagringstiden avtales med Andreas før lansering (Q-10).
- Erklæringen nevner at innlogget admin kan se opplysningene, og at adminsiden bruker en nødvendig cookie for innloggingen.
- Lenken til erklæringen finnes på alle sider og ved begge skjemaene.

### 4.8 Visuell stil og bevegelse

**Description:** Siden er mørk, matt og rolig, slik at bildene lyser fram, med lys tekst og én aksentfarge. Bevegelsen skal gi følelsen av å se boligen fra en drone (ML 2026-11-30). Palett, logo og detaljer står i addendum. Realizes UJ-1, UJ-3.

#### FR-25: Mørk palett med én aksentfarge

Siden har mørke flater, lys tekst og én aksentfarge. Andreas har sagt ja til fargene på skjermbildet av designforslag B (2026-12-01). Andreas har godkjent grafitt (ifølge ML 2026-12-01), og versjon 1 bygges med grafitt (addendum). Mosegrønt er ikke lenger forvalgt. Aksentfargen brukes som fyll på bestillingsknappen og send-knappen og sparsomt ellers.

**Consequences (testable):**
- Alle tekst- og bakgrunnspar oppfyller kontrastkravet i NFR-3, og kantene på skjemafelt har minst 3:1.
- Den lanserte siden har ett fargetema og ingen fargevelger. Velgeren i skissene er bare til utprøving.

#### FR-26: Utgått

Lysshowet (overgangen fra lys topp til mørk bunn) forutsetter den lyse retningen og er erstattet av FR-32 til FR-35 og FR-37 (ML 2026-11-30). Lysshowet var Andreas' ønske. Ifølge ML har Andreas sagt at det er greit å gå bort fra det (2026-12-01). Landingslysene ved bestillingsknappen (FR-37) beholdes som en liten lysdetalj. ID-en brukes ikke på nytt.

#### FR-32: Husfilm på forsiden *(Should)*

Øverst på forsiden viser rolige kamerabevegelser og overtoninger i stillbilder av en bolig, som om en drone filmer den. Alle bildene skal vise samme bolig `[ASSUMPTION: bildene i skissen ser ut til å vise samme hus; ikke bekreftet av Andreas]`. Realizes UJ-1, UJ-3.

**Consequences (testable):**
- Bevegelsen kan settes på pause og startes igjen med en synlig knapp som kan brukes med tastatur.
- Med `prefers-reduced-motion` vises et stillbilde.
- Tekst og knapper oppå bildene oppfyller NFR-3 gjennom hele forløpet.
- Siden omtaler ikke husfilmen som videoopptak.
- Bildene oppfyller FR-18.

#### FR-33: Droneovergang mellom sidene *(Should)*

Når kunden går til en annen side på nettstedet, toner skjermen over, og en drone «flyr» kunden dit. Realizes UJ-1.

**Consequences (testable):**
- Den nye siden vises ikke i et glimt før overgangen dekker den.
- Overgangen forsvinner av seg selv, også hvis siden eller bildene lastes tregt.
- Med `prefers-reduced-motion` byttes siden uten animasjon og uten ekstra ventetid.
- Lenker som åpnes i ny fane, og lenker ut av nettstedet, virker som vanlig.
- Sidebyttet starter ca. 0,2 sekunder etter trykket (ML 2026-12-12, Q-22).

#### FR-34: Drone i logo og meny *(Should)*

Dronen i logoen snurrer propellene mens kunden holder musen eller fingeren på logoen, og en liten drone viser hvilken menyside kunden er på. Realizes UJ-1.

**Consequences (testable):**
- Et kort trykk på logoen går til forsiden. Et langt trykk bare snurrer propellene.
- Den valgte menysiden er også markert på en måte som virker uten dronen og uten bevegelse, og leses opp av skjermlesere.

#### FR-35: Myke scrolleeffekter *(Should)*

Når kunden scroller, beveger toppbildet på forsiden seg litt saktere enn siden, og innholdet lenger ned toner rolig inn. Realizes UJ-1.

**Consequences (testable):**
- Med `prefers-reduced-motion` er det ingen slik bevegelse, og alt innhold er synlig.
- Alt innhold er synlig selv om effektene ikke kjører.
- FR-32 til FR-35 og FR-37 forverrer ikke ytelsesmålene i NFR-1.

#### FR-37: Landingslys på bestillingsknappen *(Should, endret)*

*Endret 13. desember 2026 (ML): de små lysene ble for mye og ble hengende igjen etter knappen. I stedet har den fylte knappen et svakt lys rundt seg når pekeren er over den eller den trykkes. Teksten under viser det opprinnelige kravet.*

I det kunden trykker på bestillingsknappen, tennes små, diskrete lys rundt den, som på en landingsplass for dronen (ML 2026-11-30). Realizes UJ-1.

**Consequences (testable):**
- Lysene tennes ved trykket, blinker ikke og er tent før siden byttes.
- Lysene forlenger ikke ventetiden i FR-33 og endrer ikke hva knappen gjør.
- Lysene dekker verken tekst eller skjemafelt og leses ikke opp av skjermlesere.
- Med `prefers-reduced-motion` er det ingen animasjon.
- Når kunden går tilbake til siden, er lysene slukket.

#### FR-27: Logo

Dimmen Dronefoto har en logo (ordmerke og symbol) i fire utgaver: farge på lys bakgrunn, farge på mørk bakgrunn, svart på hvit og hvit på svart (de to siste uten aksentfarge). Andreas har sagt ja til logoen på skjermbildet av designforslag B, der symbolet er en drone sett ovenfra (2026-12-01).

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

*Utsatt 13. desember 2026 (ML): tas etter innleveringen (Story 2.5). Innholdsfilen tar allerede imot lenker (`social`), men siden viser dem ikke ennå.*

Siden kan få lenker til Instagram, Facebook og YouTube senere uten omstrukturering, og kontoene trenger ikke å finnes ved lansering.

**Consequences (testable):**
- Bunnseksjonen eller Om oss har plass til tre lenker som kan slås på ved å legge dem i Innholdsfilen, uten kodeendring.

### 4.10 Felles kvalitetskrav (NFR)

- **NFR-1 Ytelse:** På mobil er LCP ≤ 2,5 s og CLS ≤ 0,1 på Forside og Galleri `[ASSUMPTION: målene er fra research, ikke fra briefen]`. Bildene er skalert for nett, og hovedbildet lastes først (ikke utsatt). Realiserer SM-4.
- **NFR-2 Mobil og nettlesere:** Alle sider fungerer fra 360 px bredde og i gjeldende versjoner av Chrome, Safari, Firefox, Edge og Opera. Mobil er primær `[ASSUMPTION: meglere ser siden mest på mobil]`.
- **NFR-3 Tilgjengelighet:** Kontrasten oppfyller minst WCAG 2.1 AA for all tekst (også i bunnseksjonen) `[ASSUMPTION: AA er nivået]`, synlig fokusmarkering, tastaturbruk i hele bestillingsløpet og galleriet, etiketter på alle skjemafelt, alternativ tekst på bilder, og respekt for `prefers-reduced-motion`. Bevegelse som starter av seg selv og varer mer enn 5 sekunder, kan settes på pause.
- **NFR-4 Personvern:** Ingen analyse- eller sporingscookies, og ingen innebygde kart eller videoer som setter cookies. De offentlige sidene setter ingen cookies og bruker ingen lagring i nettleseren. Eneste unntak er den nødvendige øktcookien for innlogget admin (FR-38). Skjemadata brukes bare til å behandle bestillingen eller spørsmålet, og personvernerklæringen (FR-24) sier det.
- **NFR-5 Hosting og drift:** Siden har en del som kjører på en server og tar imot, lagrer og sender bestillinger. Den er derfor ikke lenger en ren statisk side (endret 2026-11-30; avgjørelsen er fra 2026-11-29). Den skal ikke knyttes unødig til én vert, ikke publiseres hos en vert som forbyr kommersiell bruk, og bruke HTTPS når den publiseres. Leveransen i IBE160 kjører lokalt (ML 2026-12-01). Vert, database i drift og e-posttjeneste velges før lansering (Q-7, Q-10).
- **NFR-6 Språk:** Norsk bokmål.
- **NFR-7 Søkbarhet:** Unike sidetitler og søkebeskrivelser, alternativ tekst, og strukturert data (FR-7). Ingen markering som krever foretaksopplysninger før de finnes.
- **NFR-8 Tone og tekstmengde:** Tekstene er korte, rolige og ærlige: profesjonelle uten overdrevet salgsspråk, uten å late som om firmaet er større enn det er, og uten effektstatistikk. Få knapper og lite tekst. Advarselen fra Andreas' favorittside («litt for proff») gjelder: siden skal være enklere og varmere enn siden til en stor aktør.
- **NFR-9 Kjørbar og testbar lokalt:** En sensor kan starte appen på en ren maskin ved å følge README, uten kontoene eller hemmelighetene våre. Meningsfull logikk (validering, spamvern, lagring og sending) har automatiske tester, og ingen hemmeligheter ligger i repoet eller historikken. E-post kan kjøres i en testmodus uten ekte utsending `[ASSUMPTION: testmodus godtas; kontrolleres mot kursmaterialet]`.

### 4.11 Begrensninger og rekkverk

- **Markedsføring og ærlighet:** Siden bruker ikke effektstatistikk uten kilde, skriver ikke om forsikring eller tillatelser til å ta betalt (FR-5), later ikke som anmeldelser eller kundelogoer finnes, og viser ikke digitalt redigerte bilder som skjuler forhold ved boligen.
- **Luftrom:** Siden lover ikke at dronen kan fly på alle adresser (FR-5).
- **Ordlyd:** Ingen tekst skal antyde at Dimmen leverer droner. Dimmen leverer bilder.
- **Bilder av boliger:** se FR-16 og FR-18.
- **Kostnad og frist:** Budsjett er ikke oppgitt. Gratisnivå brukes der vilkårene tillater kommersiell bruk, ellers avtales kostnad med Andreas. Fristen er 15. desember 2026 (SM-1).

## 5. Non-Goals (Explicit)

- Betaling på nett, kalenderbooking og oppdragsstyring.
- Innlogging for kunder. Bare Andreas har innlogging, på adminsiden (FR-38).
- Nettsiden leverer ikke bilder; Andreas sender dem selv.
- Kundeanmeldelser, blogg og referanser (finnes ikke ennå, og siden later ikke som om de finnes).
- Aktive sosiale medier.
- Effekt- eller salgsstatistikk («raskere salg») uten sporbar kilde.
- Å bli en bred fotografbedrift: ingen 3D-visning, plantegning eller bedriftsfoto.
- Analyse- og sporingscookies.

## 6. MVP Scope

### 6.1 In Scope

- **Must:** fem hovedsider (Forside, Tjenester, Galleri, Om oss (i menyen «Om»), Kontakt), fire tjenestesider og bestillingsvisningen, med bunnseksjon (kontaktskjema og FAQ) på alle; bestillingsskjema med fem felt, bekreftelse på siden og automatisk bekreftelse på e-post, bestillingen til Andreas på e-post og lagring av bestillingen; adminside der Andreas ser bestillinger og meldinger og kan sende e-posten på nytt (FR-38); bestillingsknapp som følger med; mørk, rolig design med logo og palett; Galleri med bilder tatt av Andreas, og samtykke eller anonymisering på plass; personvernerklæring, innholdsfil og vern mot søppelpost uten cookies; appen kan kjøres og testes lokalt (NFR-9).
- **Should:** husfilm (FR-32), droneovergang (FR-33), drone i logo og meny (FR-34), myke scrolleeffekter (FR-35), landingslys på bestillingsknappen (FR-37), strukturert prisdata (FR-7), klar for sosiale medier (FR-30). Siden fungerer uten dem. Bevegelsen er Should, ikke Must, fordi lastetid og lesbarhet på mobil går foran.

### 6.2 Out of Scope for MVP

- **Could, bare hvis det er tid:** bestillingsknapp som spretter mykt, lydsignal ved bestilling (av som standard, ingen automatisk avspilling), gatebilde til naboene i samme bestilling, ekte dronevideo av et hus øverst på forsiden uten lyd, i stedet for husfilmen (kan stride mot ytelsesmålet og må ha pauseknapp), veilederen «Finn riktig tjeneste» på Tjenester (ML 2026-11-29).
- Alt i §5 (Non-Goals).
- Video i galleriet (skissen prøver ett klipp; ikke del av versjon 1, Q-21).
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
- **SM-C2**: Visuelle effekter (husfilm, overganger, scrolleeffekter, landingslys, bilder) skal ikke optimaliseres på bekostning av lastetid og lesbarhet. Counterbalances SM-4, FR-32 til FR-35 og FR-37.

## 8. Open Questions

Ingen av spørsmålene stopper UX, arkitektur eller utvikling. Standardtekst vises i parentes og brukes under byggingen. Alle spørsmålene er til Andreas, med mindre noe annet står. Nye svar føres inn her uten at resten av PRD-en åpnes på nytt, med mindre et krav må endres.

### Må avklares før lansering (A)

- **Q-4 Samtykke fra boligeierne:** Eierne er ikke spurt (Andreas 2026-12-01). Andreas kjenner den ene og tror det går bra. Ifølge Andreas har en megler, som har brukt bildene i annonser, sagt ja til bruken og til at de publiseres. Det foreligger ikke skriftlig, og det er ikke samtykke fra eierne. Andreas har godtatt at dronebildene og profilbildet ligger i det offentlige repoet, men det dekker ikke eierne. Bildene ligger der allerede. Husfilmen (FR-32) viser én bolig stort på forsiden, så samtykket må dekke det, og Andreas bekrefter at bildene viser samme hus. Avklar også om Datatilsynets veiledning om filming gjelder stillbilder. (Standard: før lansering har hvert publiserte bilde skriftlig samtykke, eller det anonymiseres eller byttes, FR-18.) *Avklart 2026-12-10 (ML):* Megleren som brukte bildene, sier at Andreas kan bruke dem. Bildene viser ingen adresse og ingen synlige kjennetegn på hvem som bor der, og regnes derfor som anonyme etter FR-18. Begrunnelsen føres per bilde i samtykkelisten (Story 4.1). Andreas har godkjent at opplysninger om ham, også profilbildet, ligger i databasen og i det offentlige repoet.
- **Q-7 Publisering (ML og Andreas):** *Delvis avklart 2026-12-01:* leveransen i IBE160 kjører lokalt. Gjenstår: hvilken vert brukes ved lansering? Den må kunne kjøre en Node-server og tillate kommersiell bruk (Vercel Hobby er ikke tillatt).
- **Q-10 E-post, lagring og personvern (ML):** *Delvis avklart 2026-12-06 i arkitekturen:* e-post går i testmodus lokalt, og bestillinger lagres i PGlite lokalt og i PostgreSQL hos Supabase (EU) ved lansering. Admin henter dem ut på adminsiden (FR-38). Gjenstår før lansering: e-posttjeneste, lagringstid og sletting, og hva personvernerklæringen skal si om dem. *2026-12-13:* Andreas godtar at opplysninger slettes innen 12 måneder. Sletting er ikke bygd og må gjøres for hånd.

### Kan bygges med standardtekst, bekreftes før lansering (B)

- **Q-6 Dekning** *(reisetillegg besvart 2026-11-29: nevnes ikke):* Hvordan håndteres adresser utenfor dekning eller i luftromsrestriksjon? (Standard: luftromsforbehold som i FR-5.)
- **Q-14 Tekster:** Kontaktskjemaets felt og FAQ-innhold. (Standard: feltene i FR-22 og FAQ som i FR-23.)
- **Q-15 Om oss:** Erfaring, kurs og utstyr er mottatt fra Andreas (FR-20). Dronebildet er profilbilde. Andreas har ikke noe tydeligere dronebilde (2026-12-01). Mangler: godkjenning av teksten på Om oss, inkludert omtalen av A1/A3-beviset (FR-20), forsidetekst, om det finnes flere sertifikater enn A1/A3 som skal listes, og modellnavnet på dronen (Mini 4 Pro). (Standard: opplysningene i FR-20.) *2026-12-13:* Andreas har godkjent tekstene på forsiden og «Om», og bildene.
- **Q-16 Godkjenning** *(fargene og logoen besvart 2026-12-01: ML sendte skjermbilde av den mørke retningen, og Andreas liker dem. Skjermbildet ligger ikke i repoet. Grafitt ble godkjent av Andreas ifølge ML 2026-12-01):* Ifølge ML har Andreas sagt ja til å gå bort fra lysshowet (FR-26, 2026-12-01). Det er ikke bekreftet at Andreas har sett og godkjent bevegelsene (FR-32 til FR-35 og FR-37). Layout bør sjekkes visuelt mot konkurrentene. (Gjelder: designforslag 1 med grafitt.)

### Kan vente til etter lansering (C)

- **Q-19 Tidligere oppdrag:** Andreas har hatt betalte oppdrag. Kan noen av kundene (meglere eller selgere) gi en kort omtale, la seg nevne ved navn eller godkjenne bilder fra oppdraget til Galleriet? Hvilken pris tok han? Siden viser ingen omtale eller kundenavn før noen har sagt ja (FR-3, §5). *Delvis besvart 2026-11-29:* ifølge Andreas kan navnet og firmaet til en megler brukes (navnet holdes ute av repoet). Megleren har ikke skrevet noen omtale. Ingen sitat publiseres i meglerens navn før megleren selv har skrevet eller skriftlig godkjent ordlyden. Om navnet skal vises uten omtale, er ikke avgjort. *2026-12-01:* Spørsmålet om megleren vil skrive en omtale, er fortsatt ubesvart. Versjon 1 har ingen omtale.
- **Q-9 Redigering:** Hvordan skal Andreas selv endre tekst, priser og bilder etter prosjektet?
- **Q-18 Mål:** Hva er Andreas' egne mål og tall for de første månedene, og teller telefonhenvendelser?

### Avklart

- **Q-1 Pris og mva** (2026-12-01): foto 2 000 kr og film 3 000 kr, uten mva. i denne tidlige fasen (FR-4). Boligfoto kan beskrives med «Eks. 10–20 bilder». Video avtales på forhånd. Siden skriver ikke om redigering (FR-5). Ses på igjen hvis Andreas blir mva-registrert. *2026-12-13:* Andreas vil ikke at mva. nevnes på siden.
- **Q-2 Leveringstid** (2026-11-29): 1–3 dager etter at bildene er tatt (FR-5).
- **Q-3 Bruksrett** (2026-12-01): Andreas har godkjent ordlyden i FR-5.
- **Q-5 Prosess** (2026-11-29): Andreas svarte at siden kanskje kan fjernes. ML godkjente å fjerne den (§4.5).
- **Q-8 Domene** (2026-11-29): Andreas ordner domenet `[ASSUMPTION: Andreas blir eier og betaler]`. Det må være registrert før lansering.
- **Q-11 Foretak** (2026-12-01): Andreas har ikke foretak eller organisasjonsnummer, kanskje senere. Siden viser ingen av delene. Om loven krever slike opplysninger på en side som denne, er ikke bekreftet (addendum §3). Ses på igjen når foretak opprettes.
- **Q-12 Vilkår** (2026-11-29 og 2026-12-01): ved dårlig vær flyttes oppdraget til første egnede dag. Kunden kan avbestille eller flytte datoen, og versjon 1 har ingen avbestillingsfrist. Betaling nevnes ikke på siden, og siden nevner ingen gebyrer.
- **Q-13 Tillatelser** (2026-12-01, for innholdet på siden): siden skriver ikke noe om dette (FR-5). Andreas har gitt sin vurdering av hva som kreves. Den er ikke bekreftet skriftlig av Luftfartstilsynet eller kontrollert av oss, og ansvaret ligger hos Andreas som operatør. Detaljene holdes ute av det offentlige repoet.
- **Q-17 Svartid** (2026-11-29): Andreas svarer på bestillinger og spørsmål innen 24 timer (FR-3, FR-12).
- **Q-20 Når e-posten feiler** (ML 2026-12-01): bekreftelsen vises bare når bestillingen er lagret og e-posten til Andreas er sendt. Meldinger fra kontaktskjemaet lagres på samme måte (FR-10, FR-22, FR-36).
- **Q-21 Video i galleriet** (ML 2026-12-01): ingen video i versjon 1.
- **Hvem oppdager at e-posten feilet** (ML 2026-12-06): hver bestilling og melding har en e-poststatus. Adminsiden og kommandoen `npm run unsent` viser dem som ikke er sendt (FR-36, FR-38).
- **Q-22 Ventetid ved sidebytte** (2026-11-30): ML satte ventetiden før sidebyttet til ca. 0,4 sekunder (FR-33). Endret til ca. 0,2 sekunder 2026-12-12, etter at ML prøvde den bygde overgangen. Opplevelsen skal kontrolleres på en ekte telefon.

## 9. Assumptions Index

- FR-4 — «ikke noe mva» betyr at Andreas ikke er mva-registrert (siden nevner ikke mva., se FR-4).
- FR-5 — siden sier «dager»; det er ikke avklart om Andreas mener arbeidsdager.
- Q-8 — Andreas blir eier av domenet og betaler det.
- FR-12 — Andreas bekrefter tidspunktet manuelt, og den automatiske e-posten lover ikke mer.
- FR-22 — kontaktskjemaets felt er navn, e-post og melding (Q-14).
- FR-32 — bildene i husfilmen viser samme hus.
- NFR-9 — e-post i testmodus godtas ved sensur.
- NFR-1 — LCP ≤ 2,5 s og CLS ≤ 0,1 på mobil (fra research, ikke fra briefen).
- NFR-2 — meglere ser siden mest på mobil.
- NFR-3 — WCAG 2.1 AA som tilgjengelighetsnivå.
- SM-2 — første bestilling eller henvendelse innen 30 dager etter at lenken er delt.
- SM-3 — 4 av 5 testpersoner klarer testen.
- SM-6 — minst 8 av 10 bestillinger kan bekreftes uten oppfølgingsspørsmål.
