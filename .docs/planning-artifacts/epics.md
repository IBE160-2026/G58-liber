---
stepsCompleted: ['step-01-validate-prerequisites']
inputDocuments:
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - .docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - .docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/ARCHITECTURE-SPINE.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/review-accessibility.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/review-rubric.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/review-prd.md
  - .docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/validation-report.md
  - .docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/reviews/review-reconcile.md
  - .docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/reviews/review-adversary.md
  - .docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/reviews/review-rubric.md
  - .docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/reviews/review-verification.md
---

# Dimmen Dronefoto – epics og stories

## Oversikt

Dokumentet deler kravene fra PRD-en, UX-spesifikasjonen (`DESIGN.md` og `EXPERIENCE.md`) og arkitekturen (`ARCHITECTURE-SPINE.md`) i epics og stories som kan bygges én om gangen. Hver story får ett GitHub-issue, én gren og én PR (AD-13). Middels og lave funn fra gjennomgangene av UX og arkitektur er tatt med som krav, merket med kilde, slik at de blir akseptansekriterier i storyene.

Rekkefølgen ved uenighet er den samme som i kildene: arkitekturen gjelder foran PRD-en i tekniske spørsmål, PRD-en gjelder foran UX, og `DESIGN.md` og `EXPERIENCE.md` gjelder foran skissene.

## Kravoversikt

### Funksjonelle krav

FR-19 og FR-26 er utgått i PRD-en og brukes ikke. Krav merket *(Should)* bygges hvis det er tid. Siden skal virke uten dem.

**Forside**

- FR-1: På en mobilskjerm på 390 × 844 px ser kunden firmanavn, en setning om hva Dimmen gjør («tar bildene med egen drone og sender dem») og bestillingsknappen uten å scrolle. Ingen tekst sier at Dimmen leverer droner.
- FR-2: Forsiden har en kort selskapsbeskrivelse og minst tre Galleri-bilder med tjenestenavn, og lenker til de fire tjenestesidene og Galleriet. Den viser ingen priser og ingen presentasjon av Andreas. Andreas godkjenner teksten før lansering.
- FR-3: Under hovedbildet står en tillitslinje med løfter Andreas kan holde (dekningsområde, svar innen 24 timer, leveringstid). Ingen Google-stjerner, ingen kundeomtaler, ikke «uforpliktende».

**Tjenester og pris**

- FR-4: Tjenester viser Boligfoto, Video, Tomt/næringsbygg og Annet dronefoto med navn, kort beskrivelse, pris per oppdrag og lenke til tjenestesiden, og et bilde der det finnes. Foto koster 2 000 kr og Video 3 000 kr, med teksten «Ingen mva. i tillegg» (ikke «inkl.» eller «eks. mva»). Prisene står bare i Innholdsfilen.
- FR-5: For hver tjeneste står hva som er inkludert («alt inkludert»; Boligfoto «Eks. 10–20 bilder»; Video «innholdet avtales på forhånd»; ingen antall for de to andre), leveringstid «1–3 dager etter at bildene er tatt», bruksretten «Du kan bruke bildene så lenge du vil, til det du ønsker.», dekningsområdet (Oslo, Asker, Drammen, Lillestrøm) og forbeholdet om luftrom nær flyplasser og restriksjonsområder. Siden nevner ikke reisetillegg, redigering, forsikring, tillatelser eller operatørregistrering.
- FR-6: Fra en tjenesteside åpner både bestillingslenken og bestillingsknappen bestillingsvisningen med den tjenesten valgt. Fra andre sider er Boligfoto valgt. Kunden kan bytte tjeneste i bestillingsvisningen.
- FR-7 *(Should)*: Tjenester og priser finnes som strukturert data som validerer uten feil. Ingen `LocalBusiness` eller adresse før foretak finnes.
- FR-31: Hver tjeneste har en egen side med samme oppbygning: navn, kort beskrivelse, pris, bilde der det finnes, opplysningene i FR-5, bestillingslenke, lenker til de tre andre tjenestene og en vei tilbake til Tjenester. Alt innhold kommer fra Innholdsfilen.

**Bestilling**

- FR-8: Bestillingsskjemaet har fem synlige felt (adresse, ønsket dato, navn, e-post, telefon), hvert med synlig etikett, og et valg mellom de fire tjenestene der det alltid er tydelig hvilken som er valgt. Ingen betaling, kalender eller fritekst.
- FR-9: Alle felt er påkrevd, e-post og telefon må ha gyldig format, og datoen kan ikke ligge i fortiden. Et ugyldig skjema sendes ikke og viser feilmelding ved feltet. Serveren kontrollerer de samme reglene, og en ugyldig bestilling blir verken lagret eller sendt.
- FR-10: Etter vellykket sending blir send-knappen til «Bestilling sendt kl. HH:MM» på samme sted, uten ny side. Bekreftelsen vises bare når bestillingen er lagret og e-posten til Andreas er sendt. Ellers vises en feilmelding med en annen kontaktvei, og innholdet beholdes. Svikter bare e-posten til kunden, vises bekreftelsen likevel. Teksten sier ikke at tidspunktet er avtalt eller at bildene er levert.
- FR-11: Hver bestilling sendes som e-post til Andreas med alle fem felt og tjenestenavnet. Lokalt kontrolleres e-posten i testmodus.
- FR-12: Kunden får en e-post som oppsummerer bestillingen og sier hva som skjer videre (Andreas bekrefter tidspunktet, bildene kommer som lenke på e-post). Den kan si at Andreas svarer innen 24 timer, og lover ikke mer.
- FR-13: Bestillingsknappen er synlig på alle sider unntatt bestillingsvisningen og følger med ved scrolling. Det er aldri mer enn én fylt hovedknapp synlig om gangen. Knappen dekker ikke tekst eller skjemafelt, heller ikke nederst på siden eller ved 360 px bredde, og kan nås med tastatur.
- FR-14: Bestillingsskjemaet og kontaktskjemaet har vern mot søppelpost uten cookies og uten tredjepartstjeneste: et skjult honeypot-felt og en minstetid kontrollert på serveren. En vanlig innsending går gjennom, og en innsending med utfylt honeypot avvises.
- FR-36: Hver gyldige bestilling og melding lagres før e-postene sendes, med alle felt, tidspunktet den ble mottatt og om e-posten til Andreas er sendt. Avviste innsendinger lagres ikke. Feiler e-posten, står raden lagret og merket som ikke sendt. Bare innlogget admin kan hente ut opplysningene.
- FR-38: Andreas logger inn med e-post og passord på adminsiden og ser bestillinger og meldinger, nyeste først, med e-poststatus (venter, sendes, sendt, feilet). Han kan åpne hver av dem og sende e-posten på nytt når den har feilet. «Send e-post på nytt» sender én e-post også ved dobbeltrykk, og kunden får ingen ny bekreftelse. Uten innlogging gir verken sidene eller handlingene tilgang, heller ikke ved direkte kall. Det finnes én adminrolle og ingen åpen registrering. Admin opprettes med en kommando.

**Galleri**

- FR-15: Galleriet viser bildene i rutenett, og et trykk forstørrer bildet. Det forstørrede bildet lukkes med Esc og med en synlig knapp. Alle bildene er tatt av Andreas.
- FR-16: Under hvert bilde står en kort beskrivelse og tjenestenavnet, som lenker til tjenestesiden. Ingen pris. Beskrivelsene nevner ikke adresse, personer eller bilskilt.
- FR-17: Galleriet viser bestillingsknappen. Et trykk på et bilde åpner forstørrelsen, ikke bestillingen.
- FR-18: Alle publiserte bilder er skalert for nett, har alternativ tekst og mangler GPS-data. Før lansering finnes samtykke fra eieren eller en begrunnelse for anonymitet for hvert Galleri-bilde (Q-4).

**Om oss, Kontakt og bunnseksjon**

- FR-20: Om oss viser profilbilde, navn, kort presentasjon, sertifikater og erfaring, bygget på Andreas' egen tekst (over fire år som droneoperatør, A1/A3, DJI Mini 4 Pro, tekniske tall bare her og på Video). Andreas presenteres ikke på forsiden. Ingen omtale av forsikring, og sertifikatnummer, personopplysninger og QR-kode publiseres aldri.
- FR-21: Kontakt viser Andreas' e-post og telefon som lenker, hentet fra miljøverdier, sier hvilke områder som dekkes og at Andreas svarer innen 24 timer, og har en lenke til bestillingsvisningen.
- FR-22: Alle sider har en bunnseksjon med kontaktskjema (navn, e-post, melding) og telefonnummeret som lenke. Meldingen lagres og sendes til Andreas. Kunden får vite at den er sendt bare når begge deler har lyktes. Ellers beholdes teksten, og en feilmelding gir en annen kontaktvei. Teksten i bunnseksjonen oppfyller kontrastkravet.
- FR-23: Bunnseksjonen har en FAQ med minst fire spørsmål: bildelevering, pris, dårlig vær (flyttes til første egnede dag) og leveringstid, pluss at kunden kan avbestille eller flytte datoen uten frist. Betalingsmåten omtales ikke. Andreas godkjenner svarene.
- FR-24: En kort personvernerklæring, lenket fra bunnseksjonen og fra begge skjemaene, sier hvilke opplysninger som samles inn, hvorfor, hvem som mottar dem, hvor lenge de lagres, at innlogget admin kan se dem, og at adminsiden bruker en nødvendig innloggingscookie.

**Utseende og bevegelse**

- FR-25: Siden har mørke flater (grafitt), lys tekst og én aksentfarge, som fyller bestillingsknappen og send-knappen og ellers brukes sparsomt. Alle tekstpar oppfyller kontrastkravet, og kantene på skjemafelt har minst 3:1. Ett fargetema og ingen fargevelger.
- FR-27: Logoen (ordmerke og dronesymbol) finnes i fire SVG-utgaver: farge på lys bakgrunn, farge på mørk bakgrunn, svart på hvit og hvit på svart. Den er lesbar ned til 150 px bredde.
- FR-28: Firmanavnet står som «Dimmen Dronefoto» i logo, sidetittel og på forsiden, og «Dimmen» etterpå. Bilder krediteres «Foto: Dimmen Dronefoto» som ren tekst i grått.
- FR-32 *(Should)*: Øverst på forsiden vises rolige kamerabevegelser og overtoninger i stillbilder av én bolig (husfilm). Den har en synlig pauseknapp som virker med tastatur, viser et stillbilde med `prefers-reduced-motion`, holder kontrastkravet gjennom hele forløpet og omtales ikke som video.
- FR-33 *(Should)*: Ved sidebytte inne på nettstedet toner skjermen over, og en drone «flyr» kunden dit. Byttet starter ca. 0,4 s etter trykket. Den nye siden vises ikke i et glimt, og overgangen forsvinner av seg selv også ved treg lasting. Med `prefers-reduced-motion` byttes siden uten animasjon. Lenker i ny fane og ut av nettstedet virker som vanlig.
- FR-34 *(Should)*: Propellene i logoen snurrer mens kunden holder musen eller fingeren på den. Et kort trykk går til forsiden, et langt trykk bare snurrer. En liten drone markerer gjeldende menyside, som også er markert uten drone og bevegelse og leses opp av skjermlesere.
- FR-35 *(Should)*: Toppbildet på forsiden beveger seg litt saktere enn siden ved scrolling, og innholdet lenger ned toner rolig inn. Alt innhold er synlig uten effektene og med `prefers-reduced-motion`. Bevegelsene forverrer ikke ytelsesmålene.
- FR-37 *(Should)*: Når kunden trykker på bestillingsknappen, tennes små, diskrete lys rundt den. De blinker ikke, er tent før siden byttes, forlenger ikke ventetiden, dekker ikke tekst, leses ikke opp, har ingen animasjon med `prefers-reduced-motion` og er slukket når kunden går tilbake.

**Innhold og drift**

- FR-29: Tekst, priser og bildelister ligger i én Innholdsfil. En endret pris der oppdaterer prisen overalt.
- FR-30 *(Should)*: Bunnseksjonen eller Om oss har plass til lenker til Instagram, Facebook og YouTube som slås på ved å legge dem i Innholdsfilen, uten kodeendring.

### Ikke-funksjonelle krav

- NFR-1 Ytelse: På mobil er LCP ≤ 2,5 s og CLS ≤ 0,1 på Forside og Galleri. Bildene er skalert for nett, og hovedbildet lastes først.
- NFR-2 Mobil og nettlesere: Alle sider virker fra 360 px bredde og i gjeldende Chrome, Safari, Firefox, Edge og Opera. Mobil er primær.
- NFR-3 Tilgjengelighet: WCAG 2.1 AA: kontrast for all tekst, synlig fokusmarkering, tastaturbruk i hele bestillingsløpet og galleriet, etiketter på alle felt, alternativ tekst, respekt for `prefers-reduced-motion`, og pause for bevegelse som varer over 5 s.
- NFR-4 Personvern: De offentlige sidene setter ingen cookies og bruker ingen lagring i nettleseren. Ingen analyse, sporing eller innebygde kart og videoer. Eneste unntak er øktcookien for innlogget admin. Skjemadata brukes bare til å behandle henvendelsen.
- NFR-5 Hosting og drift: Siden har en serverdel og er ikke en ren statisk side. Den knyttes ikke unødig til én vert, publiseres ikke hos en vert som forbyr kommersiell bruk, og bruker HTTPS når den publiseres. Leveransen i IBE160 kjører lokalt.
- NFR-6 Språk: Norsk bokmål.
- NFR-7 Søkbarhet: Unike sidetitler og søkebeskrivelser, alternativ tekst og strukturert data (FR-7).
- NFR-8 Tone og tekstmengde: Korte, rolige og ærlige tekster, uten overdrevet salgsspråk, uten effektstatistikk og uten å late som firmaet er større enn det er. Få knapper og lite tekst.
- NFR-9 Kjørbar og testbar lokalt: Sensor kan starte appen på en ren maskin ved å følge README, uten våre kontoer eller hemmeligheter. Validering, spamvern, lagring og sending har automatiske tester. Ingen hemmeligheter i repoet eller historikken. E-post kan kjøres i testmodus.

### Tilleggskrav fra arkitekturen

> **Startmal (gjelder Epic 1, Story 1, fundament-storyen i AD-17):** prosjektet opprettes med
> `npx create-next-app@16.5.0 . --ts --eslint --app --src-dir --no-tailwind --no-cache-components --import-alias "@/*" --use-npm --no-agent-feedback`.
> Versjonene i Stack-tabellen i spinen gjelder (blant annet Next.js 16.5.0, React 19.3.1, TypeScript 5.9.3, Zod 4.6.7, Drizzle 0.45.4 og drizzle-kit 0.31.11 låst eksakt, PGlite 0.6.1, Better Auth 1.7.29, Vitest 5.1.2, Playwright 1.65.2, ESLint 10.16.0, Prettier 3.10.2).

**Fundament og arbeidsmåte**

- AR-1 (AD-17): Den første storyen setter opp prosjektet og prøver at PGlite virker i `next dev` og `next build` (`serverExternalPackages`), og at Better Auth kan logge inn mot PGlite. Utfallet føres i memloggen. Virker ikke Better Auth, brukes `iron-session`, og `requireAdmin()` beholder navn og oppførsel (AD-9). Den samme storyen lager alle delte filer: `db/schema.ts` med alle tabellene og første migrasjon, `config.ts`, `result.ts`, `schemas.ts`, `spam.ts` med `<SpamFields />`, `notify.ts`, `EmailSender`, `requireAdmin`, `content/schema.ts` og CI. Ingen andre stories starter før den er flettet.
- AR-2 (AD-17): En PR har høyst én ny migrasjon. Har `main` fått en ny migrasjon i mellomtiden, slettes grenens migrasjon og lages på nytt etter rebase.
- AR-3 (AD-13): Hver story har et GitHub-issue, en gren `story/<nr>-<kort-navn>` og en PR som viser til issuet. GitHub Actions kjører ESLint, Prettier-sjekk, `tsc --noEmit`, Vitest og `next build` på hver PR, og Playwright når det er satt opp. ML fletter når kontrollen er grønn. Ingen commits går rett i `main`. `design/forslag-b` flettes inn i `main` før byggingen starter (review-reconcile R-25).

**Lag og kodestruktur**

- AR-4 (AD-1, AD-2): Ett Next.js-prosjekt med lagene `src/app` og `src/components` (visning), `src/content`, `src/server/actions`, `src/server/services` og `src/server/db`, `email`, `auth` og `config.ts`. Importer går bare nedover. Client Components importerer fra `src/server` bare Server Functions. Server Components kan i tillegg importere `requireAdmin` og `auth`, `getPublicContact` og lesefunksjonene i `services/admin.ts`. ESLint (`no-restricted-imports`) håndhever grensene. `services` bruker ikke Next.js-funksjoner.
- AR-5 (AD-2): Alle filer i `src/server` har `import 'server-only'`, unntatt `db/schema.ts`, `auth/config.ts` og `actions`-filene. Vitest peker `server-only` til en tom modul, og skript kjøres med `tsx --conditions=react-server`.
- AR-6 (review-rubric F-22): Bare filer som ender på `-actions.ts`, har `'use server'`, og de eksporterer bare handlinger som er ment å kalles fra et skjema eller adminsiden. `schemas.ts`, `result.ts`, `spam.ts` og hjelpefunksjoner har aldri `'use server'`.

**Data og e-post**

- AR-7 (AD-3): All lagring går gjennom Drizzle med PostgreSQL-dialekt og `casing: 'snake_case'` i klienten og i `drizzle.config.ts`. Lokalt brukes PGlite i `DATA_DIR` (standard `data/pglite`) med én instans per prosess på `globalThis`. Vitest bruker PGlite i minnet med de samme migrasjonene, og Playwright har en egen datamappe. Skript som bruker databasen, kjøres bare når dev-serveren er stoppet. Tabeller endres bare med migrasjoner fra `drizzle-kit`.
- AR-8 (spinens ERD og konvensjoner): Tabellene `booking` (`id`, `submission_id`, `service_slug`, `price_nok`, `address`, `desired_date`, `name`, `email`, `phone`, `email_status`, `created_at`) og `contact_message` (`id`, `submission_id`, `name`, `email`, `message`, `email_status`, `created_at`), og Better Auths `user`, `session` og `account`, med `role` fra admin-pluginen. Primærnøkler er UUID, `submission_id` har unik indeks, tidspunkter er `timestamptz` i UTC og vises i Europe/Oslo, ønsket dato er `date`, og «i dag» regnes i Europe/Oslo. Prisen lagres i hele kroner slik den var.
- AR-9 (AD-4): Bestillinger og meldinger følger samme løp: lagre med `emailStatus = 'pending'`, send til Andreas, sett `sent` eller `failed`, og send bekreftelsen til kunden bare ved første vellykkede sending. `notifyOwner(kind, id)` i `services/notify.ts` er den eneste som endrer `emailStatus`, og den tar raden med en betinget oppdatering (`pending` eller `failed` → `sending`) før den sender. Statusene er `pending`, `sending`, `sent` og `failed` (`pgEnum`). `npm run unsent` og adminsiden viser `pending`, `failed` og `sending` som er eldre enn 10 minutter.
- AR-10 (AD-5): `src/server/email` har grensesnittet `EmailSender` og en testmodus som skriver hver e-post som en `.eml`-fil i `mail-out/` og en kort linje uten personopplysninger i terminalen. `EMAIL_MODE` velger utgave, og standard er `file`. E-posttekstene står i `src/server/messages.ts`. Testene bruker en falsk utgave som kan få beskjed om å feile.

**Innhold og konfigurasjon**

- AR-11 (AD-6): Tekst, priser, tjenester, FAQ, bildelister med alternativ tekst, personvernerklæringen (med et felt for lagringstid) og sosiale lenker står i `src/content/content.json` og leses bare gjennom `src/content/index.ts`. Den kontrollerer fila mot Zod-skjemaet og stopper med en tydelig feilmelding hvis fila er ugyldig. Systemtekster (feilmeldinger, e-postmaler og adminsiden) står i `src/server/messages.ts`. Slugene er `boligfoto`, `video`, `tomt-naeringsbygg` og `annet-dronefoto`.
- AR-12 (review-reconcile R-21): Zod-skjemaet for innholdet krever alternativ tekst på alle bilder, beskrivelse og gyldig slug på hvert Galleri-bilde, minst tre bilder til forsiden, nøyaktig fire tjenester med pris som heltall, og valgfrie sosiale lenker.
- AR-13 (AD-7, AD-11): Alle miljøverdier leses og kontrolleres med Zod i `src/server/config.ts`, unntatt `BETTER_AUTH_SECRET` og `BETTER_AUTH_URL`, som Better Auth leser selv. `CONTACT_EMAIL` og `CONTACT_PHONE` når sidene bare gjennom `getPublicContact()`, og den samme e-posten er mottaker for bestillinger og meldinger. `.env.example` har bare testverdier.

**Skjemaer, spamvern og innlogging**

- AR-14 (AD-8, konvensjonene): Hvert skjema sendes til en Server Function som kontrollerer alle felt med Zod-skjemaene i `actions/schemas.ts` og svarer med `ActionResult`: `{ ok: true, sentAt }` eller `{ ok: false, error, fieldErrors?, values? }`, der `error` er `VALIDATION`, `SPAM`, `SEND_FAILED` eller `UNAUTHORIZED`. Feltnavnene er faste: `service`, `address`, `desiredDate`, `name`, `email`, `phone`, `message`, `website`, `startedAt` og `submissionId`. Nettleseren kontrollerer bare med HTML-attributter. Unntak sendes aldri til nettleseren.
- AR-15 (AD-8): `<SpamFields />` og `actions/spam.ts` brukes av begge skjemaene. En innsending raskere enn `SPAM_MIN_MS` (standard 3000, 0 i Playwright) eller med utfylt `website` lagres ikke og gir `SPAM`, som vises som en vanlig feil. En ny innsending med samme `submissionId` lagres ikke på nytt, men kaller `notifyOwner` igjen. Prisen slås opp på serveren fra `slug`.
- AR-16 (AD-9): Better Auth med e-post og passord, admin-pluginen og Drizzle-adapteren, satt opp i `src/server/auth/config.ts` med `disableSignUp: true` og `nextCookies()` sist. Rutefila er `src/app/api/auth/[...all]/route.ts`. `npm run create-admin` lager admin med `auth.api.createUser` og `role: 'admin'` fra miljøverdier. `requireAdmin()` kalles først i hver adminside, adminhandling og lesefunksjon i `services/admin.ts`. `src/proxy.ts` kan sende ikke-innloggede til `/admin/logg-inn`, men er aldri den eneste kontrollen.
- AR-17 (review-rubric F-18, F-21): I Server Functions kalles `requireAdmin()` før en eventuell `try`, slik at en omdirigering ikke fanges av `catch`. `proxy.ts` sjekker bare om øktcookien finnes, med `matcher: ['/admin/:path*']`.

**Personvern, sider og bilder**

- AR-18 (AD-10): De offentlige sidene setter ingen cookies og bruker verken `localStorage` eller `sessionStorage`. Ingen analyse eller skript fra tredjeparter. Personopplysninger skrives ikke til loggen. Serverfeil logges med `console.error`, en kort kode og en id.
- AR-19 (AD-14, review-reconcile R-15): De offentlige sidene er Server Components som forhåndsgjengis fra `content.json`. `'use client'` brukes bare til meny, lysboks, galleri-filter, skjemaenes tilstand og bevegelse. Skjemaene bruker `<form action>` og kan sendes uten JavaScript. Ingen nettfonter. Hovedbildet lastes med prioritet. Hver side har egen tittel og beskrivelse (`generateMetadata`). `/bestill` er den eneste offentlige siden som gjengis per forespørsel. Adminsidene gjengis per forespørsel og har `noindex`.
- AR-20 (AD-15): Adressene er `/`, `/tjenester`, `/tjenester/[slug]`, `/galleri`, `/om-oss`, `/kontakt`, `/bestill`, `/personvern`, `/admin` og `/admin/logg-inn`, pluss en 404-side. `/bestill?service=<slug>` forhåndsvelger tjenesten, og mangler verdien eller er den ukjent, er `boligfoto` valgt. `/galleri?kategori=<slug>` filtrerer. Bestillingsknappen vises ikke på `/bestill` eller under `/admin`.
- AR-21 (konvensjonen «Sideramme»): De offentlige sidene deler én layout (meny, bunnseksjon med kontaktskjema, `lang="nb"`, hopp-lenker). `/admin` har en egen enkel layout uten bunnseksjon, bestillingsknapp eller overgang.
- AR-22 (AD-16): Én komponent i rot-layouten fanger klikk på interne lenker, viser overgangen og bytter side etter 400 ms. Overgangen er alltid borte senest 4 s etter klikket. Den vises aldri ved første innlasting, ikke ved Ctrl-, Cmd-, Shift- eller midtklikk, `target="_blank"`, nedlasting, anker eller eksterne lenker, og ikke under `/admin`. Ved tilbake og frem vises bare slutten av animasjonen. Med `prefers-reduced-motion` byttes siden med en gang. Overgangen har `aria-hidden`.
- AR-23 (AD-18): Originalbilder legges aldri i repoet. `npm run images` skalerer bildene, fjerner metadata med `sharp` og legger dem i `public/bilder/`. En Vitest-test kontrollerer at ingen fil der har GPS-data. Bildene vises med `next/image`, med faste mål og alternativ tekst fra `content.json`.
- AR-24 (konvensjonene): Kode, filnavn og tabeller er på engelsk, og alt brukeren ser, er på norsk. Komponenter skrives i `PascalCase`, filer i `kebab-case`, og kolonner i `snake_case` i databasen og `camelCase` i TypeScript. Farger og mål brukes bare som CSS-variabler fra `DESIGN.md`, i vanlig CSS eller CSS Modules.

**Kjøring og testing**

- AR-25 (AD-11, review-verification F-10 og F-12, review-rubric F-20): Med Node 24.15 eller nyere er `npm install`, `cp .env.example .env`, `npm run setup` (migrasjoner, admin og Playwright-nettlesere) og `npm run dev` nok, uten Docker og uten eksterne kontoer. `package.json` har `engines.node >= 24.15`, og repoet har `.nvmrc`. Oppsettet lager en tilfeldig `BETTER_AUTH_SECRET` på minst 32 tegn hvis den mangler. `.env`, `data/`, `mail-out/` og originalbilder står i `.gitignore`. README forteller at advarslene om peer-avhengigheter fra ESLint er ventet, og at sensor sender en bestilling før adminsiden viser noe.
- AR-26 (AD-12): Vitest tester reglene i AD-4 (også e-postfeil og samtidig «send på nytt»), Zod-skjemaene, spamsjekken, dobbel innsending, innholdsfila, GPS-sjekken og at `requireAdmin` avviser. `services` får database og e-post som parameter (`deps`), laget med `createTestDeps()`. Playwright kjører mot `next build` og `next start` og tester minst bestilling fra start til slutt, kontaktskjemaet, at adminsiden avviser den som ikke er innlogget, og at skjemaene kan brukes med tastatur. Ingen test bruker nettverk. Testene ligger ved koden (`*.test.ts`), og Playwright-testene i `e2e/`.
- AR-27 (review-reconcile R-17): Playwright sjekker i tillegg hver offentlig side med axe, `?service=`, at FR-1 holder på 390 × 844, og at bare én fylt hovedknapp er synlig og ingen på `/bestill`. Lighthouse (mobil) kjøres for hånd mot `next build` og `next start` før innlevering, og resultatet for Forside og Galleri føres i README eller loggen (SM-4).

**Utsatt til lansering (ingen stories i versjon 1)**

Spinen utsetter disse: hosting og domene (Q-7), ekte e-posttjeneste (Q-10), oppsett av Supabase, endelig lagringstid, innsyn og sletting, lagret status for kundens bekreftelses-e-post, samtykke for boligbildene (Q-4), at Andreas redigerer innholdet selv (Q-9), begrensning av innloggingsforsøk ut over Better Auths standard, og ekte video.

### UX-designkrav

Kilden står i parentes. «A11y» er `review-accessibility.md`, «UX-rubrikk» er `review-rubric.md` og «UX-PRD» er `review-prd.md`.

**Grunnlag og tokens**

- UX-DR1: Alle tokens i frontmatteren til `DESIGN.md` (16 farger, typografirollene, `rounded`, `spacing`) finnes som CSS-variabler i én fil. Ingen fargeverdier står direkte i komponentene. Skrifttypene er systemfonter: sans-serif til alt, og systemets serif i kursiv bare som aksent (DESIGN Colors og Typography).
- UX-DR2: Grunnoppsett på alle sider: `lang="nb"`, landemerkene header, nav, main og footer, én `h1` per side, overskrifter i rekkefølge og med `text-wrap: balance`. Ingen tekst er under 12 px, og felttekst er minst 16 px. Innholdet ligger i en beholder på høyst 1180 px med 20 px marg. Seksjonene har 72 px luft på mobil og 112 px fra 900 px, og bakgrunnen veksler mellom `background` og `alt` (DESIGN Layout & Spacing).
- UX-DR3: Fokusringen er totonet på alt som kan få fokus: 3 px `outline` i `accent` med 2 px avstand og en mørk ring på 6 px (`#141517`). Den synes på mørke flater, på den lyse knappen og over lyse bilder. Tjenestekortene har en reserve som virker uten `:has()` (DESIGN Fokusmarkering; A11y høy, lav).
- UX-DR4: Brytepunktene er 600, 900 og 1000 px. Siden kan forstørres til 200 % og brytes om ved 320 px uten vannrett scroll, også i tjenesteradene på forsiden (`minmax(0, 1fr)` og orddeling) (EXPERIENCE Responsive; A11y middels).
- UX-DR5: Alt som kan trykkes, er minst 48 × 48 px: filterknapper, hurtiglenker, lenkene i bunnseksjonen, knappen i toppfeltet og knappene i lysboksen. Lukk-knappen i lysboksen er minst 44 px (EXPERIENCE Accessibility Floor; A11y middels og lav; UX-rubrikk middels).
- UX-DR6: `scroll-padding-top` er minst høyden på toppfeltet, og under 900 px er `scroll-padding-bottom` minst høyden på den faste bestillingsknappen. Siden har 76 px luft nederst (`dock-clearance`), så elementet med fokus aldri skjules (A11y middels).

**Sideramme**

- UX-DR7: Toppfeltet ligger fast, er halvgjennomsiktig med uskarp bakgrunn og er 68 px høyt. Det har logoen (dronesymbol på 34 px, DIMMEN over «Dronefoto» i små versaler på minst 12 px) og, fra 900 px, menyen med Forside, Tjenester, Galleri, Om oss og Kontakt og «Bestill tjeneste». Gjeldende side har `aria-current="page"` og en strek på 2 px i `accent` (DESIGN Toppfelt; A11y lav).
- UX-DR8: Under 900 px finnes en menyknapp på 48 × 48 px med etiketten «Meny» og `aria-expanded`. Den åpner et panel som skyver innholdet ned, med rader på 56 px og «Bestill tjeneste» i full bredde nederst. Esc eller nytt trykk lukker panelet og setter fokus tilbake på knappen. Uten JavaScript står panelet åpent, fordi det skjules med JavaScript og ikke med `hidden` i HTML-en (EXPERIENCE Navigasjon; A11y høy).
- UX-DR9: Bestillingsknappen er en lenke til `/bestill` med utseende som `button-primary` og etiketten «Bestill tjeneste». Fra 900 px står den i toppfeltet, og under 900 px står den fast nederst i full bredde (`order-dock`). Den står i DOM-en mellom `</main>` og `<footer>`. Den vises ikke på `/bestill` eller `/admin`. På forsiden skjules den faste knappen og knappen i toppfeltet så lenge knappen i hovedbildet er synlig, slik at bare én fylt hovedknapp synes (EXPERIENCE Bestillingsknapp; UX-PRD middels; A11y middels og lav).
- UX-DR10: Hopp-lenkene «Hopp til innhold» og «Hopp til bestilling» står først i tabulatorrekkefølgen. «Hopp til bestilling» utelates på `/bestill` (EXPERIENCE Tastatur; A11y lav).
- UX-DR11: Bunnseksjonen har `footer`-fargen og står i to kolonner fra 900 px: kontaktskjemaet med «Send melding» som strekknapp, og FAQ. Nederst står en lenkerad til alle sider, telefonnummeret som lenke, plass til sosiale lenker og © med lenke til personvernerklæringen. Ingen lenke er en plassholder (`href="#"` eller `tel:` uten nummer) (DESIGN Bunnseksjon; A11y lav).
- UX-DR12: Knappene er `button-primary` (52 px, pilleform, lys fyll) og `button-ghost` (gjennomsiktig med kant på 1,5 px og minst 3:1 kontrast). Det samme kantkravet gjelder menyknappen og knappene i lysboksen. Bestillingslenken i prisboksen og «Bestill <tjeneste>» på tjenestesidene har ikke fyll (DESIGN; A11y lav; UX-PRD lav).

**Skjemaer**

- UX-DR13: Én felles skjemakomponent brukes av begge skjemaene:
  - Hvert felt har en synlig etikett koblet med `for` og `id`.
  - Statusregionen (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) og feilregionen (`role="alert"`) finnes tomme fra sidelasting og skjules ikke med `display: none`.
  - `fieldErrors` gir `aria-invalid` og `aria-describedby`, fokus flyttes til første ugyldige felt, og en melding forsvinner når feltet blir gyldig.
  - Send-knappen er aktiv når skjemaet er tomt.
  - Under sending viser send-knappen «Sender …», har `aria-disabled="true"` og en synlig tilstand med et utregnet fargepar, og nye trykk og Enter ignoreres. Feltene er da `readonly`.
  - Ved feil beholdes innholdet.

  (Spinen, konvensjonen «Skjemaer og tilgjengelighet»; EXPERIENCE Statusmeldinger og State Patterns; A11y middels.)
- UX-DR14: Skjemafeltene er 52 px høye, har kant på 1,5 px i `field-border`, bakgrunn i `alt` og hjørner etter `rounded.sm`. Ved feil får feltet kant og tekst i `error` sammen med en tekstmelding. Plassholdertekst bruker `placeholder`-tokenet. Datovelgeren har `color-scheme: dark` og `min` = dagens dato i Europe/Oslo. Adressefeltet har `autocomplete="off"` og hjelpeteksten om dekningsområdet, mens navn, e-post og telefon har `autocomplete` (EXPERIENCE Skjemafelt; DESIGN Skjemafelt).
- UX-DR15: Feltfeil og feilmeldinger bruker eksempeltekstene i EXPERIENCE ordrett, for eksempel «Velg en dato fra i dag eller senere.». Feilmeldingen ved sending har lenker til telefon og e-post fra miljøverdiene. Klokkeslettet skrives HH:MM med kolon i Europe/Oslo og formateres for hånd, ikke med `toLocaleTimeString` (EXPERIENCE Eksempeltekster; A11y middels).
- UX-DR16: Tjenestevalget er fire native radioknapper som kort med navn og pris, i to kolonner fra 600 px. Piltastene bytter valg. Det valgte kortet har `surface`, dobbel kant i `accent` og en hake eller fylt sirkel, så valget ikke bare vises med farge. Valgt tjeneste leses opp i en polite-region (EXPERIENCE Tjenestevalg; DESIGN `choice-card`; A11y lav).
- UX-DR17: Oppsummeringen viser «Du bestiller <tjeneste> · <pris> kr per oppdrag» i samme format overalt og oppdateres straks når valget endres. På PC står den som et kort ved siden av skjemaet, med fire punkter med haker, og følger med ved scrolling. På mobil står den som en linje over send-knappen (DESIGN Oppsummering; UX-rubrikk middels).
- UX-DR18: Ved vellykket bestilling byttes send-knappen ut med en bekreftelse i samme pilleform: «Bestilling sendt kl. HH:MM» med hake og teksten «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.» under. Teksten skrives i statusregionen, og fokus flyttes til bekreftelsesboksen (`tabindex="-1"`, ikke `role="status"`). Feltene låses. Tekstlenken «Ny bestilling» låser opp og tømmer skjemaet [ASSUMPTION fra EXPERIENCE]. Bekreftelsen leses ikke opp to ganger (EXPERIENCE Bekreftelse og Statusmeldinger; A11y høy).
- UX-DR19: Kontaktskjemaet har navn, e-post og melding, men ingen valgknapper og intet adressefelt. Ved suksess står «Melding sendt kl. HH:MM» som tekst i statusregionen under knappen, og fokus flyttes ikke. Ved feil vises «Meldingen ble ikke sendt …». Lenken til personvernerklæringen står ved skjemaet (EXPERIENCE Kontaktskjema).
- UX-DR20: Uten JavaScript kan begge skjemaene sendes, og svaret vises etter at siden lastes på nytt. Da gjelder bare honeypot-feltet mot spam, ikke tidssjekken. Eksempelteksten «Bestilling krever JavaScript» i EXPERIENCE er dermed utgått (AD-14, AD-8; EXPERIENCE Manglende JavaScript).

**Innholdskomponenter og sider**

- UX-DR21: Hovedbildet på forsiden har eyebrow med nøytral tekst (for eksempel «Dronefoto av bolig, tomt og næringsbygg»), `h1` i to linjer (sans-serif og kursiv serif i `accent`), ingress, «Bestill tjeneste» og strekknappen «Se tjenestene», og tillitslinjen med punkter i `accent`. Det har tre toninger, og bak hele tekstblokken er den samlede toningen minst 0,75 på alle brytepunkter. Kontrasten for tekst, ingress og eyebrow er minst 4,5:1 målt mot det lyseste bildet i husfilmen. Bildet lastes med prioritet og er høyst 88 % av skjermhøyden (DESIGN Hovedbilde og Elevation; A11y høy).
- UX-DR22: Tjenesteradene på forsiden er hele lenker til tjenestesiden, med bilde, navn, kort beskrivelse og pil, men ingen pris. Bildene er 72 × 72 px, 56 × 56 px under 360 px og 112 × 84 px på PC. Ved hover får raden `surface-hover` og løftes 2 px, og fra 900 px står radene i to kolonner (DESIGN `service-row`; EXPERIENCE Tjenesterad).
- UX-DR23: Andre byggeklosser:
  - **Store tall** (`fact`): tre kolonner fra 700 px, kursiv serif. De viser ikke effektstatistikk eller pris (NFR-8).
  - **Mosaikk**: fire bilder.
  - **Steg** (`step-card`): tre kort med nummer, tittel og tekst.
  - **Avslutningsbånd**: midtstilt `h2`, én linje tekst og «Bestill tjeneste».
  - **Sidetopp på undersidene**: eyebrow, `h1` i to linjer, ingress og en skillelinje.

  (DESIGN Components; UX-PRD lav.)
- UX-DR24: Tjenesteseksjonen har bilde og tekst i to kolonner på PC, med bildet på annenhver side. Video bruker et stillbilde i versjon 1. Teksten har navn, ingress, en liste med haker og en prisboks med prisen, «per oppdrag. Ingen mva. i tillegg.» og «Bestill <tjeneste>» (uten fyll) til `/bestill?service=<slug>`. «Les mer» går til tjenestesiden (DESIGN Tjenesteseksjon; EXPERIENCE; review-reconcile R-24).
- UX-DR25: Hurtiglenkene på Tjenester er én pille per tjeneste med navn og pris i `accent`, som ankre til seksjonene. Raden kan skrolles sidelengs på mobil (DESIGN Hurtiglenker).
- UX-DR26: Faktalisten (`spec`) viser etikett og tekst med skillelinjer, i to kolonner fra 700 px. Innholdet hentes per tjeneste fra Innholdsfilen: inkludert, antall for Boligfoto, avtale for Video, leveringstid, bruksrett, dekningsområde og luftromsforbeholdet (EXPERIENCE Faktaliste; UX-PRD høy).
- UX-DR27: Tjenestesiden består av sidetoppen og tjenesteseksjonen, med flere bilder der de finnes, lenker til de tre andre tjenestene og en vei tilbake til Tjenester (EXPERIENCE åpent punkt 5; UX-PRD kritisk).
- UX-DR28: Galleriet:
  - Filterknappene er Alle, Boligfoto, Tomt og næringsbygg og Annet dronefoto, med `aria-pressed` i `role="group"`. Den valgte knappen er fylt med `text`.
  - `?kategori=` velger filter på forhånd, og antallet («Viser 5 bilder») skrives i en statusregion.
  - Rutenettet bruker `auto-fill`, med én kolonne under 600 px, to fra 600 px og tre fra 1000 px. Ett eller to bilder strekkes ikke.
  - Hvert bilde er en knapp i 4:3 med beskrivende `aria-label` og zoomes 4 % ved hover. Under bildet står beskrivelsen, tjenestenavnet som lenke til tjenestesiden og krediteringen.
  - Bildene lastes sent (`loading="lazy"`).
  - Uten JavaScript er bildene vanlige lenker til bildefilen.

  (EXPERIENCE Galleri; DESIGN; UX-PRD delvis FR-16.)
- UX-DR29: Lysboksen:
  - Den er en native `<dialog>` med `showModal()` og bakgrunn i `overlay`. Øverst står telleren («3 av 8») og «Lukk», og nederst står forrige, bildetekst og neste.
  - Den lukkes med Esc, med «Lukk» og med trykk på bakgrunnen. Fokus går til «Lukk» ved åpning og tilbake til bildet ved lukking.
  - Kunden blar med knappene, piltastene og sveip, men bare blant bildene i gjeldende filter.
  - `aria-labelledby` peker på bildeteksten, og én polite-region leser «3 av 8: <bildetekst>». Fokus blir stående på forrige eller neste ved blaing.

  (EXPERIENCE Lightbox; DESIGN Lysboks; A11y middels.)
- UX-DR30: Om oss har profilbilde i 4:5 og tekst i to kolonner fra 900 px. Mangler bildet, vises ingen plassholder. Under står tre store tall, en faktaliste om erfaring og utstyr, mosaikk og avslutningsbånd. Presentasjonen bruker førsteperson (DESIGN Om oss; EXPERIENCE Profilkort).
- UX-DR31: Kontakt, Personvern og 404 bruker samme sidetopp som de andre undersidene. Kontakt har e-post og telefon som lenker, dekningsområdet, «Svar innen 24 timer» og en lenke til `/bestill`. 404 har en kort melding og lenker til Forside og bestilling (EXPERIENCE IA og State Patterns; UX-PRD middels).
- UX-DR32: Hvert FAQ-element er et `<details>` på minst 60 px med skillelinje, der «+» roteres til «×». Flere kan stå åpne samtidig, og de virker uten JavaScript. Svarene bruker ikke «vi» (EXPERIENCE FAQ; DESIGN; UX-PRD middels).
- UX-DR33: Bildebeholderne har faste formater med `surface` som bakgrunn, slik at ingenting hopper mens bildene lastes. Et bilde som feiler, beholder flaten og den alternative teksten, uten ikon for ødelagt bilde. Krediteringen «Foto: Dimmen Dronefoto» står bare under Galleri-bildene og i lysboksen (EXPERIENCE State Patterns og Kreditering).
- UX-DR34: Adminsidene bruker de samme tokens i en enkel layout uten bunnseksjon, bestillingsknapp eller droneovergang. Listen viser bestillinger og meldinger med e-poststatus i tekst, ikke bare som farge. Innloggingssiden har et vanlig skjema med synlige etiketter (EXPERIENCE IA Admin; review-reconcile).

**Bevegelse (Should)**

- UX-DR35: Husfilmen viser fire stillbilder av samme bolig som tones over i hverandre hvert 6. sekund, med langsom zoom. Pauseknappen:
  - er rund, 48 px og står øverst til høyre, med mørk bakgrunn (minst 0,8) og en kant med minst 3:1 kontrast
  - står først i hovedbildet i DOM-en
  - har fast etikett «Pause bildeserien» og `aria-pressed` [forslag fra Claude, se avklaring 3]

  Filmen stopper når fanen ikke er synlig (`visibilitychange`) og når innstillingen for redusert bevegelse endres mens siden er åpen. Med `prefers-reduced-motion` vises bare det første bildet, uten pauseknapp (EXPERIENCE Husfilm; A11y middels og høy).
- UX-DR36: Droneovergangen dekker skjermen med `background` og en drone på 120 px med propeller som spinner. Mens sløret ligger, er `main` `inert`. Sløret fjernes straks ved første tastetrykk eller fokusflytting, og dronen flyr ut når bildene øverst er klare, senest etter 0,6 s (DESIGN `page-transition`; EXPERIENCE Droneovergang; A11y høy og middels).
- UX-DR37: Logoen og menyen har droner. Propellene i logoen snurrer ved hover og når kunden holder fingeren på logoen. Et kort trykk går til Forside, mens et trykk over ca. 0,5 s bare snurrer. En drone på 14 px står foran gjeldende menyside, i tillegg til streken og `aria-current` (EXPERIENCE; DESIGN).
- UX-DR38: Ved scrolling flytter toppbildet seg litt saktere enn siden, bare med `transform`. Seksjonene glir 18 px opp og tones inn første gang de synes, men bare når JavaScript kjører. `focusin` på en skjult seksjon viser den straks. Med `prefers-reduced-motion` er det ingen innglidning, ingen hover-løft og ingen myk scrolling. Eldre nettlesere får en reserve med `@supports` (EXPERIENCE Scroll og Innglidning; A11y middels).
- UX-DR39: Landingslysene er små lys i `accent` rundt «Bestill tjeneste» som tennes ved trykk, uten å blinke, og er tent før siden byttes. De har `aria-hidden` og dekker ikke tekst. De er slukket når kunden går tilbake, også fra nettleserens hurtigbuffer (`pageshow`). Med `prefers-reduced-motion` tennes de uten overgang (EXPERIENCE Landingslys; DESIGN `landing-lights`).
- UX-DR40: Siden har ikke karuseller, popup-vinduer, chat, cookie-banner, nedtellinger, presspråk, scroll-kapring, rulletekst, korn, automatisk avspilling eller lyd (EXPERIENCE «Forbudt»).

**Tekst og tone**

- UX-DR41: Mikrotekstene er på norsk bokmål i du-form, uten utropstegn og emojier. Forside, Tjenester og skjemaene bruker ikke «vi». Knappene heter «Bestill tjeneste», «Send bestilling», «Sender …» og «Send melding». Teksten i Don't-kolonnen i Voice and Tone i EXPERIENCE brukes aldri, for eksempel «BESTILL NÅ!», «Vi leverer droner», «Hele Østlandet» og tall uten kilde (EXPERIENCE Voice and Tone).

### Avklaringer jeg har gjort i kravlista

1. **Skjemaer uten JavaScript:** EXPERIENCE har eksempelteksten «Bestilling krever JavaScript», men arkitekturen (AD-14) sier at skjemaene virker uten. Arkitekturen gjelder, så teksten er tatt ut (UX-DR20).
2. **Tjenestenavnet under Galleri-bildene:** EXPERIENCE sier at det lenker til Tjenester, mens PRD FR-16 sier tjenestesiden. PRD-en gjelder (UX-DR28).
3. **Pauseknappen i husfilmen:** EXPERIENCE gir den både en etikett som bytter og `aria-pressed`, og skjermleseren sier da noe som motsier seg selv. Jeg har valgt fast etikett med `aria-pressed` (UX-DR35).
4. **Video på tjenestesiden:** versjon 1 bruker et stillbilde, siden PRD-en sier at det ikke er video i versjon 1 (UX-DR24).

### FR-dekning

| Krav | Epic | Hva |
|---|---|---|
| FR-1 | 1 og 6 | Epic 1 lager en enkel forside med navn, setning og bestillingsknapp, og Epic 6 gjør den ferdig |
| FR-2, FR-3 | 6 | Selskapsbeskrivelse, bildeeksempler og tillitslinje |
| FR-4, FR-5 | 3 | Tjenester med pris, inkludert, levering, bruksrett og dekning |
| FR-6 | 1 og 3 | Epic 1: `/bestill?service=` med forhåndsvalg og bytte. Epic 3: lenker fra tjenestesidene |
| FR-7 *(Should)* | 3 | Strukturert data, egen story sist i epicen |
| FR-8 til FR-14 | 1 | Bestillingsskjema, validering, bekreftelse, e-post, bestillingsknapp og spamvern |
| FR-15, FR-16, FR-17 | 4 | Galleri, lysboks og bestillingsknapp på Galleri |
| FR-18 | 3 og 4 | Epic 3: bildeskript og GPS-test. Epic 4: Galleri-bildene og liste over samtykke |
| FR-20 | 4 | Om oss |
| FR-21 til FR-24 | 2 | Kontakt, kontaktskjema, FAQ og personvern |
| FR-25, FR-27 | 1 | Palett, tokens og logo i sidens ramme |
| FR-28 | 4 og 6 | Epic 4: kreditering. Epic 6: navnebruk på forsiden og i sidetitlene |
| FR-29 | 3 | Innholdsfila med priser (skjemaet lages i fundament-storyen) |
| FR-30 *(Should)* | 2 | Sosiale lenker, egen story sist i epicen |
| FR-31 | 3 | De fire tjenestesidene |
| FR-32 til FR-35, FR-37 *(Should)* | 7 | Husfilm, droneovergang, drone i logo og meny, scrolleffekter og landingslys |
| FR-36 | 1 og 5 | Epic 1: lagring og e-poststatus. Epic 5: bare innlogget admin ser opplysningene |
| FR-38 | 5 | Adminside |

Alle 36 FR-er er dekket.

**NFR** blir akseptansekriterier i storyene der de gjelder:

| NFR | Epic |
|---|---|
| NFR-1 Ytelse | 3, 4 og 6. Bildene i Epic 3 og 4, hovedbildet i Epic 6, og Lighthouse-måling i Epic 6 |
| NFR-2 Mobil og nettlesere | Alle. Rammen fra 360 px lages i Epic 1 |
| NFR-3 Tilgjengelighet | Alle. Skjemaene i Epic 1 og 2, Galleriet i Epic 4, bevegelsen i Epic 7, og axe på alle sider i Epic 6 |
| NFR-4 Personvern | 1 (ingen cookies), 2 (personvernerklæringen) og 5 (adminens øktcookie) |
| NFR-5 Hosting og drift | 1 (vanlig Node-server, ingen binding til én vert) |
| NFR-6 Språk | Alle |
| NFR-7 Søkbarhet | Hver story som lager en side, får tittel og beskrivelse. Strukturert data i Epic 3 |
| NFR-8 Tone | 2, 3, 4 og 6 (tekstene) |
| NFR-9 Kjørbar og testbar | 1 (README, oppsett, testmodus, CI) og 6 (test på en ren maskin) |

**Tilleggskrav fra arkitekturen (AR):**

| AR | Epic |
|---|---|
| AR-1, AR-4 til AR-11, AR-13 til AR-15, AR-18 til AR-21, AR-24 til AR-26 | 1 (fundament-storyen og bestillingsløpet) |
| AR-2, AR-3 | Alle (én migrasjon per PR, issue, gren og PR) |
| AR-12 | 1 lager skjemaet, og Epic 2, 3, 4 og 6 utvider det for sin del |
| AR-16, AR-17 | 1 (testen av innloggingen og `requireAdmin`) og 5 (adminsiden) |
| AR-22 | 7 |
| AR-23 | 3 |
| AR-27 | 1 (Playwright settes opp) og 6 (axe, Lighthouse og hele sjekklisten) |

**UX-designkrav (UX-DR):**

| UX-DR | Epic |
|---|---|
| UX-DR1 til UX-DR10, UX-DR12 til UX-DR18, UX-DR20 | 1 |
| UX-DR11 | 1 (bunnseksjonens ramme) og 2 (kontaktskjema og FAQ) |
| UX-DR19, UX-DR32 | 2 |
| UX-DR31 | 1 (404) og 2 (Kontakt og Personvern) |
| UX-DR24, UX-DR26, UX-DR27, UX-DR33 | 3 |
| UX-DR25 *(UX-tillegg)* | 3, egen story som kan kuttes |
| UX-DR28, UX-DR29 | 4. Filterknappene og forrige, neste og sveip er egne stories som kan kuttes |
| UX-DR30 | 4 |
| UX-DR34 | 5 |
| UX-DR9 (én fylt knapp på forsiden), UX-DR21, UX-DR22 | 6 |
| UX-DR23 | 3 (sidetopp), 4 (store tall og mosaikk på Om oss) og 6 (store tall, mosaikk, steg og avslutningsbånd på forsiden, som egen story som kan kuttes) |
| UX-DR35 til UX-DR39 | 7 |
| UX-DR40, UX-DR41 | Alle |

## Epicliste

### Forutsetning før Epic 1 (ikke en story, fordi den ikke lager kode)

- Avgjør om `andreas-fpv.jpg` og skjermbildene av konkurrentene skal ligge i det offentlige repoet.
- Flett `design/forslag-b` inn i `main`, og push.
- Kontroller at GitHub Actions kan kjøre på repoet.

Ingen story kan starte før dette er gjort, fordi hver story trenger et issue og en PR (AD-13).

### Ferdig-definisjon (gjelder alle stories)

En story er ferdig når:

- alle akseptansekriteriene er oppfylt
- logikken har automatiske tester (Vitest, og Playwright der storyen har et brukerløp)
- CI er grønn (ESLint, Prettier, `tsc`, Vitest, `next build` og Playwright)
- tastatur og skjermleser er sjekket der storyen har noe å trykke på
- PR-en er flettet av ML, og issuet er lukket
- en eventuell ny migrasjon er den eneste i PR-en

### Epic 1: Kunden kan bestille, og Andreas får bestillingen

Kari åpner siden, trykker «Bestill tjeneste», fyller ut fem felt og ser «Bestilling sendt kl. 14:32». Bestillingen er lagret, Andreas får den på e-post (i `mail-out/`), og Kari får en bekreftelse. Feiler e-posten, går ingenting tapt, og `npm run unsent` viser bestillingen.

**FR-er:** FR-1 (grunnform), FR-6 (forhåndsvalg i `/bestill`), FR-8 til FR-14, FR-25, FR-27, FR-36 (lagring)

**Merknader:**

- Story 1.1 er fundament-storyen (AR-1). Den oppretter prosjektet med startmalen og prøver PGlite og Better Auth. Testen av Better Auth har en tidsgrense på en halv dag, og virker den ikke innen da, brukes `iron-session`. Virker ikke PGlite i Next.js, stopper vi og kjører `bmad-correct-course`, fordi spinen ikke har en reserve for PGlite.
- Deretter kommer sidens ramme: tokens, toppfelt, meny, bestillingsknapp, bunnseksjon, en enkel forside og 404. Så kommer bestillingsskjemaet, og til slutt lagring og e-post med `notifyOwner` og `npm run unsent`.
- Playwright og ende-til-ende-testen av bestillingen settes opp i denne epicen.

### Epic 2: Kunden kan stille spørsmål og finne Andreas

Ola sender et spørsmål fra bunnseksjonen på hvilken som helst side og får «Melding sendt kl. HH:MM». Han kan lese FAQ, finne telefon og e-post på Kontakt og lese personvernerklæringen.

**FR-er:** FR-21, FR-22, FR-23, FR-24, FR-30 *(Should, egen story sist)*

**Merknader:** Kontaktskjemaet gjenbruker skjemakomponenten, spamvernet og `notifyOwner` fra Epic 1. Personvernerklæringen har en standardtekst for lagringstiden, merket som utkast, som Andreas godkjenner før lansering.

### Epic 3: Kunden ser tjenestene og prisen

Ola ser de fire tjenestene med pris og hva som er inkludert, åpner tjenestesiden for den han vil ha, og går derfra rett til bestillingen med tjenesten valgt.

**FR-er:** FR-4, FR-5, FR-6 (lenker fra tjenestesidene), FR-7 *(Should, egen story sist)*, FR-18 (bildeskript og GPS-test), FR-29, FR-31

**Merknader:** Første story er `npm run images` med GPS-testen (AR-23), fordi Tjenester trenger bilder. Hurtiglenkene (UX-DR25) er en egen story som kan kuttes.

### Epic 4: Kunden ser at Dimmen er til å stole på

Kari ser Andreas' bilder i Galleriet, forstørrer dem, følger tjenestenavnet til tjenestesiden og leser om Andreas på Om oss.

**FR-er:** FR-15, FR-16, FR-17, FR-18 (Galleri-bildene og samtykkelisten), FR-20, FR-28 (kreditering)

**Merknader:** Galleriet bygges først med rutenett og en lysboks som åpnes og lukkes (FR-15). Filterknappene og forrige, neste og sveip i lysboksen er egne stories som kan kuttes.

### Epic 5: Andreas holder oversikt på adminsiden

Andreas logger inn, ser bestillinger og meldinger med nyeste først og e-poststatus, åpner hver av dem og sender e-posten på nytt når den har feilet.

**FR-er:** FR-36 (bare admin får tilgang), FR-38

**Merknader:** Bygger på `requireAdmin` og testen av innloggingen fra Epic 1. `npm run create-admin` hører til her, hvis den ikke allerede ble laget i fundament-storyen.

### Epic 6: Kunden forstår på noen sekunder hva Dimmen gjør, og prosjektet er klart til innlevering

Kari og Ola møter en ferdig forside med hovedbilde, tillitslinje, tjenesterader og bildeeksempler. Sensor kan starte og teste hele siden ved å følge README.

**FR-er:** FR-1 (ferdig), FR-2, FR-3, FR-28 (navnebruk)

**Merknader:**

- Forsiden kommer sent fordi den lenker til tjenestesidene (Epic 3) og viser Galleri-bilder (Epic 4).
- Store tall, mosaikk, tre steg og avslutningsbånd er en egen story som kan kuttes.
- Kravet om én fylt hovedknapp på forsiden (UX-DR9) hører hjemme her.
- Siste story er innleveringssjekken:
  - axe på alle offentlige sider
  - Lighthouse på Forside og Galleri
  - README testet på en ren maskin
  - en liste over det Andreas ennå ikke har godkjent: tekstene på Forside og Om oss, FAQ og samtykke til bildene

### Epic 7: Siden føles som å se boligen fra en drone *(Should)*

Kunden ser husfilmen på forsiden, flys mellom sidene av en drone, ser propellene snurre i logoen og landingslys ved bestillingsknappen. Alt slås av med «reduser bevegelse».

**FR-er:** FR-32, FR-33, FR-34, FR-35, FR-37

**Merknader:** Siden virker fullt ut uten denne epicen. Den bygges bare hvis Epic 1–6 er ferdige 11. desember om kvelden.

### Avhengigheter

Epic 1 kommer først. Epic 2, 3, 4 og 5 kan deretter bygges i hvilken som helst rekkefølge. Epic 6 bygger på 3 og 4, og Epic 7 på 1 og 6. Ingen epic trenger en senere epic for å virke.

### Kuttrekkefølge hvis tiden ikke strekker til

1. Epic 7
2. Galleri-tilleggene: filterknappene og forrige, neste og sveip i lysboksen
3. Forside- og tjeneste-tilleggene: store tall, mosaikk, steg, avslutningsbånd og hurtiglenker
4. FR-7, strukturert data
5. FR-30, sosiale lenker

### Milepæler

| Dato | Mål |
|---|---|
| 6. des. | Epics og stories ferdige |
| 7.–8. des. | Forutsetningen og Epic 1 |
| 9. des. | Epic 2 og 3 |
| 10. des. | Epic 4 og 5 |
| 11. des. | Epic 6. **Beslutningspunkt om kvelden:** er ikke Epic 1–6 ferdige, kuttes Epic 7. |
| 12.–13. des. | Epic 7, bare hvis vi er i rute |
| 14.–15. des. | Buffer, test av README på en ren maskin og levering |
