---
name: 'Dimmen Dronefoto – nettside versjon 1'
type: architecture-spine
purpose: build-substrate
altitude: initiative
paradigm: 'lagdelt (layered) fullstack i ett Next.js-prosjekt'
scope: 'Hele versjon 1 av nettsiden: offentlige sider, bestilling, kontaktskjema og adminside. Leveres lokalt i IBE160; lansering senere.'
status: final
created: '2026-11-29'
updated: '2026-12-10'
binds: [FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-13, FR-14, FR-15, FR-16, FR-17, FR-18, FR-20, FR-21, FR-22, FR-23, FR-24, FR-25, FR-27, FR-28, FR-29, FR-30, FR-31, FR-32, FR-33, FR-34, FR-35, FR-36, FR-37, FR-38, NFR-1, NFR-2, NFR-3, NFR-4, NFR-5, NFR-6, NFR-7, NFR-9]
sources:
  - ../../prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - ../../prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - ../../ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md
  - ../../ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md
  - .memlog.md
companions: []
---

# Arkitektur – Dimmen Dronefoto

Dokumentet slår fast reglene som alle deler av koden må følge, slik at deler som bygges hver for seg, passer sammen. Hver regel (`AD-n`) har tre felt: **Binds** (hva den gjelder), **Prevents** (hvilken uenighet den hindrer) og **Rule** (selve regelen). Begrunnelser og alternativer som ble valgt bort, står i `.memlog.md`. FR-38 (adminside) er ny og føres inn i PRD-en. NFR-8 (tone) styres av tekstene, ikke av arkitekturen.

## Design Paradigm

**Lagdelt arkitektur** i ett Next.js-prosjekt. Hvert lag har sin egen mappe, og et lag får bare bruke lagene under seg. Unntakene står i AD-2.

| Lag | Mappe | Gjør | Side |
| --- | --- | --- | --- |
| Visning | `src/app`, `src/components` | Sider, komponenter, bevegelse | Frontend |
| Innhold | `src/content` | `content.json` og Zod-skjemaet for den | Delt (bare lesing) |
| Mottak | `src/server/actions` | Tar imot skjemaer og adminhandlinger, kontrollerer med Zod | Backend |
| Regler | `src/server/services` | Lagre, sende, e-poststatus, lister til admin | Backend |
| Infrastruktur | `src/server/db`, `src/server/email`, `src/server/auth`, `src/server/config.ts` | Database, e-post, innlogging, miljøverdier | Backend |

```mermaid
flowchart TD
  V["Visning<br/>src/app, src/components"] --> A["Mottak<br/>src/server/actions"]
  V --> C["Innhold<br/>src/content"]
  V -. "bare Server Components, AD-2" .-> AU["Innlogging<br/>src/server/auth"]
  V -. "bare getPublicContact" .-> CFG["Miljøverdier<br/>src/server/config.ts"]
  A --> S["Regler<br/>src/server/services"]
  A --> AU
  S --> DB["Database<br/>src/server/db"]
  S --> E["E-post<br/>src/server/email"]
  S --> AU
  S --> C
  DB --> CFG
  E --> CFG
  AU --> DB
  AU --> CFG
```

## Invariants & Rules

### AD-1 — Ett Next.js-prosjekt for frontend og backend [ADOPTED]

- **Binds:** all kode, NFR-5
- **Prevents:** at frontend og backend bygges som to prosjekter med hver sin oppstart og publisering.
- **Rule:** All kode ligger i ett Next.js 16-prosjekt med App Router og TypeScript, opprettet med `npx create-next-app@16.5.0 . --ts --eslint --app --src-dir --no-tailwind --no-cache-components --import-alias "@/*" --use-npm --no-agent-feedback`. Cache Components og Tailwind er av. Backendlogikk kjører som Server Functions (`'use server'`) i `src/server/actions`. Egne API-ruter brukes bare der et bibliotek krever det (Better Auth).

### AD-2 — Lagene og retningen på avhengighetene [ADOPTED]

- **Binds:** all kode
- **Prevents:** at skjema, regler og lagring blandes, og at serverkode eller hemmeligheter havner i nettleseren.
- **Rule:** Importer går bare nedover, som i diagrammet. Client Components (`'use client'`) importerer fra `src/server` bare Server Functions i `src/server/actions`. Server Components i `src/app` får i tillegg importere `requireAdmin` og `auth` fra `src/server/auth`, `getPublicContact` fra `src/server/config.ts`, lesefunksjonene i `src/server/services/admin.ts` og systemtekstene i `src/server/messages.ts` (lagt til 2026-12-10 i Story 1.1, ML). Ingenting annet er unntatt. Alle filer i `src/server` har `import 'server-only'`, med tre unntak: `db/schema.ts` og `auth/config.ts`, som leses av verktøy, og `actions`-filene, der `'use server'` står først. Vitest peker `server-only` til en tom modul, og skript kjøres med `tsx --conditions=react-server`. ESLint (`no-restricted-imports`) håndhever grensene. `services` bruker ikke Next.js-funksjoner, så reglene kan testes uten nettleser.

### AD-3 — Én database, bare via Drizzle fra serveren [ADOPTED]

- **Binds:** FR-36, FR-38, NFR-9
- **Prevents:** ulike databaser eller tilgangsmåter lokalt, i tester og ved lansering, og at to prosesser ødelegger den lokale databasen.
- **Rule:** All datalagring går gjennom Drizzle (låst til 0.45.4 og drizzle-kit 0.31.11, ikke v1) i `src/server/db`, med PostgreSQL-dialekt og `casing: 'snake_case'` både i klienten og i `drizzle.config.ts`. Lokalt brukes PGlite i `DATA_DIR` (standard `data/pglite`, utenfor Git), og det finnes én instans per prosess, lagret på `globalThis`. Vitest bruker PGlite i minnet med de samme migrasjonene. Playwright bruker en egen datamappe. Skript som bruker databasen, kjøres bare når dev-serveren er stoppet. Ved lansering byttes bare tilkoblingen i `src/server/db/client.ts` til PostgreSQL hos Supabase. Tabeller endres bare med migrasjoner fra `drizzle-kit`.

### AD-4 — Lagre først, så sende, med e-poststatus [ADOPTED]

- **Binds:** FR-10, FR-11, FR-12, FR-22, FR-36, FR-38
- **Prevents:** at bestilling, kontaktskjema og «send på nytt» håndterer sending ulikt, at noe sendes to ganger, og at en bestilling går tapt eller blir usynlig.
- **Rule:** Bestillinger og meldinger følger samme løp: (1) lagre med `emailStatus = 'pending'`, (2) send e-post til Andreas, (3) sett `emailStatus` til `'sent'` eller `'failed'`, (4) send bekreftelse til kunden, bare ved første vellykkede sending. Steg 2 og 3 ligger i én funksjon, `notifyOwner(kind, id)` i `src/server/services/notify.ts`. Den er den eneste som endrer `emailStatus`, og den tar raden med en betinget oppdatering (`pending` eller `failed` → `sending`) før den sender. Kunden får bekreftelse bare når steg 1 og 2 har lyktes, og svikter bare steg 4, vises bekreftelsen likevel. Statusene er `pending`, `sending`, `sent` og `failed` (`pgEnum`). `npm run unsent` og adminsiden viser `pending`, `failed` og `sending` som er eldre enn 10 minutter.

### AD-5 — E-post bak ett grensesnitt, testmodus som standard [ADOPTED]

- **Binds:** FR-11, FR-12, FR-22, NFR-9
- **Prevents:** at e-postlogikk spres i koden, og at sensor trenger våre nøkler.
- **Rule:** `src/server/email` har ett grensesnitt (`EmailSender`) og to utgaver: testmodus, som skriver hver e-post som en `.eml`-fil i `mail-out/` (utenfor Git) og en kort linje i terminalen, og en ekte tjeneste som legges til ved lansering. `EMAIL_MODE` velger utgave, og standard er `file`. E-posttekstene ligger i `src/server/messages.ts`. Testene bruker en falsk utgave som kan få beskjed om å feile.

### AD-6 — Innholdet står i én kontrollert innholdsfil [ADOPTED]

- **Binds:** FR-2 til FR-7, FR-16, FR-18, FR-20, FR-23, FR-24, FR-29, FR-30, FR-31
- **Prevents:** at sider leser innhold på ulike måter, at samme pris står flere steder, og at feil i innholdet gir ødelagte sider uten varsel.
- **Rule:** Tekst, priser, tjenester, FAQ, bildelister med alternativ tekst, personvernerklæringen og lenker til sosiale medier står i `src/content/content.json`. Fila leses bare gjennom `src/content/index.ts`, som kontrollerer den mot Zod-skjemaet i `src/content/schema.ts` og stopper med en tydelig feilmelding hvis den er ugyldig. Ingen komponent skriver slik tekst eller en pris direkte i koden. Systemtekster (feilmeldinger, e-postmaler, adminsiden) står på norsk i `src/server/messages.ts`. Hver tjeneste har en fast nøkkel (`slug`), som brukes i adresser, skjemaer og databasen.

### AD-7 — Kontaktopplysninger og mottaker fra miljøverdier [ADOPTED]

- **Binds:** FR-11, FR-21, FR-22, NFR-9
- **Prevents:** at visningen og mottakeren av bestillinger spriker, og at koden avhenger av ekte data.
- **Rule:** Andreas' e-post og telefon står i `CONTACT_EMAIL` og `CONTACT_PHONE` og leses bare i `src/server/config.ts`. Sidene får dem gjennom `getPublicContact()`. Den samme `CONTACT_EMAIL` vises på siden og er mottaker for bestillinger og meldinger. De offentlige sidene lages ved bygging, så en endret verdi krever ny bygging. Repoet og `.env.example` har bare testverdier, og de ekte verdiene settes ved lansering.

### AD-8 — Alle skjemaer kontrolleres på serveren, med felles spamvern [ADOPTED]

- **Binds:** FR-8, FR-9, FR-14, FR-22
- **Prevents:** at bestilling og kontaktskjema kontrollerer, stopper søppelpost og hindrer dobbel innsending på hver sin måte.
- **Rule:** Hvert skjema sendes til en Server Function som kontrollerer alle felt med Zod-skjemaene i `src/server/actions/schemas.ts`, og svarer med `ActionResult` fra `src/server/actions/result.ts`. Kontrollen i nettleseren bruker bare HTML-attributter (`required`, `type`, `min`). Begge skjemaene bruker `src/server/actions/spam.ts` og komponenten `<SpamFields />`: honeypot-feltet `website`, og `startedAt` satt i nettleseren. En innsending som kommer raskere enn `SPAM_MIN_MS` (standard 3000, 0 i Playwright), eller som har fylt ut `website`, lagres og sendes ikke, og gir `error: 'SPAM'`, som vises som en vanlig feil med en annen kontaktvei. Hvert skjema har en `submissionId` (UUID laget i nettleseren) med unik indeks i databasen. En ny innsending med samme id lagres ikke på nytt, men kaller `notifyOwner` igjen. Uten JavaScript faller tidssjekken og id-en bort, mens honeypot-feltet fortsatt virker. Prisen slås opp på serveren fra `slug`, aldri fra skjemaet. Ingen tredjepartstjeneste for spamvern eller captcha.

### AD-9 — Adminside med Better Auth og tilgangskontroll overalt [ADOPTED]

- **Binds:** FR-38
- **Prevents:** egenlaget passord- og øktlogikk, og at tilgang bare kontrolleres ett sted.
- **Rule:** Innloggingen bruker Better Auth med e-post og passord og admin-pluginen, og tabellene ligger i samme database via Drizzle-adapteren. Oppsettet står i `src/server/auth/config.ts`, med `disableSignUp: true` og `nextCookies()` som siste plugin. Rutefila er `src/app/api/auth/[...all]/route.ts`. `npm run create-admin` lager admin med `auth.api.createUser` og `role: 'admin'`, med e-post og passord fra miljøverdier. `requireAdmin()` sjekker at økten finnes og at `role` er `admin`. Den kalles først i hver adminside, i hver adminhandling og i hver lesefunksjon i `services/admin.ts`. `src/proxy.ts` kan sende ikke-innloggede til `/admin/logg-inn`, men er aldri den eneste kontrollen. «Send e-post på nytt» kaller `notifyOwner` (AD-4). Viser fundament-storyen (AD-17) at Better Auth ikke virker med PGlite, byttes det til egen innlogging med `iron-session`, og `requireAdmin()` beholder samme navn og oppførsel.

### AD-10 — Ingen lagring i nettleseren for besøkende [ADOPTED]

- **Binds:** NFR-4, FR-14, FR-24, FR-33
- **Prevents:** at én komponent tar i bruk cookies eller nettleserlagring som krever samtykke.
- **Rule:** De offentlige sidene setter ingen cookies og bruker verken `localStorage` eller `sessionStorage`. Det eneste unntaket er Better Auths øktcookie for innlogget admin, og personvernerklæringen nevner den. Ingen analyseverktøy, innebygde kart eller videoer eller andre skript fra tredjeparter. Personopplysninger fra skjemaene skrives ikke til loggen.

### AD-11 — Kjører og testes uten våre kontoer, ingen hemmeligheter i Git [ADOPTED]

- **Binds:** NFR-9, all kode
- **Prevents:** at sensor ikke får startet appen, og at nøkler havner i det offentlige repoet.
- **Rule:** Med Node 24.15 eller nyere er `npm install`, `cp .env.example .env`, `npm run setup` (migrasjoner, admin og nettlesere til Playwright) og `npm run dev` nok til å starte appen på en ren maskin, uten Docker og uten eksterne kontoer. `package.json` har `engines.node >= 24.15`, og repoet har en `.nvmrc`. Alle miljøverdier leses og kontrolleres med Zod i `src/server/config.ts`, ingen andre steder. Det eneste unntaket er verdiene Better Auth leser selv (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`). `.env.example` lister alle verdiene med trygge testverdier. `.env`, `data/`, `mail-out/` og originalbilder er i `.gitignore`.

### AD-12 — Testing med Vitest og Playwright [ADOPTED]

- **Binds:** NFR-3, NFR-9, testbare konsekvenser i FR-9 til FR-14, FR-22, FR-29, FR-36, FR-38
- **Prevents:** at logikken bare testes for hånd, og at ingen prøver hele løpet i en nettleser.
- **Rule:** Vitest tester reglene i AD-4 (også e-postfeil og samtidig «send på nytt»), Zod-skjemaene, spamsjekken, dobbel innsending, innholdsfila, at bildene mangler GPS-data og at `requireAdmin` avviser. Testene bruker PGlite i minnet og falsk e-post, og `services` får database og e-post som parameter (`deps`), laget med `createTestDeps()`. Playwright kjører mot `next build` + `next start` og tester minst bestilling fra start til slutt, kontaktskjemaet, at adminsiden avviser den som ikke er innlogget, og at skjemaene kan brukes med tastatur. Ingen test bruker nettverk eller ekte kontoer. Testene ligger ved siden av koden (`*.test.ts`), og Playwright-testene ligger i `e2e/`.

### AD-13 — Én gren og én PR per epic, med automatisk kontroll [ADOPTED]

- **Binds:** all bygging
- **Prevents:** at endringer går rett i `main` uten kontroll, og at sporet fra oppgave til kode mangler.
- **Rule:** Hver epic har et GitHub-issue, en gren (`epic/<nr>-<kort-navn>`) og en PR som viser til issuet. Hver story får minst én egen commit på grenen. GitHub Actions kjører ESLint, Prettier-sjekk, `tsc --noEmit`, Vitest og `next build` på hver PR, og Playwright når det er satt opp. ML fletter selv når kontrollen er grønn. Ingen commits går rett i `main`.
- **Endret 2026-12-11:** Før var det ett issue, én gren og én PR per story. Epic 1 og Story 2.1 ble bygget slik. Fra Story 2.2 samles en epic i én PR, fordi fristen er knapp. Sporet fra oppgave til kode beholdes med egne commits per story.

### AD-14 — Offentlige sider lages ved bygging og virker uten JavaScript

- **Binds:** NFR-1, NFR-2, NFR-7, FR-1, FR-15
- **Prevents:** at noen sider gjengis per forespørsel uten grunn, at innhold forsvinner uten JavaScript, og at ytelsesmålet glipper.
- **Rule:** De offentlige sidene er Server Components som forhåndsgjengis fra `content.json`. `'use client'` brukes bare til meny, lysboks, galleri-filter, skjemaenes tilstand og bevegelse. Tekst, meny, FAQ og tjenester kan leses uten JavaScript. Skjemaene bruker `<form action>`, så de kan sendes også uten JavaScript. Ingen nettfonter, heller ikke `next/font/google`. Hovedbildet lastes med prioritet. Hver side har egen tittel og beskrivelse fra `content.json` (`generateMetadata`). `/bestill` leser `?service=` og er den eneste offentlige siden som gjengis per forespørsel.

### AD-15 — Faste adresser

- **Binds:** FR-6, FR-13, FR-17, FR-31, FR-38
- **Prevents:** at lenker fra Forside, Tjenester, tjenestesidene og Galleri peker til adresser eller parametre som ikke finnes.
- **Rule:** Adressene er `/`, `/tjenester`, `/tjenester/[slug]`, `/galleri`, `/om-oss`, `/kontakt`, `/bestill`, `/personvern`, `/admin` og `/admin/logg-inn`, pluss en egen 404-side. Slugene står i `content.json` (`boligfoto`, `video`, `tomt-naeringsbygg`, `annet-dronefoto`). `/bestill?service=<slug>` forhåndsvelger tjenesten. Mangler verdien eller er den ukjent, er `boligfoto` valgt. `/galleri?kategori=<slug>` filtrerer. Bestillingsknappen som følger med (FR-13), vises ikke på `/bestill` eller under `/admin`.

### AD-16 — Droneovergangen gjelder bare navigasjon inne på siden

- **Binds:** FR-33, FR-37, NFR-1, NFR-3
- **Prevents:** at overgangen dekker første innlasting, blir hengende eller bryter vanlige lenker.
- **Rule:** Én komponent i rot-layouten fanger klikk på interne lenker, viser overgangen og bytter side med ruteren etter 200 ms (ML 2026-12-12, før 0,4 s). Den nye siden vises under overgangen, som alltid er borte senest 4 s etter klikket. Overgangen vises aldri ved første innlasting, og ikke ved klikk med Ctrl, Cmd, Shift eller midtknapp, ved `target="_blank"`, nedlasting, anker eller eksterne lenker. Den brukes heller ikke under `/admin`. Ved tilbake og frem vises bare slutten av animasjonen, uten ventetid. Med `prefers-reduced-motion` byttes siden med en gang. Overgangen bruker ingen lagring (AD-10) og har `aria-hidden`. Landingslysene (FR-37) forlenger ikke ventetiden.

### AD-17 — Fundament-story først, deretter én migrasjon per PR

- **Binds:** all bygging, AD-2 til AD-9
- **Prevents:** at to stories lager hver sin versjon av delte filer, og at migrasjoner fra to grener kolliderer.
- **Rule:** Den første storyen setter opp prosjektet (AD-1) og prøver at PGlite virker i `next dev` og `next build` (`serverExternalPackages`) og at Better Auth kan logge inn mot PGlite. Utfallet føres i memloggen. Den samme storyen lager alle delte filer: `db/schema.ts` med alle tabellene og første migrasjon, `config.ts`, `result.ts`, `schemas.ts`, `spam.ts` med `<SpamFields />`, `notify.ts`, `EmailSender`, `requireAdmin`, `content/schema.ts` og CI. Andre stories starter først når den er flettet. En PR har høyst én ny migrasjon. Har `main` fått en ny migrasjon i mellomtiden, slettes grenens migrasjon og lages på nytt etter rebase.

### AD-18 — Bilder skaleres og renses før de legges ut

- **Binds:** FR-15, FR-16, FR-18, NFR-1, NFR-3
- **Prevents:** at bilder med GPS-posisjon eller i full størrelse havner på siden.
- **Rule:** Originalbilder legges aldri i repoet. `npm run images` skalerer bildene og fjerner metadata med `sharp`, og legger dem i `public/bilder/`. En Vitest-test kontrollerer at ingen fil i `public/bilder/` har GPS-data. Bildene vises med `next/image`, med faste mål og alternativ tekst fra `content.json`.

## Consistency Conventions

| Område | Regel |
| --- | --- |
| Språk | Kode, filnavn, tabeller og variabler på engelsk. Alt brukeren ser, på norsk (NFR-6). Adressene på norsk (AD-15), men parameteren `service` beholdes slik EXPERIENCE bruker den. |
| Navn | Komponenter i `PascalCase`, filer i `kebab-case`, tabeller og kolonner i `snake_case` i databasen og `camelCase` i TypeScript. |
| Skjemafelt | Faste navn overalt (HTML, Zod, database, e-post): `service`, `address`, `desiredDate`, `name`, `email`, `phone`, `message`, `website`, `startedAt`, `submissionId`. |
| ID-er og tid | Primærnøkler er UUID. Tidspunkter lagres som `timestamptz` i UTC og vises i Europe/Oslo. Ønsket dato lagres som `date`, og «i dag» regnes i Europe/Oslo. |
| Beløp | Priser er hele kroner som tall (`2000`). Formatering skjer bare ved visning. En bestilling lagrer `slug` og prisen slik den var. |
| Svar fra Server Functions | `ActionResult`: `{ ok: true, sentAt }` eller `{ ok: false, error, fieldErrors?, values? }`. `error` er `VALIDATION`, `SPAM`, `SEND_FAILED` eller `UNAUTHORIZED`. `fieldErrors` gir én norsk melding per feltnavn, og `values` sender innholdet tilbake til skjemaet. Unntak sendes aldri til nettleseren. |
| Skjemaer og tilgjengelighet | Begge skjemaene bruker samme skjemakomponent. Den har tomme status- og feilområder fra start, setter `aria-invalid` og `aria-describedby` fra `fieldErrors`, flytter fokus til første ugyldige felt og bruker `aria-disabled` under sending (NFR-3, EXPERIENCE «Statusmeldinger»). |
| Feil og logging | Serverfeil logges med `console.error` og en kort kode (for eksempel `EMAIL_SEND_FAILED`) og id, uten personopplysninger. |
| Bevegelse | All bevegelse følger `prefers-reduced-motion`. Bevegelse som går av seg selv i mer enn 5 s, har en pauseknapp (FR-32 til FR-35, FR-37). |
| Farger og mål | Bare tokens fra `DESIGN.md`, som CSS-variabler i vanlig CSS eller CSS Modules. Ingen fargeverdier direkte i komponentene. |
| Sideramme | Offentlige sider deler én layout (meny, bunnseksjon med kontaktskjema, `lang="nb"`, hopp-lenke). `/admin` har sin egen enkle layout uten bunnseksjon, bestillingsknapp eller overgang. |

## Stack

| Name | Version |
| --- | --- |
| Node.js | ≥ 24.15 (lokalt 24.19.0) |
| Next.js (App Router, Turbopack) | 16.5.0 |
| React | 19.3.1 |
| TypeScript | 5.9.3 (fra startmalen) |
| @types/node | 24.19.4 |
| Zod | 4.6.7 |
| Drizzle ORM | 0.45.4 (eksakt) |
| drizzle-kit | 0.31.11 (eksakt) |
| PGlite (`@electric-sql/pglite`) | 0.6.1 |
| Better Auth | 1.7.29 |
| sharp | 0.35.6 (følger med Next.js) |
| tsx | 4.23.15 |
| Vitest | 5.1.2 |
| jsdom | 31.0.1 |
| @vitejs/plugin-react | 6.3.1 |
| @testing-library/react | 16.3.3 |
| Playwright (`@playwright/test`) | 1.65.2 |
| ESLint | 10.16.0 |
| eslint-config-next | 16.5.0 |
| eslint-config-prettier | 10.1.9 |
| Prettier | 3.10.2 |

## Structural Seed

```text
src/
  proxy.ts              # sender ikke-innloggede fra /admin til /admin/logg-inn
  app/                  # offentlige sider, /admin, api/auth/[...all]/route.ts
  components/           # meny, skjema, SpamFields, galleri, droneovergang
  content/              # content.json, schema.ts, index.ts
  server/
    actions/            # Server Functions, schemas.ts, result.ts, spam.ts
    services/           # booking.ts, contact.ts, notify.ts, admin.ts
    db/                 # schema.ts, client.ts, migrations/
    email/              # EmailSender, file-sender.ts
    auth/               # config.ts (Better Auth), index.ts (requireAdmin)
    config.ts           # miljøverdier, kontrollert med Zod
    messages.ts         # systemtekster og e-postmaler
scripts/                # setup.ts, create-admin.ts, unsent.ts, images.ts
e2e/                    # Playwright-tester
public/bilder/          # skalerte bilder uten metadata
data/  mail-out/        # lokalt, utenfor Git
```

```mermaid
erDiagram
  BOOKING {
    uuid id
    uuid submission_id
    text service_slug
    int price_nok
    text address
    date desired_date
    text name
    text email
    text phone
    email_status email_status
    timestamptz created_at
  }
  CONTACT_MESSAGE {
    uuid id
    uuid submission_id
    text name
    text email
    text message
    email_status email_status
    timestamptz created_at
  }
  USER ||--o{ SESSION : "har"
  USER ||--o{ ACCOUNT : "har"
```

`USER`, `SESSION` og `ACCOUNT` lages av Better Auth, og admin-pluginen legger til `role` på `USER`. `submission_id` har unik indeks i begge tabellene.

```mermaid
flowchart LR
  subgraph Lokalt["Innlevering (nå)"]
    DEV["npm run dev"] --> PGL[("PGlite i data/")]
    DEV --> FIL["E-post til mail-out/"]
  end
  subgraph CI["GitHub Actions (hver PR)"]
    LINT["ESLint, Prettier, tsc"] --> UNIT["Vitest"] --> BUILD["next build"] --> E2E["Playwright"]
  end
  subgraph Lansering["Lansering (senere)"]
    HOST["Hosting med Node-server (Q-7)"] --> SUPA[("PostgreSQL hos Supabase")]
    HOST --> MAIL["E-posttjeneste (Q-10)"]
  end
```

## Capability → Architecture Map

| Område | Ligger i | Styres av |
| --- | --- | --- |
| Forside, Tjenester, tjenestesider, Galleri, Om oss, FAQ (FR-1 til FR-7, FR-15 til FR-17, FR-20, FR-23, FR-31) | `src/app`, `src/components` | AD-2, AD-6, AD-14, AD-15 |
| Bilder (FR-18) | `scripts/images.ts`, `public/bilder/` | AD-18 |
| Bestillingsskjema og bekreftelse (FR-8 til FR-13) | `src/app/bestill`, `src/server/actions`, `src/server/services/booking.ts` | AD-4, AD-5, AD-8, AD-15 |
| Spamvern (FR-14) | `src/server/actions/spam.ts`, `<SpamFields />` | AD-8, AD-10 |
| Lagring (FR-36) | `src/server/services`, `src/server/db` | AD-3, AD-4 |
| Kontakt og kontaktskjema (FR-21, FR-22) | `src/app/kontakt`, `src/server/services/contact.ts` | AD-4, AD-7, AD-8 |
| Personvernerklæring (FR-24) | `src/app/personvern`, `content.json` | AD-6, AD-10 |
| Utseende, logo, kreditering (FR-25, FR-27, FR-28) | `src/components`, CSS-variabler | DESIGN.md, konvensjonene |
| Bevegelse (FR-32 til FR-35, FR-37) | `src/components` | AD-16, konvensjonene |
| Sosiale medier (FR-30) | `content.json` | AD-6 |
| Adminside (FR-38) | `src/app/admin`, `src/server/services/admin.ts`, `src/server/auth` | AD-4, AD-9 |
| Lokal kjøring og testing (NFR-9) | `src/server/config.ts`, `.env.example`, `scripts/setup.ts`, `e2e/` | AD-11, AD-12, AD-17 |

## Deferred

| Utsatt | Hvorfor det kan vente | Tas opp når |
| --- | --- | --- |
| Hosting og domene (Q-7) | Leveransen kjører lokalt. Verten må kunne kjøre en Node-server (NFR-5). | Før lansering |
| Ekte e-posttjeneste (Q-10) | Testmodus dekker innleveringen. En ny utgave av `EmailSender` er alt som trengs. | Før lansering, eller hvis ML vil teste ekte levering |
| Supabase: pause på gratisplanen, databehandleravtale, EU-region, Data API av og RLS på | Gjelder bare drift. | Før ekte kundedata lagres |
| Lagringstid, innsyn og sletting | Bare testdata lagres før lansering. Personvernerklæringen i `content.json` har et felt for lagringstiden, som avtales med Andreas. | Før lansering |
| Status for kundens bekreftelses-e-post | Logges ved feil. Ingen lagret status i versjon 1. | Hvis Andreas trenger det |
| Samtykke for boligbildene (Q-4) | Påvirker innholdet, ikke koden. Bildene i repoet er skalerte kopier uten GPS-data (kontrollert 2026-12-06). | Før lansering |
| Andreas redigerer innholdet selv (Q-9) | ML redigerer `content.json` i versjon 1. | Etter prosjektet |
| Strukturert data (FR-7, Should) | `content.json` har dataene. Markeringen kan legges til uten nye regler. | Hvis det er tid |
| Felles teller for innloggingsforsøk på tvers av servere og per IP | Standarden i Better Auth gjelder ikke Server Function-veien (funnet i Story 5.1). Egen grense i minnet siden 2026-12-13. | Før lansering |
| Ekte video i hero | Husfilmen er stillbilder i CSS. | Hvis Andreas leverer et klipp |
