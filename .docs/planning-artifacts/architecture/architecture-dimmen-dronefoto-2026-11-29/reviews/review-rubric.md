---
type: review
lens: rubrikk (good-spine-sjekkliste)
target: ../ARCHITECTURE-SPINE.md (status draft, updated 2026-12-06)
reviewed: 2026-12-06
reviewer: uavhengig gjennomgang (Claude), spinen er ikke endret
---

# Gjennomgang av arkitekturspinen mot rubrikken

## Dom

Spinen er godt strukturert, kort og dekker de fleste delingspunktene for bestilling, kontakt, e-post og innhold. Den har likevel én regel som stopper bygging og oppsett hvis den følges bokstavelig (AD-2 `server-only` overalt), to regler som motsier hverandre (AD-2 mot AD-9), og flere hull akkurat der stories vil gå hver sin vei: hvordan tester bytter database og e-post, hvordan PGlite deles mellom prosesser, hva «oppsettkommandoen» gjør, hvilke adresser sidene har, og hvordan skjemaet beholder innholdet ved feil. PRD-en og spinen er heller ikke i takt (adminside, kontaktopplysninger). Rettes funnene under, er spinen klar til epics og stories.

Sammendrag: 1 kritisk, 5 høye, 8 middels, 11 lave.

## Sjekkliste

| Punkt | Vurdering |
| --- | --- |
| Fester de reelle delingspunktene | Delvis. Mangler: testsømmen for services, adresser og spørreparametre, gjengivelsesmåte (statisk eller dynamisk), oppsett og miljøverdier, E2E-miljø, bildebehandling. |
| Hver regel kan håndheves og hindrer det den sier | Delvis. AD-2 er ikke gjennomførbar slik den står (F-1, F-2). AD-6 er for streng til å følges (F-10). Konvensjonen for svar fra Server Functions stopper ikke tap av skjemainnhold (F-3). |
| Ingenting under Deferred kan gi sprik | Stort sett ja. Men fallback for Better Auth mangler (F-12), og drift ved lansering (sikkerhetskopi, migrering til Supabase) står ikke (F-20). |
| Teknologien er aktuell | Ingen åpenbare feil i versjonene. Node-kravet er oppgitt ulikt (F-16). Versjoner kontrolleres av en annen gjennomgang. |
| Dekker spesifikasjonen (PRD) | FR-ene er nevnt i kartet, men FR-38 finnes ikke i PRD-en, og PRD-en sier fortsatt «ingen adminside» og at kontaktopplysninger kommer fra Innholdsfilen (F-5). FR-18 og NFR-1 har ingen mekanisme (F-11). NFR-3 og NFR-7 er ikke bundet. |
| Hver dimensjon er avgjort, utsatt eller åpent spørsmål | Miljøer og oppsett er delvis tause (F-7). Sikkerhetskopi og migrering ved lansering er tause (F-20). Gjengivelsesmåte er taus (F-9). |
| Riktig størrelse for én nybegynner og 9 dager | Lagdelingen og CI er fornuftig. Adminside med Better Auth er den største risikoen og har ingen kuttlinje eller fallback i spinen (F-12). `server-only` i hver fil og «ingen tekst i koden» er regler som blir misforstått eller brutt (F-1, F-10). |

## Funn

### F-1 — `import 'server-only'` i hver fil stopper tester, skript og drizzle-kit
- **Alvor:** kritisk
- **Sted:** AD-2 (også AD-3, AD-9, AD-11, AD-12)
- **Problem:** Pakken `server-only` kaster en feil når den lastes utenfor Next.js sin server-bundle (den er bare tom under betingelsen `react-server`). Følges regelen bokstavelig, krasjer:
  - Vitest-testene av `services` (AD-12), fordi Vitest ikke bruker `react-server`-betingelsen,
  - `npm run create-admin` og `npm run unsent` (AD-4, AD-9), som kjører i vanlig Node,
  - `drizzle-kit generate/migrate` (AD-3), som laster `src/server/db/schema.ts`,
  - Better Auth sin CLI for å lage tabellskjemaet, som laster auth-oppsettet.
  Dermed kan også oppsettkommandoen i AD-11 feile på sensors maskin.
- **Rettelse:** Skriv regelen om slik:
  1. `import 'server-only'` står bare i filer som leser hemmeligheter eller åpner tilkoblinger: `src/server/config.ts`, `src/server/db/client.ts`, `src/server/email/*`, `src/server/auth/*`. Ikke i `db/schema.ts` eller i `actions/schemas.ts`.
  2. `vitest.config.ts` peker `server-only` til en tom fil (`resolve.alias`), eller hver testfil har `vi.mock('server-only', () => ({}))`. Velg én av dem i spinen.
  3. Skriptene kjøres med `tsx --conditions=react-server scripts/<navn>.ts`, eller importerer bare filer uten `server-only`.
  4. Det som faktisk hindrer lekkasje til nettleseren, er importgrensen. Håndhev den med ESLint `no-restricted-imports` for `src/components/**` og klientfiler, så blir regelen kontrollerbar i CI (AD-13).

### F-2 — AD-2 forbyr det AD-9 og adminsiden krever
- **Alvor:** høy
- **Sted:** AD-2, AD-9, Capability-kartet (Adminside)
- **Problem:** AD-2 sier at `src/app` aldri importerer fra `src/server/auth` eller `src/server/services`, bare Server Functions fra `actions`. Men:
  - AD-9 krever at hver adminside (i `src/app/admin`) kaller `requireAdmin()` fra `src/server/auth`,
  - Better Auth trenger rutefila `src/app/api/auth/[...all]/route.ts`, som importerer `auth` fra `src/server/auth`,
  - Adminlistene må hentes i en Server Component. Med AD-2 må det skje via en Server Function, som er laget for endringer (og blir et offentlig POST-endepunkt), ikke for å lese data.
  Én story vil importere `services` direkte, en annen vil lage en «action» for å lese. Det er nøyaktig spriket AD-2 skulle hindre.
- **Rettelse:** Skill mellom Server Components og Client Components i regelen:
  - Client Components (`'use client'`) importerer aldri fra `src/server`, unntatt Server Functions fra `src/server/actions`.
  - Server Components i `src/app` kan importere lesefunksjoner fra `src/server/services` og `requireAdmin()` fra `src/server/auth`.
  - `src/app/api/auth/[...all]/route.ts` er eneste fil som importerer selve `auth`-objektet utenfor `src/server/auth`.
  - Endringer (skjemaer, «Send e-post på nytt», innlogging) går alltid via `src/server/actions`.
  Oppdater diagrammet med en pil fra Visning til Regler (bare lesing) og fra Visning til Innlogging.

### F-3 — Skjemaet tømmes ved feil, og svaret mangler klokkeslett
- **Alvor:** høy
- **Sted:** Konvensjonen «Svar fra Server Functions», AD-4, AD-8 (FR-10, FR-22)
- **Problem:** I React 19 tilbakestilles et skjema med `<form action={fn}>` automatisk når handlingen er ferdig, også når den returnerer `{ ok: false }`. FR-10 og FR-22 krever at innholdet beholdes ved feil. En nybegynner som følger Next.js-eksemplene med `useActionState`, mister innholdet uten å merke det før Playwright-testen. FR-10 krever også «Bestilling sendt kl. HH:MM», men svarformen `{ ok: true }` har ikke plass til tidspunktet. Da vil noen bruke klokka i nettleseren og andre `created_at`.
- **Rettelse:** Utvid konvensjonen:
  - `{ ok: true, data? }` og `{ ok: false, fieldErrors?, message?, values? }`.
  - Ved feil returneres de innsendte verdiene i `values`, og feltene bruker dem som `defaultValue` (eller skjemaet styres med `onSubmit` og `startTransition`). Velg én måte i spinen.
  - Bestilling returnerer `data.sentAt` (ISO, fra serveren), som vises i Europe/Oslo.
  - Legg til en Playwright-sjekk: ved feil står feltene fortsatt utfylt.

### F-4 — PGlite: én prosess, én instans, ikke delt med skript og E2E
- **Alvor:** høy
- **Sted:** AD-3, AD-4 (`npm run unsent`), AD-9 (`npm run create-admin`), AD-12
- **Problem:** PGlite er en database i samme prosess og tåler ikke at to prosesser åpner samme mappe samtidig. Det gir låsefeil eller ødelagte data. Spinen sier ikke:
  - at `client.ts` må lage én instans per prosess (Next.js dev med hot reload laster moduler på nytt og kan lage flere instanser),
  - at `create-admin` og `unsent` ikke kan kjøre mens `npm run dev` kjører mot `data/`,
  - hvilken database Playwright bruker. Kjører E2E mot `data/`, blandes testdata med utviklingsdata, og `mail-out/` fylles.
  Next.js må trolig også få beskjed om ikke å bundle PGlite (WASM).
- **Rettelse:** Legg til i AD-3:
  - `src/server/db/client.ts` lager én instans lagret på `globalThis`, og datamappen kommer fra en miljøverdi (for eksempel `PGLITE_DATA_DIR`, standard `./data/pglite`, `memory://` i tester).
  - Skript som åpner databasen, kjøres bare når dev-serveren er stoppet. Det står i README og skrives ut av skriptet. Alternativt flyttes «ikke sendt»-lista helt til adminsiden.
  - Playwright starter appen med egen datamappe (for eksempel `./data/e2e`, slettes før kjøring) og egen `mail-out/e2e`.
  - `next.config.ts` har `serverExternalPackages: ['@electric-sql/pglite']`, eller det oppsettet PGlite-dokumentasjonen anbefaler for Next.js. Prøv det første byggedag.

### F-5 — PRD-en og spinen er ikke i takt
- **Alvor:** høy
- **Sted:** Frontmatter `binds`, AD-7, AD-9, Capability-kartet
- **Problem:** Spinen binder FR-38, som ikke finnes i PRD-en. PRD-en sier fortsatt det motsatte: FR-36 sier «Det finnes ingen adminside» og «Lagrede opplysninger kan ikke hentes ut gjennom nettsiden», og §5 har «Innlogging og eget adminpanel» som ikke-mål. FR-21 sier at e-post og telefon «hentes fra Innholdsfilen», mens AD-7 henter dem fra miljøverdier. Når stories lages fra PRD-en, får de motstridende akseptansekriterier. Sensor vil også se avviket.
- **Rettelse:** Før epics lages: legg FR-38 inn i PRD-en (liste, detalj, «Send e-post på nytt», én admin, ingen registrering), fjern «Innlogging og eget adminpanel» fra §5, endre FR-36 til at opplysningene bare kan hentes ut av innlogget admin, og endre FR-21 til at kontaktopplysningene kommer fra miljøverdier. Inntil det er gjort, sett et åpent spørsmål i spinen med dato.

### F-6 — Testsømmen for `services` er ikke bestemt
- **Alvor:** høy
- **Sted:** AD-2, AD-3, AD-5, AD-12
- **Problem:** AD-12 sier at Vitest tester reglene med PGlite i minnet og falsk e-post som kan få beskjed om å feile, men ikke hvordan `services` får den falske utgaven. Importerer `services/booking.ts` `db` og `emailSender` direkte, åpner testene den ekte `data/`-mappa ved import, og hver story finner sin egen løsning (`vi.mock`, miljøverdier eller parametre). Bestilling, kontakt og admin vil da testes på tre ulike måter.
- **Rettelse:** Bestem én måte i AD-2 eller AD-12. Enklest å forklare: hver funksjon i `services` tar avhengighetene som et siste argument, `createBooking(input, deps = defaultDeps)`, der `deps = { db, email, now }`. Testene sender inn en PGlite-instans i minnet (med migrasjonene kjørt via `drizzle-orm/pglite/migrator`) og `FakeEmailSender`. Da trenger heller ikke testene `server-only` i `services`.

### F-7 — Oppsettkommandoen, miljøverdiene og migreringen har ingen navn
- **Alvor:** middels
- **Sted:** AD-3, AD-9, AD-11
- **Problem:** AD-11 sier «en oppsettkommando» uten navn eller innhold. Det er uklart når migrasjonene kjøres (oppsett, ved oppstart, i tester, i CI), om admin opprettes i oppsettet, og om Playwright-nettleserne lastes ned. Miljøverdiene er spredt over flere regler, og noen mangler (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, datamappe). Sensor har bare README og 15–20 minutter.
- **Rettelse:** Legg til en tabell i AD-11 med alle miljøverdier, standardverdi i `.env.example` og hvem som leser dem. Navngi kommandoen, for eksempel `npm run setup`, som (1) kopierer `.env.example` til `.env` hvis den mangler, (2) kjører `drizzle-kit migrate`, (3) oppretter admin med standardverdiene. Testene kjører migrasjonene selv. `npx playwright install` står i README. Skriptene må virke på Windows, macOS og Linux (bruk Node-skript, ikke `cp` eller `rm -rf`).

### F-8 — Adresser, spørreparameter og standardtjeneste er ikke festet
- **Alvor:** middels
- **Sted:** Consistency Conventions (Språk), AD-6 (`slug`), FR-6
- **Problem:** Spinen sier at adresser er på norsk og at `slug` brukes i adresser, men ikke hvilke adresser. Skissene bruker `?service=`, som strider mot regelen om norske adresser. FR-6 lenker til bestilling fra mange sider (tjenestesider, flytende knapp, Kontakt, Galleri), så hver story vil ellers velge sin egen form. Standardtjenesten (Boligfoto) må også ligge ett sted.
- **Rettelse:** Legg en rutetabell i Structural Seed: `/`, `/tjenester`, `/tjenester/[slug]`, `/galleri`, `/om-oss`, `/kontakt`, `/bestill?tjeneste=<slug>`, `/personvern`, `/admin`, `/admin/logg-inn`. Skriv at en ukjent `tjeneste` gir standardtjenesten, og at standarden er merket i `content.json` (for eksempel `defaultService`). Lenker bygges med én hjelpefunksjon, for eksempel `bookingHref(slug?)`.

### F-9 — Gjengivelsesmåte og minstetiden i spamsjekken er ikke bestemt
- **Alvor:** middels
- **Sted:** AD-8, AD-7, Design Paradigm
- **Problem:** Spinen sier ikke om de offentlige sidene lages statisk ved bygging eller ved hver forespørsel. Det påvirker to regler:
  - Minstetiden i AD-8: lages skjemaet statisk og tidspunktet settes på serveren, blir det byggetidspunktet, og sjekken slår aldri til. Settes det i nettleseren, er det lett å forfalske, men godt nok mot enkle roboter.
  - En ekte person som fyller ut skjemaet med autofyll på få sekunder, stoppes av minstetiden. AD-8 sier at stoppede innsendinger verken lagres eller sendes, men ikke hva personen ser. Viser siden «sendt», går bestillingen tapt uten varsel.
- **Rettelse:** Skriv i AD-8: de offentlige sidene er statiske, tidspunktet settes i et skjult felt når skjemaet vises i nettleseren, og minstetiden er én konstant (for eksempel 3 sekunder) i spamsjekkmodulen. Fylt honeypot gir et stille `{ ok: true }` uten lagring. For kort tid gir `{ ok: false, message }` med beskjed om å prøve igjen, slik at ekte kunder ikke mister bestillingen. Vurder å la Kontakt og bunnseksjonen lese `CONTACT_*` når siden bygges, og skriv det i AD-7.

### F-10 — Regelen om tekst i koden er for streng, og Zod-skjemaene har ikke noe sted å deles
- **Alvor:** middels
- **Sted:** AD-6, AD-8, Consistency Conventions (Språk)
- **Problem:** AD-6 sier at ingen komponent skriver brukersynlig tekst direkte i koden, og konvensjonen sier at alt brukeren ser, kommer fra `content.json`. Det omfatter da feilmeldinger fra Zod, e-posttekster, sidetitler, `aria-label`, tekst på adminsiden og 404-siden. Regelen vil bli brutt i nesten hver story eller gi en svært stor `content.json`. I tillegg ligger skjemaskjemaene i `src/server/actions/schemas.ts`. Vil noen bruke de samme reglene i nettleseren (AD-8 tillater kontroll i nettleseren som hjelp), må de importere fra `src/server`, noe AD-2 forbyr. Da blir reglene skrevet to ganger.
- **Rettelse:** Avgrens AD-6 til innhold Andreas kan ønske å endre: sidetekster, priser, tjenester, FAQ, bildelister, e-postmaler og sosiale lenker. Feilmeldinger og tekst på adminsiden står samlet i én fil, for eksempel `src/content/messages.ts`. Bestem at kontrollen i nettleseren bare bruker HTML-attributter (`required`, `type="email"`, `min` på dato), slik at Zod bare finnes på serveren, eller flytt `schemas.ts` til en delt mappe uten `server-only` (for eksempel `src/lib/validation`). Skriv også at gyldige `slug`-verdier hentes fra `src/content`, og legg pilen Mottak → Innhold inn i diagrammet.

### F-11 — Bilder: ingen regel for FR-18 og NFR-1
- **Alvor:** middels
- **Sted:** Capability-kartet (FR-15 til FR-18), Structural Seed (`public/bilder/`)
- **Problem:** FR-18 krever at ingen publisert bildefil har GPS-data, og NFR-1 krever skalerte bilder og at hovedbildet lastes først. Spinen sier ikke om bildene vises med `next/image` eller `<img>`, hvor originalene ligger, eller hvem som fjerner EXIF. Galleri, forside og tjenestesider kan løse det på hver sin måte, og originaler med GPS kan havne i det offentlige repoet.
- **Rettelse:** Legg til en regel: bare bilder uten EXIF legges i `public/bilder/` (originaler aldri i Git), alle bilder vises med `next/image` med bredde, høyde og `alt` fra `content.json`, og hovedbildet har `priority`. Legg til en Vitest-test som leser alle filer i `public/bilder/` og feiler hvis en har GPS-data.

### F-12 — Adminside med Better Auth har ingen kuttlinje eller fallback i spinen
- **Alvor:** middels
- **Sted:** AD-9, Deferred
- **Problem:** Memloggen sier at Better Auth med Drizzle mot PGlite ikke er bekreftet, og at fallback er egen innlogging med iron-session. Spinen nevner ikke dette. For én nybegynner med 9 dager er adminsiden den største risikoen: innlogging, økt, tilgangskontroll, egne tester og en ny PRD-endring. Uten kuttlinje kan adminsiden ta tid fra Must-kravene (bestilling, e-post, lagring, sider).
- **Rettelse:** Legg til et åpent spørsmål eller en merknad i AD-9: «Prøv Better Auth mot PGlite første byggedag, med maks en halv dag. Virker det ikke, brukes alternativ B (iron-session), og AD-9 oppdateres.» Skriv også i spinen at adminsiden bygges etter at Must-kravene er grønne i CI, og at `npm run unsent` er reserveløsningen hvis adminsiden ikke rekker fram.

### F-13 — CI kontrollerer ikke typer eller bygging
- **Alvor:** middels
- **Sted:** AD-13
- **Problem:** ESLint, Prettier og Vitest fanger ikke typefeil i hele prosjektet, og ikke feil som bare viser seg ved `next build` (for eksempel ugyldig innhold som stopper bygget i AD-6, eller serverkode i en klientkomponent). Sensor kjører fra ren maskin, og en PR kan være grønn selv om appen ikke bygger.
- **Rettelse:** Legg til `tsc --noEmit` og `next build` i GitHub Actions, med `.env.example` kopiert til `.env`. Skriv at CI ikke bruker hemmeligheter (det følger av AD-11, men bør stå i AD-13).

### F-14 — `create-admin` kan bli stoppet av at registrering er slått av
- **Alvor:** middels
- **Sted:** AD-9
- **Problem:** Med `emailAndPassword.disableSignUp: true` kan også et kall til `auth.api.signUpEmail` fra skriptet bli avvist, fordi sjekken ligger i selve endepunktet. Da virker ikke `npm run create-admin`. Dette er ikke kontrollert i noen kilde.
- **Rettelse:** Kontroller det første byggedag. Skriv i AD-9 hvordan admin opprettes: enten med Better Auths interne funksjoner for å opprette bruker og konto (`auth.$context` med passordhashing), med `createUser` fra admin-pluginen, eller med en egen auth-instans i skriptet der registrering er på. Skriptet skal ikke kunne kjøres to ganger med samme e-post uten tydelig melding.

### F-15 — E-post i terminalen strider mot regelen om personopplysninger i loggen
- **Alvor:** lav
- **Sted:** AD-5, Consistency Conventions (Feil og logging)
- **Problem:** AD-5 sier at testmodus skriver e-posten til terminalen. E-posten inneholder navn, adresse, e-post og telefon. Konvensjonen sier at personopplysninger ikke logges.
- **Rettelse:** Terminalen viser bare at en e-post ble skrevet, type og filnavn, for eksempel `EMAIL_WRITTEN booking-to-owner mail-out/...`. Hele innholdet står bare i fila.

### F-16 — Node-versjonen er oppgitt ulikt
- **Alvor:** lav
- **Sted:** AD-11, Stack
- **Problem:** AD-11 sier «Node 24», mens Stack sier «krav ≥ 20.9.0». Sensor vet ikke hvilken som gjelder.
- **Rettelse:** Velg ett krav (for eksempel Node 24 LTS), sett `"engines": { "node": ">=24" }` i `package.json`, legg til `.nvmrc`, og skriv det samme i README og AD-11.

### F-17 — Better Auth-tabellene og `casing` er ikke beskrevet nøyaktig
- **Alvor:** lav
- **Sted:** AD-3, AD-9, Structural Seed (ER-diagram), konvensjonen Navn
- **Problem:** Better Auth trenger også tabellen `verification`, som mangler i diagrammet. Spinen sier ikke at Better Auth-skjemaet lages med Better Auths CLI som Drizzle-skjema og deretter migreres med `drizzle-kit`. Bruker noen Better Auths egen `migrate`, brytes AD-3. Drizzles `casing: 'snake_case'` må settes både i `drizzle()` i `client.ts` og i `drizzle.config.ts`, ellers blir kolonnenavnene ulike mellom migrasjon og spørring.
- **Rettelse:** Legg `VERIFICATION` inn i diagrammet. Skriv i AD-3: Better Auth-tabellene lages i `src/server/db/auth-schema.ts` med Better Auths CLI og migreres bare med `drizzle-kit`. Skriv i konvensjonen at `casing` settes begge steder.

### F-18 — `redirect()` inne i `try/catch` i Server Functions
- **Alvor:** lav
- **Sted:** AD-9, konvensjonen «Svar fra Server Functions»
- **Problem:** Konvensjonen sier at ingen unntak sendes til nettleseren, så det er naturlig å pakke alt i `try/catch`. Kaller `requireAdmin()` `redirect()`, fanges omdirigeringen av `catch`, og handlingen fortsetter eller returnerer feil svar.
- **Rettelse:** Skriv i AD-9 at `requireAdmin()` kalles før `try`, eller at den i Server Functions returnerer `{ ok: false, message }` i stedet for å omdirigere. På sider kan den omdirigere.

### F-19 — Ønsket dato har ingen type eller tidssone
- **Alvor:** lav
- **Sted:** Consistency Conventions (ID-er og tid), ER-diagram, FR-9
- **Problem:** Konvensjonen gjelder tidspunkter, men ønsket dato er en dato uten klokkeslett. FR-9 krever at den ikke ligger i fortiden. Uten regel kan én lagre den som `timestamptz` i UTC (og få feil dag rundt midnatt) og en annen som tekst.
- **Rettelse:** `desired_date` lagres som `date` (`YYYY-MM-DD`). Serveren sammenligner med dagens dato i Europe/Oslo. Legg feltet inn i diagrammet, sammen med de andre feltene fra FR-8 og FR-22, så stories ikke velger navn selv.

### F-20 — Drift ved lansering mangler i Deferred
- **Alvor:** lav
- **Sted:** Deferred
- **Problem:** Deferred dekker hosting, e-posttjeneste og Supabase-innstillinger, men ikke sikkerhetskopi, hvordan migrasjonene kjøres mot Supabase (og fra hvor), om data fra PGlite skal flyttes, eller varsling når e-post feiler i drift. Rubrikken krever at drift er avgjort, utsatt eller åpent spørsmål. Lokalt finnes heller ingen eksempeldata, så sensor ser en tom adminside hvis han ikke sender en bestilling først.
- **Rettelse:** Legg til i Deferred: «Sikkerhetskopi og gjenoppretting (Supabase), kjøring av migrasjoner ved lansering, ingen flytting av lokale testdata, varsling ved `emailStatus = 'failed'`: før lansering». Vurder `npm run seed` med to-tre testbestillinger, eller skriv i README at sensor først sender en bestilling.

### F-21 — Rollen til `proxy.ts` og plasseringen er uklar
- **Alvor:** lav
- **Sted:** AD-9, Structural Seed
- **Problem:** Plasseringen er riktig for Next.js 16 med `src/` (`src/proxy.ts`), men kommentaren står på linjen for `app/`, så det ser ut som fila ligger i `src/app`. Spinen sier heller ikke hva proxy skal sjekke. Slår proxy opp økten i databasen, åpner den PGlite på hver forespørsel til admin.
- **Rettelse:** Vis `proxy.ts` som egen linje under `src/`. Skriv at proxy bare sjekker om øktcookien finnes (Better Auths `getSessionCookie`) og har `matcher: ['/admin/:path*']`, mens den egentlige kontrollen er `requireAdmin()`.

### F-22 — Filer med `'use server'` gjør alle eksporter til offentlige endepunkter
- **Alvor:** lav
- **Sted:** AD-1, AD-8, Structural Seed (`actions/`)
- **Problem:** Hver eksportert funksjon i en fil med `'use server'` kan kalles fra nettleseren. `schemas.ts` ligger i samme mappe. Får den `'use server'`, feiler bygget (bare async-funksjoner kan eksporteres). Legges hjelpefunksjoner i en action-fil, blir de åpne endepunkter.
- **Rettelse:** Skriv i AD-1: bare filer som slutter på `-actions.ts` har `'use server'`, og de eksporterer bare handlinger som er ment å kalles fra et skjema. `schemas.ts` og hjelpefunksjoner har aldri `'use server'`.

### F-23 — Formatet på filene i `mail-out/` er ikke festet
- **Alvor:** lav
- **Sted:** AD-5, AD-12
- **Problem:** Playwright skal teste bestilling fra start til slutt, og FR-11 krever at e-posten har alle fem felt og tjenestenavnet. Uten fast filformat og filnavn vil E2E-testen og testmodusen utvikles hver for seg.
- **Rettelse:** Fest formatet i AD-5, for eksempel én JSON-fil per e-post: `mail-out/<ISO-tid>-<type>.json` med `to`, `subject`, `text`, `type` (`booking-owner`, `booking-customer`, `contact-owner`).

### F-24 — Hvem leser `CONTACT_*`, og hvordan kommer verdien til bunnseksjonen
- **Alvor:** lav
- **Sted:** AD-7, AD-2, diagrammet
- **Problem:** Telefonnummeret skal vises i bunnseksjonen på alle sider (FR-22) og på Kontakt (FR-21). Diagrammet viser ingen vei fra Visning til `config.ts`. Er bunnseksjonen en Client Component (for eksempel på grunn av skjemaet), kan den ikke lese `config.ts`, og noen vil da finne på `NEXT_PUBLIC_`-verdier.
- **Rettelse:** Skriv i AD-7 at en Server Component (for eksempel layouten) henter `getPublicContact()` fra `config.ts` og sender verdiene videre som props. `NEXT_PUBLIC_`-verdier brukes ikke.

### F-25 — Innloggingsmåten er ikke valgt
- **Alvor:** lav
- **Sted:** AD-9, AD-1
- **Problem:** Better Auth kan logge inn fra nettleseren med klientbiblioteket (`better-auth/react`) eller fra en Server Function med `auth.api.signInEmail` og `nextCookies()`. AD-1 sier at backend kjører som Server Functions, men gir unntak for Better Auth. To personer (eller to økter med Claude) kan velge ulikt.
- **Rettelse:** Velg én måte i AD-9. Enklest og i tråd med AD-1: innlogging og utlogging som Server Functions i `src/server/actions/auth-actions.ts` med `nextCookies()`-pluginen. Rutefila for Better Auth beholdes fordi biblioteket trenger den.

## Det som er bra

- Lagdelingen er enkel å forklare for sensor, og mappene samsvarer med arkitekturen (sensorveiledningen ser etter det).
- AD-4 (lagre, så sende, med `emailStatus`) og AD-5 (e-post bak ett grensesnitt) løser FR-10, FR-22 og FR-36 på én felles måte og gjør feil synlige.
- AD-11 tar sensors behov på alvor: ingen Docker, ingen kontoer, `.env.example`.
- Deferred er tydelig og knyttet til lansering, og ingen av de utsatte punktene kan i seg selv gi sprik mellom stories.
- Konvensjonene for beløp (hele kroner, prisen lagres i bestillingen) og felles svarform er riktige valg.
