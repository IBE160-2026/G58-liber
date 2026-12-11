---
stepsCompleted: ['step-01-validate-prerequisites', 'step-02-design-epics', 'step-03-create-stories', 'step-04-final-validation']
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

Dokumentet deler kravene fra PRD-en, UX-spesifikasjonen (`DESIGN.md` og `EXPERIENCE.md`) og arkitekturen (`ARCHITECTURE-SPINE.md`) i epics og stories som kan bygges én om gangen. Hver epic får ett GitHub-issue, én gren og én PR, og hver story får egne commits (AD-13). Middels og lave funn fra gjennomgangene av UX og arkitektur er tatt med som krav, merket med kilde, slik at de blir akseptansekriterier i storyene.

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
- AR-3 (AD-13): Hver epic har et GitHub-issue, en gren `epic/<nr>-<kort-navn>` og en PR som viser til issuet. Hver story får minst én egen commit. GitHub Actions kjører ESLint, Prettier-sjekk, `tsc --noEmit`, Vitest og `next build` på hver PR, og Playwright når det er satt opp. ML fletter når kontrollen er grønn. Ingen commits går rett i `main`. `design/forslag-b` flettes inn i `main` før byggingen starter (review-reconcile R-25).

**Lag og kodestruktur**

- AR-4 (AD-1, AD-2): Ett Next.js-prosjekt med lagene `src/app` og `src/components` (visning), `src/content`, `src/server/actions`, `src/server/services` og `src/server/db`, `email`, `auth` og `config.ts`. Importer går bare nedover. Client Components importerer fra `src/server` bare Server Functions. Server Components kan i tillegg importere `requireAdmin` og `auth`, `getPublicContact`, lesefunksjonene i `services/admin.ts` og systemtekstene i `messages.ts`. ESLint (`no-restricted-imports`) håndhever grensene. `services` bruker ikke Next.js-funksjoner.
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
| UX-DR23 | 2 (sidetopp, først brukt på Personvern), 4 (store tall og mosaikk på Om oss) og 6 (store tall, mosaikk, steg og avslutningsbånd på forsiden, som egen story som kan kuttes) |
| UX-DR35 til UX-DR39 | 7 |
| UX-DR40, UX-DR41 | Alle |

## Epicliste

### Forutsetning før Epic 1 (ikke en story, fordi den ikke lager kode)

- Avgjør om `andreas-fpv.jpg` og skjermbildene av konkurrentene skal ligge i det offentlige repoet.
- Flett `design/forslag-b` inn i `main`, og push.
- Kontroller at GitHub Actions kan kjøre på repoet.

Ingen story kan starte før dette er gjort, fordi arbeidet trenger et issue og en PR (AD-13).

### Ferdig-definisjon (gjelder alle stories og epics)

En story er ferdig når:

- alle akseptansekriteriene er oppfylt
- logikken har automatiske tester (Vitest, og Playwright der storyen har et brukerløp)
- ESLint, Prettier, `tsc`, Vitest, `next build` og Playwright er grønne
- tastatur og skjermleser er sjekket der storyen har noe å trykke på
- storyen er committet på epicens gren

En epic er ferdig når:

- alle storyene i den er ferdige
- CI er grønn på PR-en
- PR-en er flettet av ML, og issuet er lukket
- PR-en har høyst én ny migrasjon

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

**Merknader:** Siden virker fullt ut uten denne epicen. Den bygges bare hvis Epic 1–6 er ferdige 11. desember om kvelden. *Kuttet 10. desember under sprint planning, se Milepæler.*

### Avhengigheter

Epic 1 kommer først, og Epic 2 rett etter, fordi Story 2.1 lager sidetoppen som Tjenester, tjenestesidene og Om oss bruker. Epic 4 bygger på Epic 3, fordi Galleriet bruker `npm run images` (Story 3.1) og lenker til tjenestesidene (Story 3.3). Epic 5 trenger bare Epic 1 og kan bygges når som helst etter den. Epic 6 bygger på 3 og 4, og innleveringssjekken (Story 6.4) også på 5. Epic 7 bygger på 1 og 6. Ingen epic trenger en senere epic for å virke.

Menyen og bunnseksjonen fra Story 1.2 lenker til sider som lages i senere epics. Fram til de finnes, viser lenkene 404-siden. Det er ikke en avhengighet, fordi ingen story trenger disse sidene for å virke.

**Bevisst avvik fra BMAD-malen:** Malen sier at tabeller skal lages først når en story trenger dem. Her lager Story 1.1 alle tabellene, fordi arkitekturen (AD-17) krever det: alle delte filer og den første migrasjonen skal finnes før andre stories starter, slik at grener som bygges parallelt, ikke lager hver sin migrasjon. Arkitekturen gjelder foran malen.

### Kuttrekkefølge hvis tiden ikke strekker til

1. Epic 7
2. Galleri-tilleggene: filterknappene og forrige, neste og sveip i lysboksen
3. Forside- og tjeneste-tilleggene: store tall, mosaikk, steg, avslutningsbånd og hurtiglenker
4. FR-7, strukturert data
5. FR-30, sosiale lenker

### Milepæler (ny plan 10. desember)

Den første planen hadde Epic 1–5 ferdige 10. desember. Byggingen var ikke startet da, så planen ble laget på nytt under sprint planning. Fristen er fortsatt 15. desember kl. 23:59 (SM-1), og vi jobber lange dager.

**Kuttet nå (nivå 1 i kuttrekkefølgen):** Epic 7 og alle stories merket *Should* eller *kan kuttes*: 2.5, 3.4, 3.5, 4.3, 4.4 og 6.3. Det er 11 stories, og de blir stående som `backlog` i `sprint-status.yaml`. Igjen er 21 stories, og alle er Must i PRD-en.

| Dato | Stories | Kontrollpunkt om kvelden |
|---|---|---|
| 10. des. (kveld) | Forutsetningen, når sammenligningen av forslag B er ferdig. Start på 1.1 | – |
| 11. des. | 1.1, 1.2, 1.3 | Virker PGlite og innloggingen? Hvis ikke: `bmad-correct-course` |
| 12. des. | 1.4, 1.5, 2.1, 2.2, 2.3 | Epic 1 ferdig |
| 13. des. | 2.4, 3.1, 3.2, 3.3, 5.1 | Epic 1–3 ferdige? Hvis ikke: ML velger kutt på nivå 2 |
| 14. des. | 4.1, 4.2, 4.5, 5.2, 5.3 | Alle sidene finnes |
| 15. des. | 6.1, 6.2, 6.4 og levering | – |

**Nivå 2 (forslag, ML avgjør 13. desember om kvelden):** forsiden fra Story 1.2 blir stående, og 6.1 og 6.2 slås sammen til én lettere story. Innleveringssjekken (6.4) og README-testen kuttes aldri.

**Mer kapasitet:** Epic 5 trenger bare Epic 1. Den kan bygges på en egen gren, parallelt med Epic 2 og 3, når Story 1.1 er flettet (AD-17).

## Epic 1: Kunden kan bestille, og Andreas får bestillingen

Kari åpner siden, trykker «Bestill tjeneste», fyller ut fem felt og ser «Bestilling sendt kl. 14:32». Bestillingen er lagret, Andreas får den på e-post (i `mail-out/`), og Kari får en bekreftelse. Feiler e-posten, går ingenting tapt, og `npm run unsent` viser bestillingen.

### Story 1.1: Fundament – prosjektet kan startes, testes og bygges videre på

Som ML (utvikler) og sensor,
vil jeg at prosjektet kan installeres, startes og testes på en ren maskin, og at alle delte filer finnes fra start,
slik at alle senere stories bygger på samme grunnmur og sensor kan kjøre appen uten våre kontoer.

Dekker: AR-1, AR-3 til AR-13, AR-16, AR-18, AR-24 til AR-26, NFR-5, NFR-9.

**Akseptansekriterier:**

**Gitt** at forutsetningen før Epic 1 er gjort (`main` er pushet med planleggingsdokumentene)
**Når** prosjektet opprettes
**Så** er det laget med `npx create-next-app@16.5.0 . --ts --eslint --app --src-dir --no-tailwind --no-cache-components --import-alias "@/*" --use-npm --no-agent-feedback`
**Og** pakkene i Stack-tabellen er installert med versjonene der, med `drizzle-orm` 0.45.4 og `drizzle-kit` 0.31.11 låst eksakt
**Og** `package.json` har `engines.node >= 24.15`, og repoet har `.nvmrc`

**Gitt** PGlite i `serverExternalPackages`
**Når** `next dev` og `next build` + `next start` kjøres
**Så** kan en serverside lese fra databasen i begge modusene
**Og** det finnes én PGlite-instans per prosess, lagret på `globalThis`, i `DATA_DIR` (standard `data/pglite`)
**Og** utfallet er ført i arkitekturens `.memlog.md`
**Og** virker ikke PGlite, stoppes storyen, og `bmad-correct-course` kjøres før noe annet bygges

**Gitt** Better Auth satt opp i `src/server/auth/config.ts` med e-post og passord, admin-pluginen, Drizzle-adapteren, `disableSignUp: true` og `nextCookies()` sist, og rutefila `src/app/api/auth/[...all]/route.ts`
**Når** `npm run create-admin` lager admin med `auth.api.createUser` og `role: 'admin'` fra miljøverdiene, og admin logger inn
**Så** får admin en økt, og `requireAdmin()` godtar den
**Og** `requireAdmin()` avviser en forespørsel uten økt og en bruker uten rollen `admin`
**Og** utfallet er ført i `.memlog.md`
**Og** virker ikke Better Auth mot PGlite etter en halv dags arbeid, brukes `iron-session`, og `requireAdmin()` beholder navn og oppførsel

**Gitt** `src/server/db/schema.ts`
**Når** den første migrasjonen lages med `drizzle-kit`
**Så** finnes tabellene `booking` og `contact_message` med feltene i AR-8, og Better Auths `user`, `session` og `account` med `role`
**Og** primærnøklene er UUID, `submission_id` har unik indeks, `email_status` er en `pgEnum` (`pending`, `sending`, `sent`, `failed`), tidspunkter er `timestamptz` og `desired_date` er `date`
**Og** `casing: 'snake_case'` står både i klienten og i `drizzle.config.ts`

**Gitt** de delte filene i AD-17
**Når** storyen er ferdig
**Så** finnes følgende:
- `config.ts` (miljøverdier kontrollert med Zod og `getPublicContact()`)
- `actions/result.ts` (`ActionResult`)
- `actions/schemas.ts` (Zod for bestilling og melding med de faste feltnavnene)
- `actions/spam.ts` og `<SpamFields />`
- `services/notify.ts` (`notifyOwner` med betinget oppdatering)
- `email/` (`EmailSender` og testmodus som skriver `.eml` til `mail-out/` og en kort linje uten personopplysninger i terminalen)
- `messages.ts`
- `auth/index.ts` (`requireAdmin`)
- `content/schema.ts` og `content/index.ts`
- en første `content.json` med de fire tjenestene, slugene og prisene 2 000 og 3 000 kr

**Og** en ugyldig `content.json` stopper bygget med en tydelig feilmelding

**Gitt** lagreglene i AD-2
**Når** en fil i `src/components` importerer noe annet fra `src/server` enn Server Functions
**Så** feiler ESLint (`no-restricted-imports`)
**Og** filene i `src/server` har `import 'server-only'` med unntakene i AR-5, Vitest peker `server-only` til en tom modul, og skriptene kjøres med `tsx --conditions=react-server`
**Og** bare filer som ender på `-actions.ts`, har `'use server'`

**Gitt** en ren maskin med Node 24.15 eller nyere og ingen kontoer
**Når** sensor kjører `npm install`, `cp .env.example .env`, `npm run setup` og `npm run dev` slik README beskriver
**Så** starter appen på `localhost` uten Docker og uten eksterne tjenester
**Og** `npm run setup` kjører migrasjonene, lager admin, installerer Playwright-nettleserne og lager en tilfeldig `BETTER_AUTH_SECRET` på minst 32 tegn hvis den mangler
**Og** `.env.example` lister alle miljøverdiene med trygge testverdier, og `.env`, `data/`, `mail-out/` og originalbilder står i `.gitignore`
**Og** README sier at advarslene om peer-avhengigheter fra ESLint er ventet

**Gitt** `createTestDeps()` med PGlite i minnet og en falsk `EmailSender` som kan få beskjed om å feile
**Når** Vitest kjører
**Så** finnes det tester for:
- `notifyOwner`: `pending` → `sent`, sending som feiler → `failed`, og to samtidige kall gir bare én e-post
- spamsjekken: utfylt honeypot og for rask innsending avvises
- Zod-skjemaene: gyldige og ugyldige verdier
- innholdsskjemaet
- `requireAdmin`: avviser uten økt

**Gitt** en PR mot `main`
**Når** den åpnes
**Så** kjører GitHub Actions ESLint (med `eslint-config-prettier`), Prettier-sjekk, `tsc --noEmit`, Vitest, `next build` og Playwright, og alle er grønne
**Og** Playwright kjører mot `next build` + `next start` med egen datamappe og `SPAM_MIN_MS=0`, med en røyktest som åpner forsiden

### Story 1.2: Sidens ramme, logo og en enkel forside

Som kunde på mobil eller PC,
vil jeg se med en gang hva Dimmen Dronefoto gjør og alltid finne «Bestill tjeneste»,
slik at jeg kan bestille fra hvilken side jeg er på.

Dekker: FR-1 (grunnform), FR-13, FR-25, FR-27, UX-DR1 til UX-DR12, UX-DR31 (404), AR-19, AR-21, NFR-2, NFR-3, NFR-4.

**Akseptansekriterier:**

**Gitt** tokenene i frontmatteren til `DESIGN.md`
**Når** sidene bygges
**Så** finnes alle farger, typografiroller, `rounded` og `spacing` som CSS-variabler i én fil
**Og** ingen komponent har fargeverdier direkte i koden
**Og** sidene bruker bare systemfonter, uten nettfonter

**Gitt** den felles layouten for de offentlige sidene
**Når** en side åpnes
**Så** har den `lang="nb"`, landemerkene header, nav, main og footer, og én `h1`
**Og** de første elementene i tabulatorrekkefølgen er «Hopp til innhold» og «Hopp til bestilling»
**Og** siden setter ingen cookies og bruker verken `localStorage` eller `sessionStorage`

**Gitt** et vindu som er 900 px eller bredere
**Når** siden vises
**Så** viser toppfeltet logoen, menyen (Forside, Tjenester, Galleri, Om, Kontakt) og «Bestill tjeneste»
**Og** toppfeltet er fast øverst og 68 px høyt
**Og** gjeldende side har `aria-current="page"` og en strek på 2 px i `accent`

**Gitt** et vindu under 900 px
**Når** kunden trykker «Meny» (48 × 48 px, `aria-expanded`)
**Så** åpnes et panel som skyver innholdet ned, med rader på 56 px og «Bestill tjeneste» i full bredde nederst
**Og** Esc eller nytt trykk lukker panelet og setter fokus tilbake på knappen
**Og** uten JavaScript står panelet åpent

**Gitt** en hvilken som helst offentlig side
**Når** kunden scroller
**Så** er «Bestill tjeneste» alltid synlig: i toppfeltet fra 900 px og fast nederst i full bredde under 900 px
**Og** knappen lenker til `/bestill`, står i DOM-en mellom `</main>` og `<footer>`, og kan nås med tastatur
**Og** siden har 76 px luft nederst og `scroll-padding` øverst og nederst, så knappen og toppfeltet aldri dekker tekst, skjemafelt eller elementet med fokus, heller ikke ved 360 px
**Og** knappen vises ikke på `/bestill` eller under `/admin`

**Gitt** bunnseksjonen
**Når** en side vises
**Så** har bunnseksjonen `footer`-fargen, en lenkerad til alle sidene, telefonnummeret som lenke fra `getPublicContact()`, og © med lenke til `/personvern`
**Og** den har plass til kontaktskjemaet og FAQ, som Epic 2 fyller
**Og** ingen lenke er en plassholder (`href="#"` eller `tel:` uten nummer)

**Gitt** logoen
**Når** den brukes i toppfeltet
**Så** viser den dronesymbolet og «Dimmen Dronefoto», med «Dronefoto» på minst 12 px
**Og** de fire utgavene finnes som SVG: farge på lys bakgrunn, farge på mørk bakgrunn, svart på hvit og hvit på svart
**Og** logoen er lesbar ved 150 px bredde

**Gitt** en mobilskjerm på 390 × 844 px
**Når** kunden åpner `/`
**Så** ser hun «Dimmen Dronefoto», setningen «Dimmen tar bildene med egen drone og sender dem til deg på e-post.» og «Bestill tjeneste» uten å scrolle (FR-1)
**Og** teksten hentes fra `content.json`, og sidetittelen inneholder «Dimmen Dronefoto»

**Gitt** en adresse som ikke finnes
**Når** den åpnes
**Så** vises 404-siden med en kort melding og lenker til Forside og bestilling, i samme ramme som de andre sidene

**Gitt** alt som kan få fokus
**Når** det får fokus med tastatur
**Så** vises den totonede fokusringen: 3 px i `accent`, 2 px avstand og en mørk ring på 6 px
**Og** alt som kan trykkes, er minst 48 × 48 px
**Og** siden kan forstørres til 200 % og brytes om ved 320 px uten vannrett scroll

**Gitt** Playwright
**Når** testene kjører
**Så** sjekker de FR-1 på 390 × 844, tabulatorrekkefølgen (hopp-lenkene først) og mobilmenyen med tastatur
**Og** axe finner ingen alvorlige brudd på forsiden og 404-siden

### Story 1.3: Velge tjeneste og fylle ut bestillingen

Som megler på mobil,
vil jeg at bestillingen åpnes med riktig tjeneste valgt, og se hva jeg bestiller og hva det koster,
slik at jeg raskt kan fylle ut det som trengs.

Dekker: FR-6, FR-8, FR-13, UX-DR14, UX-DR16, UX-DR17, AR-20.

**Akseptansekriterier:**

**Gitt** adressen `/bestill?service=video`
**Når** siden åpnes
**Så** er Video valgt
**Og** uten `service` eller med en ukjent verdi er Boligfoto valgt
**Og** siden gjengis per forespørsel, og «Bestill tjeneste» vises ikke, så send-knappen er den eneste fylte knappen

**Gitt** bestillingsvisningen
**Når** den vises
**Så** står de fire tjenestene som native radioknapper i kort, med navn og pris fra `content.json`, i to kolonner fra 600 px
**Og** piltastene bytter valg
**Og** det valgte kortet har `surface`, dobbel kant i `accent` og en hake eller fylt sirkel, så valget ikke bare vises med farge
**Og** fokus på et kort synes også i nettlesere uten `:has()`

**Gitt** at kunden bytter tjeneste
**Når** valget endres
**Så** oppdateres oppsummeringen straks til «Du bestiller <tjeneste> · <pris> kr per oppdrag»
**Og** på PC står den som et kort ved siden av skjemaet med fire punkter med haker og følger med ved scrolling, og på mobil står den som en linje over send-knappen
**Og** valgt tjeneste leses opp i en polite-region

**Gitt** de fem feltene
**Når** skjemaet vises
**Så** har hvert felt en synlig etikett koblet med `for` og `id`, er påkrevd og bruker de faste navnene (`service`, `address`, `desiredDate`, `name`, `email`, `phone`)
**Og** adresse har `autocomplete="off"` og hjelpeteksten «Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.»
**Og** ønsket dato har `type="date"`, `min` = dagens dato i Europe/Oslo og `color-scheme: dark`
**Og** e-post har `type="email"`, telefon har `type="tel"`, og navn, e-post og telefon har `autocomplete`
**Og** feltene er 52 px høye med tekst på minst 16 px, og plassholdertekst bruker `placeholder`-tokenet

**Gitt** knappen «Send bestilling»
**Når** skjemaet er tomt
**Så** er knappen aktiv
**Og** en lenke til personvernerklæringen står ved skjemaet
**Og** skjemaet er ennå ikke koblet til serveren, det gjøres i Story 1.4

**Gitt** at prisen for Boligfoto endres i `content.json`
**Når** siden bygges på nytt
**Så** viser både tjenestekortet og oppsummeringen den nye prisen

**Gitt** Playwright
**Når** testene kjører
**Så** sjekker de `?service=` for alle fire slugene, standardvalget og en ukjent verdi, og bytte av tjeneste med piltastene

### Story 1.4: Sende bestillingen og få bekreftelse

Som megler,
vil jeg sende bestillingen og se med en gang at den er mottatt,
slik at jeg slipper å følge opp, og Andreas får alt han trenger på e-post.

Dekker: FR-9 (på serveren), FR-10, FR-11, FR-12, FR-14, FR-36, AR-9, AR-10, AR-14, AR-15, AR-26, UX-DR13, UX-DR18.

**Akseptansekriterier:**

**Gitt** et gyldig utfylt bestillingsskjema
**Når** kunden trykker «Send bestilling»
**Så** kontrollerer Server Function i `booking-actions.ts` alle felt med Zod-skjemaet og spamsjekken
**Og** bestillingen lagres med `emailStatus = 'pending'`, `slug` og prisen slått opp i `content.json` (aldri fra skjemaet), og `created_at`
**Og** `notifyOwner('booking', id)` sender e-posten til Andreas og setter `emailStatus = 'sent'`
**Og** svaret er `{ ok: true, sentAt }`

**Gitt** at e-posten til Andreas er sendt
**Når** `mail-out/` åpnes
**Så** finnes det en `.eml`-fil til `CONTACT_EMAIL` med tjenestenavn, pris, adresse, ønsket dato, navn, e-post og telefon
**Og** terminalen viser bare en kort linje uten personopplysninger

**Gitt** den første vellykkede sendingen til Andreas
**Når** den er ferdig
**Så** får kunden en e-post som oppsummerer bestillingen, sier at Andreas bekrefter tidspunktet, at bildene kommer som lenke på e-post og at Andreas svarer innen 24 timer
**Og** e-posten lover ikke at tidspunktet er avtalt
**Og** feiler e-posten til kunden, vises bekreftelsen likevel, og feilen logges med en kort kode uten personopplysninger

**Gitt** at bestillingen er sendt
**Når** svaret kommer
**Så** byttes send-knappen ut med «Bestilling sendt kl. HH:MM» med hake, i samme pilleform
**Og** klokkeslettet er `sentAt` i Europe/Oslo, formatert for hånd med kolon (ikke `toLocaleTimeString`)
**Og** under står «Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.»
**Og** teksten skrives i statusregionen, som finnes tom fra sidelasting, og fokus flyttes til bekreftelsesboksen (`tabindex="-1"`)
**Og** feltene låses, og tekstlenken «Ny bestilling» låser opp og tømmer skjemaet

**Gitt** at skjemaet sendes
**Når** svaret ennå ikke har kommet
**Så** viser knappen «Sender …» med `aria-disabled="true"` og en synlig tilstand
**Og** feltene er `readonly`, og nye trykk og Enter ignoreres

**Gitt** en innsending med tomt felt, ugyldig e-post eller telefon, dato før i dag i Europe/Oslo eller ukjent `slug`, også når kontrollen i nettleseren omgås
**Når** serveren mottar den
**Så** lagres og sendes ingenting, og svaret er `{ ok: false, error: 'VALIDATION', fieldErrors, values }`

**Gitt** en innsending med utfylt `website` eller raskere enn `SPAM_MIN_MS`
**Når** serveren mottar den
**Så** lagres og sendes ingenting, og svaret er `{ ok: false, error: 'SPAM' }`

**Gitt** den felles skjemakomponenten
**Når** storyen er ferdig
**Så** har den tomme status- og feilregioner fra start og tar imot `ActionResult`, slik at kontaktskjemaet i Epic 2 kan gjenbruke den

**Gitt** Playwright
**Når** testen åpner `/bestill?service=video`, fyller ut skjemaet og sender
**Så** vises «Bestilling sendt kl. …»
**Og** `mail-out/` for testkjøringen har én e-post til Andreas med alle fem feltene og «Video», og én bekreftelse til kunden
**Og** Vitest dekker server-valideringen (dato rundt midnatt i Europe/Oslo), prisoppslaget og spamsvaret

### Story 1.5: Når noe går galt

Som megler med dårlig dekning,
vil jeg se tydelig hva som er feil og beholde det jeg har skrevet,
slik at jeg kan prøve igjen eller ringe. Andreas vil samtidig se bestillinger der e-posten ikke kom fram, slik at ingen går tapt.

Dekker: FR-9 (feltfeil), FR-10 (feilvei), FR-36, AR-9, AR-15, UX-DR13, UX-DR15, UX-DR20.

**Akseptansekriterier:**

**Gitt** svaret `VALIDATION` med `fieldErrors`
**Når** det kommer tilbake
**Så** står meldingen ved hvert ugyldig felt med teksten fra EXPERIENCE, for eksempel «Velg en dato fra i dag eller senere.»
**Og** feltet får `aria-invalid` og `aria-describedby`, kant og tekst i `error`, og fokus flyttes til første ugyldige felt
**Og** meldingen forsvinner når feltet blir gyldig, og alt kunden har skrevet, står igjen

**Gitt** at e-posten til Andreas feiler
**Når** kunden sender
**Så** står bestillingen lagret med `emailStatus = 'failed'`
**Og** feilregionen (`role="alert"`, tom fra sidelasting) viser «Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.», med telefon- og e-postlenker fra `getPublicContact()`
**Og** «sendt» vises ikke, knappen blir aktiv igjen, og fokus blir på send-knappen

**Gitt** at kunden prøver igjen med samme `submissionId`
**Når** serveren mottar innsendingen
**Så** lagres ingen ny rad, og `notifyOwner` prøver sendingen på nytt
**Og** lykkes den, vises bekreftelsen, og kunden får totalt én bekreftelses-e-post

**Gitt** svaret `SPAM`
**Når** det kommer tilbake
**Så** vises det som en vanlig feil med telefon og e-post som annen kontaktvei, uten å si at spamsjekken slo til

**Gitt** en nettleser uten JavaScript
**Når** kunden sender skjemaet
**Så** sendes det med `<form action>` og kontrolleres på serveren
**Og** ved suksess viser siden bekreftelsen etter ny lasting, og ved feil viser den feilmeldingene og verdiene
**Og** honeypot-feltet virker fortsatt, mens tidssjekken og `submissionId` faller bort

**Gitt** bestillinger eller meldinger med `emailStatus` `pending` eller `failed`, eller `sending` som er eldre enn 10 minutter
**Når** ML kjører `npm run unsent` mens dev-serveren er stoppet
**Så** listes de med type, id, tidspunkt, tjeneste og status, uten navn, e-post, telefon eller adresse
**Og** kjører dev-serveren, avbrytes skriptet med en tydelig melding

**Gitt** testene
**Når** de kjører
**Så** dekker Vitest at sendefeil gir `failed` og samme `submissionId` ikke gir ny rad
**Og** Playwright dekker feltfeil med fokus, en bestilling fra start til slutt bare med tastatur, og en bestilling med JavaScript slått av
**Og** skjemaet er sjekket med NVDA, og bekreftelsen leses ikke opp to ganger

## Epic 2: Kunden kan stille spørsmål og finne Andreas

Ola sender et spørsmål fra bunnseksjonen på hvilken som helst side og får «Melding sendt kl. HH:MM». Han kan lese FAQ, finne telefon og e-post på Kontakt og lese personvernerklæringen. Personvern kommer først, fordi bunnseksjonen og bestillingsskjemaet allerede lenker dit fra Epic 1.

### Story 2.1: Personvernerklæringen

Som kunde som skal sende navn, e-post og telefon,
vil jeg lese kort hva som skjer med opplysningene mine,
slik at jeg trygt kan bestille eller sende et spørsmål.

Dekker: FR-24, NFR-4, NFR-6, NFR-7, AR-11, AR-12 (utvidet), UX-DR23 (sidetopp), UX-DR31 (Personvern), UX-DR41.

**Akseptansekriterier:**

**Gitt** lenken til personvernerklæringen i bunnseksjonen og ved bestillingsskjemaet
**Når** kunden følger den
**Så** åpnes `/personvern` i den felles rammen, forhåndsgjengitt fra `content.json`
**Og** siden har egen tittel og beskrivelse (`generateMetadata`)
**Og** siden står ikke i menyen

**Gitt** sidetoppen
**Når** `/personvern` vises
**Så** har den eyebrow, `h1` i to linjer, ingress og en skillelinje
**Og** sidetoppen er en egen komponent som Kontakt, Tjenester og Om oss kan bruke senere

**Gitt** personvernerklæringen
**Når** kunden leser den
**Så** sier den hvilke opplysninger som samles inn: for en bestilling tjeneste, adresse, ønsket dato, navn, e-post og telefon, og for en melding navn, e-post og melding
**Og** den sier at opplysningene bare brukes til å behandle bestillingen eller henvendelsen, at Andreas mottar dem på e-post, og at de lagres i en database
**Og** den sier hvor lenge opplysningene lagres
**Og** den sier at innlogget admin kan se opplysningene, og at adminsiden bruker en nødvendig innloggingscookie
**Og** den sier at de offentlige sidene ikke setter cookies og ikke bruker analyse eller sporing
**Og** den sier hvordan kunden kan kontakte Andreas om opplysningene sine, med e-post fra `getPublicContact()`

**Gitt** at lagringstiden ikke er avtalt med Andreas (Q-10)
**Når** erklæringen skrives
**Så** står lagringstiden i et eget felt i `content.json` med en standardtekst som er merket som utkast
**Og** Zod-skjemaet for innholdet krever teksten og lagringstiden, og bygget stopper hvis de mangler

**Gitt** teksten
**Når** den kontrolleres
**Så** er den kort, på bokmål og i du-form, uten «vi»
**Og** den nevner ikke sertifikatnummer, privatadresse eller andre personopplysninger om Andreas

**Gitt** Playwright
**Når** testene kjører
**Så** følges lenken fra bunnseksjonen og fra `/bestill` til `/personvern`
**Og** axe finner ingen alvorlige brudd på `/personvern`

### Story 2.2: Sende et spørsmål fra bunnseksjonen

Som privat boligselger som vil spørre om noe før jeg bestiller,
vil jeg sende et kort spørsmål fra bunnen av hvilken som helst side,
slik at jeg får svar uten å måtte bestille eller ringe.

Dekker: FR-14, FR-22, FR-36, AR-9, AR-10, AR-14, AR-15, AR-26, UX-DR11, UX-DR13, UX-DR15, UX-DR19, UX-DR20, UX-DR41.

**Akseptansekriterier:**

**Gitt** bunnseksjonen på en offentlig side
**Når** den vises
**Så** står kontaktskjemaet i venstre kolonne fra 900 px, med feltene navn, e-post og melding, uten valgknapper og uten adressefelt
**Og** skjemaet bruker den felles skjemakomponenten fra Story 1.4, med `<SpamFields />` og de faste feltnavnene `name`, `email`, `message`, `website`, `startedAt` og `submissionId`
**Og** navn og e-post har `autocomplete`, e-post har `type="email"`, og melding er et `textarea` med en øvre lengde
**Og** «Send melding» er en strekknapp (`button-ghost`), så den aldri er en ekstra fylt knapp
**Og** lenken til personvernerklæringen står ved skjemaet

**Gitt** `/bestill`, der både bestillingsskjemaet og kontaktskjemaet finnes
**Når** siden vises
**Så** har feltene i de to skjemaene ulike `id`-er, og hver etikett peker på riktig felt

**Gitt** et gyldig utfylt kontaktskjema
**Når** kunden trykker «Send melding»
**Så** kontrollerer Server Function i `contact-actions.ts` feltene med Zod-skjemaet og spamsjekken
**Og** meldingen lagres i `contact_message` med `emailStatus = 'pending'`
**Og** `notifyOwner('contact', id)` sender en e-post til `CONTACT_EMAIL` med navn, e-post og melding, med kundens e-post som svaradresse (`Reply-To`), og setter `emailStatus = 'sent'`
**Og** ved første vellykkede sending får kunden en kort kvittering på e-post om at Andreas svarer innen 24 timer (AD-4)
**Og** svaret er `{ ok: true, sentAt }`

**Gitt** at meldingen er sendt
**Når** svaret kommer
**Så** står «Melding sendt kl. HH:MM.» som tekst i statusregionen under knappen, formatert for hånd i Europe/Oslo
**Og** fokus flyttes ikke
**Og** skjemaet tømmes og får en ny `submissionId`, så kunden kan sende en ny melding

**Gitt** at skjemaet sendes
**Når** svaret ennå ikke har kommet
**Så** viser knappen «Sender …» med `aria-disabled="true"`, feltene er `readonly`, og nye trykk og Enter ignoreres

**Gitt** et tomt felt eller en ugyldig e-post, også når kontrollen i nettleseren omgås
**Når** serveren mottar innsendingen
**Så** lagres og sendes ingenting, og svaret er `VALIDATION` med `fieldErrors`
**Og** meldingene står ved feltene med tekstene fra EXPERIENCE, for eksempel «Skriv inn navnet ditt.» (for et tomt meldingsfelt: «Skriv inn meldingen din.»)
**Og** feltet får `aria-invalid` og `aria-describedby`, fokus flyttes til første ugyldige felt, og teksten står igjen

**Gitt** at e-posten til Andreas feiler
**Når** kunden sender
**Så** står meldingen lagret med `emailStatus = 'failed'`
**Og** feilregionen viser «Meldingen ble ikke sendt. Det du har skrevet er beholdt. Prøv igjen, eller send e-post direkte.», med telefon- og e-postlenker fra `getPublicContact()`
**Og** et nytt forsøk med samme `submissionId` lagrer ingen ny rad, og kunden får totalt én kvittering

**Gitt** en innsending med utfylt `website` eller raskere enn `SPAM_MIN_MS`
**Når** serveren mottar den
**Så** lagres og sendes ingenting, og feilen vises som en vanlig feil med en annen kontaktvei

**Gitt** en nettleser uten JavaScript
**Når** kunden sender kontaktskjemaet fra en forhåndsgjengitt side
**Så** sendes det med `<form action>`, og svaret eller feilmeldingene vises etter at siden lastes på nytt
**Og** honeypot-feltet virker fortsatt

**Gitt** testene
**Når** de kjører
**Så** dekker Vitest kontaktskjemaets Zod-skjema, `notifyOwner('contact', …)` med vellykket og feilet sending, og at samme `submissionId` ikke gir ny rad
**Og** Playwright sender en melding fra bunnseksjonen på `/` og finner én e-post til Andreas og én kvittering i `mail-out/`
**Og** Playwright sender skjemaet bare med tastatur og med JavaScript slått av
**Og** `npm run unsent` viser også meldinger, uten navn, e-post eller meldingstekst

### Story 2.3: FAQ i bunnseksjonen

Som kunde som lurer på noe,
vil jeg finne svar på de vanligste spørsmålene uten å spørre,
slik at jeg vet hva jeg får før jeg bestiller.

Dekker: FR-23, FR-29, AR-11, AR-12 (utvidet), UX-DR11, UX-DR32, UX-DR41, NFR-8.

**Akseptansekriterier:**

**Gitt** bunnseksjonen
**Når** den vises
**Så** står FAQ i høyre kolonne fra 900 px og under kontaktskjemaet på mobil

**Gitt** FAQ-en
**Når** kunden leser den
**Så** har den minst fire spørsmål: hvordan bildene leveres, hva det koster, hva som skjer ved dårlig vær («flyttes til første egnede dag») og leveringstid («1–3 dager etter at bildene er tatt»)
**Og** et svar sier at kunden kan avbestille eller flytte datoen uten frist
**Og** ingen svar omtaler betalingsmåte, og ingen svar bruker «vi»

**Gitt** svaret om pris
**Når** det vises
**Så** hentes prisene fra tjenestene i `content.json`, ikke skrevet inn i FAQ-teksten
**Og** endres en pris i `content.json`, endres den også i FAQ-en etter neste bygging

**Gitt** spørsmålene og svarene
**Når** de legges inn
**Så** står de i `content.json`, og Zod-skjemaet krever minst fire
**Og** de er merket som utkast som Andreas godkjenner før lansering

**Gitt** et FAQ-element
**Når** kunden trykker eller bruker Enter eller mellomrom
**Så** åpnes og lukkes det som et `<details>`, uten JavaScript
**Og** elementet er minst 60 px høyt med skillelinje, og «+» roteres til «×» når det er åpent, uten rotasjon med `prefers-reduced-motion`
**Og** flere kan stå åpne samtidig, og `summary` har den totonede fokusringen

**Gitt** Playwright
**Når** testene kjører
**Så** åpnes og lukkes et FAQ-element med tastatur og med JavaScript slått av
**Og** Vitest kontrollerer at innholdsskjemaet avviser færre enn fire spørsmål

### Story 2.4: Kontaktsiden

Som kunde som heller vil ringe eller sende e-post,
vil jeg finne telefonnummeret og e-posten til Andreas på en egen side,
slik at jeg kan ta kontakt på den måten jeg foretrekker.

Dekker: FR-21, NFR-4, NFR-7, AR-13, AR-19, AR-20, UX-DR31, UX-DR41.

**Akseptansekriterier:**

**Gitt** «Kontakt» i menyen
**Når** kunden trykker
**Så** åpnes `/kontakt` med sidetoppen fra Story 2.1, og «Kontakt» har `aria-current="page"`
**Og** siden har egen tittel og beskrivelse

**Gitt** kontaktsiden
**Når** den vises
**Så** står e-posten som `mailto:`-lenke og telefonnummeret som `tel:`-lenke, begge fra `getPublicContact()`, ikke skrevet i koden
**Og** siden sier at Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm, og «Svar innen 24 timer», med tekstene fra `content.json`
**Og** en lenke uten fyll går til `/bestill`, så «Bestill tjeneste» fortsatt er den eneste fylte knappen
**Og** lenkene er minst 48 px høye

**Gitt** personvernet
**Når** kontaktsiden vises
**Så** har den ikke innebygd kart, ingen postadresse og ingen skript fra tredjeparter

**Gitt** andre verdier for `CONTACT_EMAIL` og `CONTACT_PHONE` i `.env`
**Når** appen bygges på nytt
**Så** viser kontaktsiden og bunnseksjonen de nye verdiene

**Gitt** Playwright
**Når** testene kjører
**Så** sjekker de at lenkene har verdiene fra testmiljøet, og at lenken til `/bestill` virker
**Og** axe finner ingen alvorlige brudd på `/kontakt`

### Story 2.5: Plass til sosiale lenker *(Should)*

Som Andreas,
vil jeg kunne legge til Instagram, Facebook og YouTube når kontoene finnes, uten å endre kode,
slik at kundene kan følge arbeidet mitt.

Dekker: FR-30, NFR-4, AR-11, AR-12.

**Akseptansekriterier:**

**Gitt** `content.json` uten sosiale lenker
**Når** siden bygges
**Så** vises ingen sosiale lenker, ingen tom plass og ingen plassholdere i bunnseksjonen

**Gitt** at en lenke til Instagram, Facebook eller YouTube legges i `content.json`
**Når** siden bygges på nytt
**Så** vises lenken i bunnseksjonen med synlig tekst eller `aria-label` som sier hvilken tjeneste det er
**Og** bare de lenkene som finnes, vises
**Og** lenken er minst 48 × 48 px og har den totonede fokusringen

**Gitt** Zod-skjemaet for innholdet
**Når** en sosial lenke ikke er en gyldig `https`-adresse
**Så** stopper bygget med en tydelig feilmelding

**Gitt** personvernet
**Når** lenkene vises
**Så** er de vanlige lenker, uten innebygd innhold, skript eller sporingsbilder fra tjenestene

**Gitt** Vitest
**Når** testene kjører
**Så** godtar innholdsskjemaet ingen, én eller tre sosiale lenker og avviser en ugyldig adresse

## Epic 3: Kunden ser tjenestene og prisen

Ola ser de fire tjenestene med pris og hva som er inkludert, åpner tjenestesiden for den han vil ha, og går derfra rett til bestillingen med tjenesten valgt. Bildeskriptet kommer først, fordi tjenestene trenger bilder.

### Story 3.1: Bilder klare for nett uten GPS-data

Som Andreas,
vil jeg legge bildene mine inn med én kommando,
slik at de lastes raskt og aldri avslører hvor de er tatt.

Dekker: FR-18 (bildeskript og GPS-test), NFR-1, AR-23, AR-25 (`.gitignore`).

**Akseptansekriterier:**

**Gitt** originalbilder i en lokal mappe som står i `.gitignore`
**Når** ML kjører `npm run images`
**Så** skaleres hvert bilde med `sharp` til høyst 2000 px på den lengste siden
**Og** bildet roteres etter EXIF-retningen før metadataene fjernes, så det ikke blir liggende på siden
**Og** alle metadata fjernes, også GPS, og resultatet legges i `public/bilder/`
**Og** skriptet skriver en kort linje per bilde og stopper med en tydelig melding hvis mappen mangler eller et bilde ikke kan leses

**Gitt** skriptet
**Når** det kjøres to ganger
**Så** blir resultatet det samme, og ingen bilder dupliseres

**Gitt** alle filer i `public/bilder/`
**Når** Vitest kjører
**Så** feiler testen hvis en fil har GPS-data eller er større enn grensen
**Og** testen kjører i CI på hver PR

**Gitt** repoet
**Når** det kontrolleres
**Så** finnes ingen originalbilder i Git eller historikken
**Og** README forteller hvor originalene legges og hvordan skriptet kjøres

### Story 3.2: Tjenester med pris og hva som er inkludert

Som privat boligselger som sammenligner priser,
vil jeg se alle fire tjenestene med pris og hva som er med,
slik at jeg vet hva jeg betaler før jeg bestiller.

Dekker: FR-4, FR-5, FR-6 (lenker fra Tjenester), FR-29, NFR-1, NFR-7, NFR-8, AR-11, AR-12 (utvidet), AR-19, UX-DR24, UX-DR26, UX-DR33, UX-DR41.

**Akseptansekriterier:**

**Gitt** «Tjenester» i menyen
**Når** kunden trykker
**Så** åpnes `/tjenester`, forhåndsgjengitt fra `content.json`, med sidetoppen fra Story 2.1 og egen tittel og beskrivelse
**Og** «Tjenester» har `aria-current="page"`

**Gitt** Tjenester
**Når** siden vises
**Så** står Boligfoto, Video, Tomt/næringsbygg og Annet dronefoto som fire tjenesteseksjoner med navn, ingress, en liste med haker og en prisboks
**Og** på PC står bilde og tekst i to kolonner, med bildet annenhver gang til venstre og høyre
**Og** Video bruker et stillbilde, og en tjeneste uten bilde vises uten tom bildeflate

**Gitt** prisboksen
**Når** den vises
**Så** står prisen fra `content.json` (Foto 2 000 kr, Video 3 000 kr) med «per oppdrag. Ingen mva. i tillegg.»
**Og** teksten sier aldri «inkl. mva.» eller «eks. mva.»
**Og** «Bestill <tjeneste>» er en lenke uten fyll til `/bestill?service=<slug>`

**Gitt** faktalisten
**Når** den vises
**Så** står etikett og tekst med skillelinjer, i to kolonner fra 700 px
**Og** den har: «Alt er med i prisen», antallet per tjeneste («Eks. 10–20 bilder» for Boligfoto, «Innholdet avtales på forhånd med Andreas» for Video og «Bildene som trengs for et godt resultat» for de to andre), leveringstiden «1–3 dager etter at bildene er tatt», bruksretten «Du kan bruke bildene så lenge du vil, til det du ønsker.», dekningsområdet (Oslo, Asker, Drammen og Lillestrøm) og forbeholdet om luftrom nær flyplasser og restriksjonsområder
**Og** siden nevner ikke reisetillegg, redigering, forsikring, tillatelser eller operatørregistrering, og bruker ikke «vi»

**Gitt** at en tekst eller pris endres i `content.json`
**Når** siden bygges på nytt
**Så** vises endringen på Tjenester, i bestillingsvisningen og i FAQ-en
**Og** en test kontrollerer at prisene ikke står skrevet noe sted i `src/` utenom `content.json`
**Og** Zod-skjemaet krever tekstene til faktalisten, og bygget stopper hvis noe mangler

**Gitt** bildene
**Når** siden lastes
**Så** vises de med `next/image`, faste mål og alternativ tekst fra `content.json`
**Og** bildeflaten har `surface` som bakgrunn, så ingenting hopper mens bildet lastes
**Og** et bilde som feiler, beholder flaten og den alternative teksten, uten ikon for ødelagt bilde

**Gitt** Playwright
**Når** testene kjører
**Så** følges «Bestill Video» til `/bestill` med Video valgt
**Og** axe finner ingen alvorlige brudd på `/tjenester`

### Story 3.3: En egen side for hver tjeneste

Som megler som bare trenger boligfoto,
vil jeg lese om akkurat den tjenesten og bestille den derfra,
slik at jeg ikke må lete eller velge på nytt.

Dekker: FR-5, FR-6 (fra tjenestesiden), FR-31, NFR-7, AR-19, AR-20, UX-DR9, UX-DR27.

**Akseptansekriterier:**

**Gitt** de fire slugene `boligfoto`, `video`, `tomt-naeringsbygg` og `annet-dronefoto`
**Når** prosjektet bygges
**Så** forhåndsgjengis `/tjenester/<slug>` for hver av dem fra `content.json`
**Og** en ukjent slug gir 404-siden

**Gitt** en tjenesteside
**Når** den vises
**Så** har den sidetoppen og den samme tjenesteseksjonen og faktalisten som Tjenester, med flere bilder der de finnes
**Og** den har lenker til de tre andre tjenestene og en lenke tilbake til Tjenester
**Og** den har egen tittel og beskrivelse med tjenestenavnet
**Og** tekniske tall om dronen står bare på Video-siden

**Gitt** en tjenesteside, for eksempel `/tjenester/video`
**Når** kunden trykker «Bestill Video» eller den faste «Bestill tjeneste»-knappen
**Så** åpnes `/bestill?service=video` med Video valgt
**Og** på andre sider lenker «Bestill tjeneste» fortsatt til `/bestill`, der Boligfoto er valgt

**Gitt** Tjenester
**Når** storyen er ferdig
**Så** har hver tjenesteseksjon «Les mer», som går til tjenestesiden

**Gitt** Playwright
**Når** testene kjører
**Så** åpnes alle fire tjenestesidene, og den faste knappen på hver av dem velger riktig tjeneste i bestillingen
**Og** en ukjent slug gir 404
**Og** axe finner ingen alvorlige brudd på én tjenesteside

### Story 3.4: Hurtiglenker til tjenestene *(UX-tillegg, kan kuttes)*

Som kunde på mobil,
vil jeg se alle tjenestene og prisene øverst og hoppe rett til den jeg vil lese om,
slik at jeg slipper å scrolle gjennom alle.

Dekker: UX-DR25, UX-DR4, UX-DR5.

**Akseptansekriterier:**

**Gitt** Tjenester
**Når** siden vises
**Så** står én pille per tjeneste under sidetoppen, med navn og pris i `accent` fra `content.json`
**Og** et trykk hopper til tjenesteseksjonen, og toppfeltet dekker ikke overskriften (`scroll-padding-top`)
**Og** hver pille er minst 48 px høy

**Gitt** en skjerm på 360 px
**Når** pillene ikke får plass
**Så** kan raden skrolles sidelengs, uten at siden får vannrett scroll

### Story 3.5: Strukturert data for tjenestene og prisene *(Should)*

Som Andreas,
vil jeg at søkemotorer forstår hvilke tjenester jeg tilbyr og hva de koster,
slik at kundene lettere finner siden.

Dekker: FR-7, NFR-7.

**Akseptansekriterier:**

**Gitt** Tjenester og tjenestesidene
**Når** de bygges
**Så** har de JSON-LD med `Service` og `Offer` for tjenestene, med navn, beskrivelse og pris i NOK fra `content.json`
**Og** de har ikke `LocalBusiness`, adresse eller organisasjonsnummer

**Gitt** JSON-LD-en
**Når** den kontrolleres i Schema.org-validatoren
**Så** gir den ingen feil, og ML fører resultatet i loggen

**Gitt** Vitest
**Når** testene kjører
**Så** kontrollerer de at JSON-LD-en lages fra `content.json`, og at en endret pris gir ny pris i JSON-LD-en

## Epic 4: Kunden ser at Dimmen er til å stole på

Kari ser Andreas' bilder i Galleriet, forstørrer dem, følger tjenestenavnet til tjenestesiden og leser om Andreas på Om oss. Først kommer rutenettet og en lysboks som åpnes og lukkes. Filterknappene og blaing i lysboksen er egne stories som kan kuttes.

### Story 4.1: Galleriet med bildetekst og kreditering

Som megler som vurderer om Dimmen er god nok,
vil jeg se ekte bilder Andreas har tatt, med hva slags oppdrag de er fra,
slik at jeg kan bedømme kvaliteten før jeg bestiller.

Dekker: FR-16, FR-17, FR-18 (Galleri-bildene og samtykkelisten), FR-28 (kreditering), NFR-1, NFR-7, AR-12 (utvidet), AR-19, AR-23, UX-DR28 (rutenett, bildetekst og uten JavaScript), UX-DR33.

**Akseptansekriterier:**

**Gitt** «Galleri» i menyen
**Når** kunden trykker
**Så** åpnes `/galleri`, forhåndsgjengitt fra `content.json`, med sidetoppen og egen tittel og beskrivelse
**Og** «Galleri» har `aria-current="page"`, og «Bestill tjeneste» vises som på de andre sidene

**Gitt** Galleri-bildene i `content.json`
**Når** de legges inn
**Så** har hvert bilde fil, alternativ tekst, en kort beskrivelse og en gyldig tjeneste-slug, og Zod-skjemaet stopper bygget hvis noe mangler
**Og** bildene er laget med `npm run images`, så de mangler GPS-data og er skalert for nett

**Gitt** rutenettet
**Når** det vises
**Så** bruker det `auto-fill`, med én kolonne under 600 px, to fra 600 px og tre fra 1000 px
**Og** ett eller to bilder strekkes ikke over hele bredden
**Og** hvert bilde står i 4:3 med `surface` bak, så ingenting hopper mens det lastes
**Og** bildene under første skjermbilde lastes sent (`loading="lazy"`)

**Gitt** et bilde i rutenettet
**Når** det vises
**Så** står beskrivelsen under, tjenestenavnet som lenke til `/tjenester/<slug>` og «Foto: Dimmen Dronefoto» som ren tekst i `muted`
**Og** det står ingen pris
**Og** beskrivelsene nevner ikke adresse, personer eller bilskilt
**Og** med pekeren over zoomes bildet 4 %, men ikke med `prefers-reduced-motion`

**Gitt** en nettleser uten JavaScript
**Når** kunden trykker på et bilde
**Så** åpnes bildefilen som en vanlig lenke

**Gitt** samtykke til bildene (Q-4)
**Når** storyen er ferdig
**Så** finnes en liste med filnavnet til hvert Galleri-bilde og om samtykke er mottatt, mangler eller om bildet er anonymt med begrunnelse
**Og** listen har ingen navn, adresser eller andre opplysninger om eierne

**Gitt** Playwright
**Når** testene kjører
**Så** følges tjenestenavnet under et bilde til riktig tjenesteside
**Og** bildene er lenker til bildefilen med JavaScript slått av
**Og** axe finner ingen alvorlige brudd på `/galleri`

### Story 4.2: Forstørre et bilde

Som kunde på mobil,
vil jeg trykke på et bilde og se det stort,
slik at jeg kan se detaljene før jeg bestiller.

Dekker: FR-15, FR-17, FR-28 (kreditering i lysboksen), NFR-3, AR-19, UX-DR5, UX-DR29 (åpne og lukke).

**Akseptansekriterier:**

**Gitt** et bilde i rutenettet med JavaScript
**Når** kunden trykker eller bruker Enter eller mellomrom
**Så** åpnes lysboksen som en native `<dialog>` med `showModal()` og bakgrunn i `overlay`, og bestillingen åpnes ikke
**Og** bildet har en beskrivende `aria-label` i rutenettet

**Gitt** lysboksen
**Når** den er åpen
**Så** viser den bildet stort med alternativ tekst, «Lukk» øverst og bildeteksten med «Foto: Dimmen Dronefoto» nederst
**Og** `aria-labelledby` peker på bildeteksten
**Og** siden bak scroller ikke

**Gitt** at lysboksen åpnes
**Når** den vises
**Så** får «Lukk» fokus
**Og** «Lukk» er minst 44 × 44 px med en kant med minst 3:1 kontrast og den totonede fokusringen

**Gitt** den åpne lysboksen
**Når** kunden trykker Esc, «Lukk» eller på bakgrunnen
**Så** lukkes lysboksen, og fokus går tilbake til bildet som ble åpnet

**Gitt** Playwright
**Når** testene kjører
**Så** åpnes et bilde med tastatur, fokus står på «Lukk», Esc lukker, og fokus er tilbake på bildet
**Og** axe finner ingen alvorlige brudd med lysboksen åpen

### Story 4.3: Filtrere Galleriet etter tjeneste *(kan kuttes)*

Som megler som bare bestiller boligfoto,
vil jeg bare se bilder av den tjenesten,
slik at jeg raskt finner eksempler som ligner mitt oppdrag.

Dekker: UX-DR28 (filter og antall), UX-DR5, AR-19, AR-20.

**Akseptansekriterier:**

**Gitt** Galleriet med JavaScript
**Når** det vises
**Så** står filterknappene Alle, Boligfoto, Tomt og næringsbygg og Annet dronefoto i en `role="group"` med `aria-pressed`
**Og** den valgte knappen er fylt med `text`, og knappene er minst 48 × 48 px

**Gitt** at kunden velger et filter
**Når** knappen trykkes
**Så** vises bare bildene for den tjenesten, og «Viser 5 bilder» med riktig antall skrives i en statusregion
**Og** fokus blir på knappen

**Gitt** adressen `/galleri?kategori=boligfoto`
**Når** siden åpnes
**Så** er Boligfoto valgt, og en ukjent verdi gir Alle
**Og** filteret leses i nettleseren, så `/galleri` fortsatt forhåndsgjengis

**Gitt** en nettleser uten JavaScript
**Når** Galleriet vises
**Så** vises alle bildene, og filterknappene vises ikke

**Gitt** Playwright
**Når** testene kjører
**Så** sjekker de filteret med tastatur, antallet i statusregionen og `?kategori=`

### Story 4.4: Bla mellom bildene i lysboksen *(kan kuttes)*

Som kunde som vil se flere bilder,
vil jeg bla til neste bilde uten å lukke lysboksen,
slik at jeg ser mange bilder raskt.

Dekker: UX-DR29 (blaing), UX-DR5, NFR-3.

**Akseptansekriterier:**

**Gitt** den åpne lysboksen
**Når** den vises
**Så** står telleren («3 av 8») øverst, og forrige og neste står nederst på hver side av bildeteksten
**Og** knappene er minst 48 × 48 px med en kant med minst 3:1 kontrast

**Gitt** den åpne lysboksen
**Når** kunden trykker forrige eller neste, bruker piltastene eller sveiper
**Så** vises forrige eller neste bilde, bare blant bildene i det valgte filteret
**Og** én polite-region leser «3 av 8: <bildetekst>»
**Og** fokus blir på knappen kunden trykket

**Gitt** det første eller siste bildet
**Når** kunden blar forbi det
**Så** går lysboksen rundt til det siste eller første bildet

**Gitt** Playwright
**Når** testene kjører
**Så** blar de med piltastene og knappene og sjekker telleren og at filteret gjelder

### Story 4.5: Om oss

Som kunde som aldri har hørt om Dimmen,
vil jeg se hvem Andreas er og hva han kan,
slik at jeg stoler på at han kan ta bildene.

Dekker: FR-20, NFR-7, NFR-8, AR-12 (utvidet), AR-19, UX-DR23 (store tall, mosaikk og avslutningsbånd), UX-DR30, UX-DR33, UX-DR41.

**Akseptansekriterier:**

**Gitt** «Om» i menyen
**Når** kunden trykker
**Så** åpnes `/om-oss`, forhåndsgjengitt fra `content.json`, med sidetoppen, overskriften «Om Andreas» og egen tittel og beskrivelse
**Og** «Om» har `aria-current="page"`

**Gitt** profilen
**Når** den vises
**Så** står profilbildet i 4:5 og teksten i to kolonner fra 900 px
**Og** teksten har navnet, en kort presentasjon i første person og sertifikater og erfaring: over fire år som droneoperatør, A1/A3 og DJI Mini 4 Pro
**Og** mangler profilbildet i `content.json`, vises profilen uten bilde og uten plassholder

**Gitt** resten av siden
**Når** den vises
**Så** står tre store tall i kursiv serif, i tre kolonner fra 700 px, uten effektstatistikk og uten pris
**Og** en faktaliste om erfaring og utstyr, der de tekniske tallene om dronen kan stå
**Og** en mosaikk med fire bilder (16:10 og 1:1) og et avslutningsbånd med midtstilt `h2`, én linje tekst og en lenke til `/bestill`
**Og** lenken i avslutningsbåndet har ikke fyll, så «Bestill tjeneste» fortsatt er den eneste fylte knappen

**Gitt** innholdet
**Når** det kontrolleres
**Så** nevner siden ikke forsikring, sertifikatnummer, personopplysninger eller QR-kode
**Og** teksten er merket som utkast som Andreas godkjenner før lansering (Q-15)

**Gitt** Playwright
**Når** testene kjører
**Så** finner axe ingen alvorlige brudd på `/om-oss`
**Og** bare én fylt hovedknapp er synlig

## Epic 5: Andreas holder oversikt på adminsiden

Andreas logger inn, ser bestillinger og meldinger med nyeste først og e-poststatus, åpner hver av dem og sender e-posten på nytt når den har feilet. Epicen bygger på innloggingen, `create-admin` og `requireAdmin()` fra Story 1.1.

### Story 5.1: Logge inn og ut

Som Andreas,
vil jeg logge inn med e-post og passord på en side bare jeg kjenner til,
slik at ingen andre kan se kundenes opplysninger.

Dekker: FR-36 (bare admin), FR-38 (innlogging), NFR-4, AR-16, AR-17, AR-19, AR-20, AR-21, UX-DR34.

**Akseptansekriterier:**

**Gitt** `/admin/logg-inn`
**Når** siden åpnes
**Så** har den en egen enkel layout med de samme tokens, uten meny, bunnseksjon, bestillingsknapp eller droneovergang
**Og** siden har `noindex` og gjengis per forespørsel
**Og** ingen offentlig side lenker til `/admin`

**Gitt** innloggingsskjemaet
**Når** det vises
**Så** har det feltene e-post og passord med synlige etiketter, `autocomplete="username"` og `autocomplete="current-password"`, og knappen «Logg inn»
**Og** ingen lenke til registrering finnes, og registrering er slått av (`disableSignUp: true`)

**Gitt** riktig e-post og passord for admin laget med `npm run create-admin`
**Når** Andreas logger inn
**Så** settes øktcookien, og han kommer til `/admin`

**Gitt** feil e-post eller feil passord
**Når** noen prøver å logge inn
**Så** vises den samme meldingen i begge tilfeller, med teksten fra `messages.ts`, og fokus flyttes til meldingen
**Og** ingen økt lages

**Gitt** en besøkende uten økt
**Når** hen åpner `/admin` direkte
**Så** sender `proxy.ts` hen til `/admin/logg-inn`, fordi øktcookien mangler
**Og** `/admin` kaller i tillegg `requireAdmin()` først, så siden avviser også en ugyldig eller utløpt cookie
**Og** en innlogget bruker uten rollen `admin` får ikke tilgang

**Gitt** innlogget admin
**Når** Andreas trykker «Logg ut»
**Så** slettes økten, og han kommer til `/admin/logg-inn`

**Gitt** de offentlige sidene
**Når** en besøkende som ikke er admin bruker dem
**Så** settes ingen cookie

**Gitt** Playwright
**Når** testene kjører
**Så** sender `/admin` uten innlogging besøkende til `/admin/logg-inn`
**Og** innlogging med testadmin virker, og feil passord gir feilmeldingen
**Og** innloggingen kan gjøres bare med tastatur

### Story 5.2: Se bestillinger og meldinger

Som Andreas,
vil jeg se alle bestillinger og meldinger med nyeste først og om e-posten kom fram,
slik at ingen kunde blir glemt, selv om e-posten har feilet.

Dekker: FR-36, FR-38 (liste og detaljer), AR-4, AR-8, AR-9, AR-16, AR-18, UX-DR34.

**Akseptansekriterier:**

**Gitt** lesefunksjonene i `services/admin.ts`
**Når** de kalles
**Så** kaller hver av dem `requireAdmin()` først
**Og** uten admin-økt avvises kallet, og ingen opplysninger hentes

**Gitt** innlogget admin på `/admin`
**Når** siden vises
**Så** står bestillinger og meldinger i to lister med nyeste først
**Og** hver rad viser tidspunktet i Europe/Oslo, tjenesten eller «Melding», navnet og e-poststatus som tekst: «Venter», «Sendes», «Sendt» eller «Feilet»
**Og** statusen vises ikke bare med farge
**Og** rader med `pending` eller `failed`, og `sending` eldre enn 10 minutter, er merket «Ikke sendt», de samme som `npm run unsent` viser

**Gitt** en rad
**Når** Andreas åpner den
**Så** ser han alle feltene: for en bestilling tjeneste, pris, adresse, ønsket dato, navn, e-post og telefon, og for en melding navn, e-post og meldingen
**Og** e-post og telefon er lenker
**Og** raden åpnes som et `<details>`, så det trengs ingen nye adresser utenom de som AD-15 slår fast

**Gitt** en tom database
**Når** `/admin` vises
**Så** står «Ingen bestillinger ennå.» og «Ingen meldinger ennå.»

**Gitt** loggen
**Når** adminsiden brukes
**Så** skrives ingen personopplysninger til terminalen

**Gitt** testene
**Når** de kjører
**Så** dekker Vitest at lesefunksjonene avviser uten admin og sorterer med nyeste først
**Og** Playwright sender en bestilling, logger inn og finner den øverst i listen med status «Sendt»

### Story 5.3: Sende e-posten på nytt

Som Andreas,
vil jeg sende en e-post som feilet på nytt med ett trykk,
slik at jeg får bestillingen uten å måtte lete i en database.

Dekker: FR-38 (send på nytt), AR-6, AR-9, AR-14, AR-17, AR-26.

**Akseptansekriterier:**

**Gitt** en rad med `emailStatus` `failed` eller `pending`
**Når** adminsiden vises
**Så** har raden knappen «Send e-post på nytt»
**Og** rader med `sent` eller `sending` har ikke knappen

**Gitt** at Andreas trykker «Send e-post på nytt»
**Når** handlingen i `admin-actions.ts` kjører
**Så** kalles `requireAdmin()` før en eventuell `try`, og deretter `notifyOwner(kind, id)`
**Og** lykkes sendingen, blir statusen «Sendt», og «E-posten er sendt.» skrives i en statusregion
**Og** feiler den igjen, blir statusen «Feilet», og en feilmelding vises

**Gitt** at Andreas trykker to ganger raskt, eller to faner sender samtidig
**Når** handlingen kjører to ganger
**Så** sendes bare én e-post til Andreas, fordi `notifyOwner` tar raden med en betinget oppdatering
**Og** knappen viser «Sender …» med `aria-disabled="true"` mens den venter

**Gitt** kundens bekreftelse
**Når** e-posten sendes på nytt
**Så** får kunden ingen ny bekreftelse hvis hen allerede har fått en
**Og** var dette den første vellykkede sendingen, får kunden bekreftelsen nå, som AD-4 sier

**Gitt** et direkte kall til handlingen uten admin-økt
**Når** det kommer inn
**Så** avvises det, og ingenting sendes eller endres

**Gitt** testene
**Når** de kjører
**Så** dekker Vitest at to samtidige kall gir én e-post, at kall uten admin avvises, og at kunden ikke får to bekreftelser
**Og** Playwright lager en rad med `failed`, logger inn, sender på nytt og ser statusen «Sendt». Sendingen feiles med en egen testverdi i miljøet, for eksempel `EMAIL_FAIL_ONCE=1`, som bare settes i Playwright-oppsettet og ikke står i `.env.example` [forslag]

## Epic 6: Kunden forstår på noen sekunder hva Dimmen gjør, og prosjektet er klart til innlevering

Kari og Ola møter en ferdig forside med hovedbilde, tillitslinje, tjenesterader og bildeeksempler. Sensor kan starte og teste hele siden ved å følge README. Forsiden erstatter den enkle forsiden fra Story 1.2. Store tall, mosaikk, steg og avslutningsbånd er en egen story som kan kuttes. Siste story er innleveringssjekken.

### Story 6.1: Hovedbilde og tillitslinje

Som megler som åpner siden på mobil mellom to visninger,
vil jeg på noen sekunder se hva Dimmen gjør, hvor Dimmen tar oppdrag og hvordan jeg bestiller,
slik at jeg kan bestille med en gang.

Dekker: FR-1 (ferdig), FR-3, FR-13, FR-28 (navnebruk), NFR-1, NFR-3, NFR-7, NFR-8, AR-19, UX-DR9 (én fylt knapp på forsiden), UX-DR21, UX-DR41.

**Akseptansekriterier:**

**Gitt** forsiden
**Når** den åpnes
**Så** viser hovedbildet ett stillbilde av en bolig, lastet med prioritet og høyst 88 % av skjermhøyden
**Og** over bildet står eyebrow med nøytral tekst (for eksempel «Dronefoto av bolig, tomt og næringsbygg»), `h1` i to linjer (sans-serif og kursiv serif i `accent`), ingress, «Bestill tjeneste» og strekknappen «Se tjenestene» til `/tjenester`
**Og** husfilmen kommer i Epic 7, og forsiden virker fullt ut uten den

**Gitt** en mobilskjerm på 390 × 844 px
**Når** forsiden åpnes
**Så** ser kunden «Dimmen Dronefoto», en setning om at Dimmen tar bildene med egen drone og sender dem, og «Bestill tjeneste» uten å scrolle
**Og** ingen tekst sier at Dimmen leverer droner

**Gitt** tillitslinjen under knappene
**Når** den vises
**Så** står «Oslo, Asker, Drammen og Lillestrøm · Svar innen 24 timer · Bilder 1–3 dager etter opptak», med tekst fra `content.json` og punkter i `accent`
**Og** den har ingen stjerner, ingen kundeomtaler og ikke ordet «uforpliktende»

**Gitt** toningene i hovedbildet
**Når** de måles
**Så** er den samlede toningen bak tekstblokken minst 0,75 på alle brytepunkter
**Og** tekst, ingress og eyebrow har minst 4,5:1 kontrast mot den lyseste delen av bildet

**Gitt** at knappen i hovedbildet er synlig, med JavaScript
**Når** forsiden vises
**Så** er «Bestill tjeneste» i toppfeltet og den faste knappen nederst skjult, så bare én fylt hovedknapp synes
**Og** når kunden har scrollet forbi hovedbildet, vises den faste knappen igjen
**Og** uten JavaScript vises begge, fordi kravet om at bestillingsknappen alltid kan nås, går foran (FR-13)

**Gitt** navnebruken
**Når** forsiden og sidetitlene vises
**Så** står «Dimmen Dronefoto» i logoen, i sidetitlene og første gang på forsiden, og «Dimmen» etterpå

**Gitt** Playwright
**Når** testene kjører
**Så** sjekker de FR-1 på 390 × 844 og at bare én fylt hovedknapp er synlig før og etter scrolling forbi hovedbildet
**Og** axe finner ingen alvorlige brudd på forsiden

### Story 6.2: Tjenesterader og bildeeksempler på forsiden

Som privat boligselger som ikke kjenner bransjen,
vil jeg se hvilke tjenester som finnes og eksempler på bildene,
slik at jeg vet hvor jeg skal klikke videre.

Dekker: FR-2, NFR-1, NFR-8, AR-12 (bilder til forsiden), UX-DR22, UX-DR33, UX-DR41.

**Akseptansekriterier:**

**Gitt** forsiden under hovedbildet
**Når** kunden scroller
**Så** står en kort beskrivelse av selskapet og hva det gjør, uten «vi», fra `content.json`
**Og** forsiden har ingen priser og ingen presentasjon av Andreas

**Gitt** tjenesteradene
**Når** de vises
**Så** er hver av de fire radene en hel lenke til `/tjenester/<slug>`, med bilde, navn, kort beskrivelse og pil, men uten pris
**Og** bildet er 72 × 72 px, 56 × 56 px under 360 px og 112 × 84 px på PC
**Og** fra 900 px står radene i to kolonner, og raden brytes om ved 320 px uten vannrett scroll
**Og** ved pekeren over får raden `surface-hover` og løftes 2 px, men løftes ikke med `prefers-reduced-motion`

**Gitt** bildeeksemplene
**Når** de vises
**Så** står minst tre Galleri-bilder med tjenestenavn, valgt i `content.json`
**Og** en lenke går til `/galleri`
**Og** bildene har faste mål og lastes sent, så de ikke forsinker hovedbildet

**Gitt** teksten på forsiden
**Når** den legges inn
**Så** er den merket som utkast som Andreas godkjenner før lansering

**Gitt** Playwright
**Når** testene kjører
**Så** fører hver tjenesterad til riktig tjenesteside, og lenken til Galleriet virker

### Story 6.3: Store tall, mosaikk, steg og avslutningsbånd *(kan kuttes)*

Som kunde som vil vite mer før jeg bestiller,
vil jeg se kort hva jeg får og hvordan det foregår,
slik at jeg vet hva som skjer etter at jeg har trykket «Bestill tjeneste».

Dekker: FR-2 (veien fra bestilling til bilder), UX-DR9, UX-DR23, NFR-8.

**Akseptansekriterier:**

**Gitt** forsiden
**Når** kunden scroller videre
**Så** står tre store tall i kursiv serif, for eksempel «24 timer», «1–3 dager» og «Dine bilder», uten effektstatistikk og uten pris
**Og** en mosaikk med fire bilder: ett bredt og to små på mobil, ett stort og tre små på PC
**Og** tre steg med nummer («01»), tittel og tekst, for eksempel bestill, Andreas bekrefter tidspunktet, og bildene kommer som lenke på e-post
**Og** et avslutningsbånd med midtstilt `h2`, én linje tekst og «Bestill tjeneste»

**Gitt** avslutningsbåndet med JavaScript
**Når** knappen i båndet er synlig
**Så** er den faste knappen skjult, som ved hovedbildet, så bare én fylt hovedknapp synes

**Gitt** tekstene
**Når** de kontrolleres
**Så** bruker de ikke «vi», lover ikke mer enn FR-5 og FR-12 sier, og er merket som utkast

### Story 6.4: Innleveringssjekk

Som sensor,
vil jeg starte siden på min egen maskin ved å følge README og se at den holder kravene,
slik at jeg kan vurdere arbeidet uten hjelp fra gruppen.

Dekker: NFR-1, NFR-2, NFR-3, NFR-7, NFR-9, AR-25, AR-27, SM-1, SM-4.

**Akseptansekriterier:**

**Gitt** Playwright
**Når** testene kjører
**Så** finner axe ingen alvorlige brudd på noen offentlig side, på en tjenesteside, på 404-siden og på `/admin/logg-inn`
**Og** hver offentlig side har en unik tittel og beskrivelse
**Og** bare én fylt hovedknapp er synlig på hver side, og ingen på `/bestill`

**Gitt** Lighthouse på mobil mot `next build` og `next start`
**Når** ML kjører det for hånd på Forside og Galleri
**Så** er LCP høyst 2,5 s og CLS høyst 0,1
**Og** resultatet føres i README

**Gitt** en ren maskin, eller en ny mappe med en fersk klone og Node 24.15
**Når** ML følger bare README
**Så** virker `npm install`, `cp .env.example .env`, `npm run setup` og `npm run dev` uten Docker og uten kontoer
**Og** en bestilling kan sendes, e-posten finnes i `mail-out/`, og bestillingen vises på adminsiden etter innlogging med testadmin
**Og** README forklarer hvordan sensor finner admin-innloggingen, `mail-out/` og `npm run unsent`

**Gitt** nettleserne i NFR-2
**Når** røyktesten og bestillingen kjøres én gang i Chromium, Firefox og WebKit i Playwright
**Så** virker de i alle tre, og ML sjekker siden for hånd i Edge og Opera

**Gitt** repoet
**Når** det kontrolleres før innlevering
**Så** finnes ingen hemmeligheter, `.env`, database eller originalbilder i repoet eller historikken
**Og** CI er grønn på `main`

**Gitt** alt som venter på Andreas
**Når** innleveringen forberedes
**Så** finnes en liste over det han ennå ikke har godkjent: tekstene på Forside og Om oss, FAQ-svarene, lagringstiden i personvernerklæringen, ordlyden om bruksrett og samtykke til hvert Galleri-bilde

## Epic 7: Siden føles som å se boligen fra en drone *(Should)*

Kunden ser husfilmen på forsiden, flys mellom sidene av en drone, ser propellene snurre i logoen og landingslys ved bestillingsknappen. Alt slås av med «reduser bevegelse». Siden virker fullt ut uten denne epicen, som bygges bare hvis Epic 1–6 er ferdige 11. desember om kvelden. Hver story står på egen fot og kan kuttes for seg.

### Story 7.1: Husfilm i hovedbildet

Som kunde som åpner forsiden,
vil jeg se boligen fra flere vinkler, som fra en drone,
slik at jeg forstår med en gang hva slags bilder jeg får.

Dekker: FR-32, NFR-1, NFR-3, UX-DR21 (kontrast gjennom hele forløpet), UX-DR35, UX-DR40.

**Akseptansekriterier:**

**Gitt** hovedbildet på forsiden med JavaScript
**Når** siden er lastet
**Så** tones fire stillbilder av samme bolig over i hverandre hvert 6. sekund, med langsom zoom
**Og** det første bildet lastes med prioritet, og de tre andre lastes etter, så LCP ikke blir dårligere
**Og** ingen tekst kaller husfilmen video

**Gitt** pauseknappen
**Når** hovedbildet vises
**Så** er den rund, 48 px, øverst til høyre, med mørk bakgrunn (minst 0,8) og en kant med minst 3:1 kontrast
**Og** den står først i hovedbildet i DOM-en, har den faste etiketten «Pause bildeserien» og `aria-pressed`, og virker med tastatur
**Og** et trykk stopper husfilmen på bildet som vises, og et nytt trykk starter den igjen

**Gitt** at fanen ikke er synlig, eller at innstillingen for redusert bevegelse slås på mens siden er åpen
**Når** det skjer
**Så** stopper husfilmen

**Gitt** `prefers-reduced-motion` eller en nettleser uten JavaScript
**Når** forsiden vises
**Så** vises bare det første bildet, uten zoom og uten pauseknapp

**Gitt** kontrasten
**Når** den måles mot hvert av de fire bildene
**Så** har tekst, ingress og eyebrow minst 4,5:1 mot det lyseste bildet

**Gitt** Playwright
**Når** testene kjører
**Så** stopper pauseknappen husfilmen med tastatur, og med `reducedMotion: 'reduce'` finnes verken husfilm eller pauseknapp

### Story 7.2: Droneovergang mellom sidene

Som kunde som går fra side til side,
vil jeg se en drone som flyr meg dit,
slik at siden føles som å fly over boligen.

Dekker: FR-33, NFR-3, NFR-4, AR-18, AR-22, UX-DR36.

**Akseptansekriterier:**

**Gitt** et klikk på en intern lenke på en offentlig side
**Når** kunden klikker
**Så** toner skjermen over til `background`, og en drone på 120 px med propeller som snurrer flyr inn
**Og** siden byttes med ruteren etter 400 ms, og den nye siden vises ikke i et glimt
**Og** dronen flyr ut når bildene øverst er klare, senest 0,6 s etter byttet
**Og** overgangen er alltid borte senest 4 s etter klikket, også ved treg lasting

**Gitt** klikk med Ctrl, Cmd, Shift eller midtknappen, `target="_blank"`, nedlasting, anker på samme side, eksterne lenker eller sider under `/admin`
**Når** kunden klikker
**Så** virker lenken som vanlig, uten overgang

**Gitt** første innlasting av en side
**Når** den åpnes
**Så** vises ingen overgang

**Gitt** tilbake eller frem i nettleseren
**Når** kunden bruker dem
**Så** vises bare slutten av animasjonen

**Gitt** overgangen
**Når** den vises
**Så** har den `aria-hidden`, og `main` er `inert` så lenge sløret ligger
**Og** første tastetrykk eller fokusflytting fjerner sløret straks
**Og** komponenten bruker verken cookies, `localStorage` eller `sessionStorage`

**Gitt** `prefers-reduced-motion`
**Når** kunden klikker en intern lenke
**Så** byttes siden med en gang, uten overgang

**Gitt** Playwright
**Når** testene kjører
**Så** er overgangen borte innen 4 s, Ctrl-klikk og ankre gir ingen overgang, og med `reducedMotion: 'reduce'` byttes siden uten overgang

### Story 7.3: Drone i logoen og menyen

Som kunde,
vil jeg se små droner i logoen og menyen,
slik at siden føles levende og personlig.

Dekker: FR-34, NFR-3, UX-DR37.

**Akseptansekriterier:**

**Gitt** logoen
**Når** kunden holder pekeren over den eller holder fingeren på den
**Så** snurrer propellene
**Og** et kort trykk går til forsiden, mens et trykk over ca. 0,5 s bare snurrer, uten å åpne siden eller hurtigmenyen

**Gitt** menyen
**Når** en side er gjeldende
**Så** står en drone på 14 px foran menypunktet, i tillegg til streken og `aria-current="page"`
**Og** dronen har `aria-hidden`, så skjermlesere bare leser `aria-current`

**Gitt** `prefers-reduced-motion`
**Når** kunden holder pekeren over logoen
**Så** snurrer ikke propellene, og gjeldende side er fortsatt markert med strek og `aria-current`

### Story 7.4: Myke scrolleffekter

Som kunde som scroller nedover forsiden,
vil jeg at bildet og innholdet beveger seg rolig,
slik at siden føles som å sveve over boligen.

Dekker: FR-35, NFR-1, NFR-3, UX-DR38.

**Akseptansekriterier:**

**Gitt** forsiden med JavaScript
**Når** kunden scroller
**Så** beveger toppbildet seg litt saktere enn siden, bare med `transform`
**Og** seksjonene lenger ned glir 18 px opp og tones inn første gang de synes

**Gitt** en seksjon som ennå ikke er tonet inn
**Når** et element i den får fokus
**Så** vises seksjonen straks

**Gitt** en nettleser uten JavaScript, en eldre nettleser eller `prefers-reduced-motion`
**Når** siden vises
**Så** er alt innhold synlig uten effektene
**Og** med `prefers-reduced-motion` er det ingen innglidning, ingen løft ved pekeren og ingen myk scrolling

**Gitt** Lighthouse på mobil
**Når** ML måler forsiden etter storyen
**Så** er CLS fortsatt høyst 0,1 og LCP høyst 2,5 s

### Story 7.5: Landingslys ved bestillingsknappen

Som kunde som trykker «Bestill tjeneste»,
vil jeg se små lys tennes rundt knappen,
slik at jeg ser at trykket ble registrert.

Dekker: FR-37, NFR-3, UX-DR39.

**Akseptansekriterier:**

**Gitt** en «Bestill tjeneste»-knapp
**Når** kunden trykker
**Så** tennes små lys i `accent` rundt knappen, uten å blinke, og de er tent før siden byttes
**Og** de forlenger ikke ventetiden og dekker ikke tekst
**Og** de har `aria-hidden` og leses ikke opp

**Gitt** at kunden går tilbake til siden
**Når** siden vises igjen, også fra nettleserens hurtigbuffer (`pageshow`)
**Så** er lysene slukket

**Gitt** `prefers-reduced-motion`
**Når** kunden trykker
**Så** tennes lysene uten overgang

**Gitt** Playwright
**Når** testene kjører
**Så** er lysene slukket etter tilbake fra `/bestill`
