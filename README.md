# Dimmen Dronefoto

Nettside for Dimmen Dronefoto, et nytt, lite firma for dronefoto og -video, først og fremst av eiendom i Oslo og omegn. Siden skal la eiendomsmeglere og boligselgere se tjenester, priser og eksempler, og bestille.

Prosjektet er laget i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng). Gruppe G58 består av Mikolaj Liber.

## Skjermbilder

Tatt 13. desember 2026 av appen på `main`, med testdata.

| Forsiden | Galleri |
|---|---|
| ![Forsiden med overskrift og knappen «Bestill tjeneste»](.docs/skjermbilder/forside.jpg) | ![Galleriet med eiendomsbilder](.docs/skjermbilder/galleri.jpg) |

| Bestilling | Adminsiden |
|---|---|
| ![Bestillingsskjemaet ferdig utfylt](.docs/skjermbilder/bestilling.jpg) | ![Adminsiden med én testbestilling](.docs/skjermbilder/admin.jpg) |

## Kjøre appen

Du trenger **Node.js 24.15 eller nyere** (prosjektet bruker 24.19.0, se `.nvmrc`). Du trenger ikke Docker, kontoer eller nøkler. Databasen (PGlite) ligger i `data/`, og e-post skrives som filer til `mail-out/`.

```bash
npm install
cp .env.example .env
npm run setup
npm run dev
```

Åpne så <http://localhost:3000>.

- `npm install` viser noen advarsler om peer-avhengigheter fra ESLint-pakkene. De er ventet og ufarlige: `eslint-config-next` er ikke oppdatert for ESLint 10 ennå.
- `npm run setup` lager en tilfeldig `BETTER_AUTH_SECRET` i `.env`, kjører migrasjonene, lager admin-brukeren og installerer nettleseren til Playwright. Du kan kjøre den flere ganger.
- `.env.example` har bare testverdier. Kontaktopplysningene er ikke ekte.

## Prøv siden

Start appen som over, og gå gjennom stegene:

1. **Se siden** på <http://localhost:3000>: forsiden, Tjenester, Galleri, Om og Kontakt. Nederst på hver side ligger et kontaktskjema og ofte stilte spørsmål.
2. **Send en bestilling** med «Bestill tjeneste»: velg tjeneste, fyll ut de fem feltene og trykk «Send bestilling». Du får en bekreftelse på siden. Adminsiden er tom til du har sendt noe.
3. **Se e-postene** i mappen `mail-out/`. En bestilling gir to `.eml`-filer, én til Andreas og én til kunden. De kan åpnes i et e-postprogram eller et tekstredigeringsprogram. Ingen e-post blir sendt ut på nettet.
4. **Logg inn** på <http://localhost:3000/admin> med testadminen `admin@example.test` / `endre-dette-passordet`. Bestillingen din står øverst under «Bestillinger».
5. **Sjekk at ingen e-post venter:** stopp `npm run dev` (Ctrl+C) og kjør `npm run unsent`.

### Adminsiden

Etter 5 innloggingsforsøk uten å lykkes innen 15 minutter sperres innloggingen, også for riktig passord. Vent 15 minutter, eller start `npm run dev` på nytt. Antallet settes med `LOGIN_MAX_ATTEMPTS` i `.env`.

Adminsiden har to lister, **Bestillinger** og **Meldinger**, og «Logg ut» øverst. Rett under hver rad ligger knappene:

- **Merk som lest.**
- **Bekreft bestilling:** velge avtalt dato. Kunden får en e-post, som i testmodus havner i `mail-out/`.
- **Send e-post på nytt**, hvis sendingen til Andreas feilet eller ikke ble startet.

Trykk på en rad for å åpne den. Der ser Andreas alle opplysningene og kan:

- **Svar:** åpne e-postprogrammet med kundens adresse.
- Sette **saksstatus** (Ny, Kontaktet, Avtalt, Fullført, Avslått) og skrive et **internt notat** som kunden ikke ser. Meldinger fra kontaktskjemaet har bare notatet.

Admin-brukeren har e-posten og passordet som står i `ADMIN_EMAIL` og `ADMIN_PASSWORD` i `.env`. Admin lages bare første gang, så det hjelper ikke å endre `ADMIN_PASSWORD` senere: vil du bytte passordet til testadminen, sletter du `data/pglite` og kjører `npm run setup` på nytt. Sletting fjerner også bestillingene. Det går ikke an å registrere seg på siden.

### Andre kommandoer

| Kommando | Gjør |
|---|---|
| `npm run lint` | ESLint, også lagreglene (hva som kan importeres fra `src/server`) |
| `npm run format` / `npm run format:check` | Formaterer koden med Prettier / sjekker formateringen |
| `npm run typecheck` | Lager rutetypene og kjører `tsc --noEmit` |
| `npm test` | Vitest (database i minnet og falsk e-post, ingen nettverk) |
| `npm run build` og `npm start` | Bygger og starter produksjonsutgaven |
| `npm run test:e2e` | Playwright mot `next build` + `next start` på port 3100, med egen database i `data/e2e`. Kjør `npm run build` først |
| `npm run test:browsers` | Røyktesten og bestillingen i Chromium, Firefox og WebKit (se under) |
| `npm run db:generate` | Lager en ny migrasjon fra `src/server/db/schema.ts` |
| `npm run db:migrate` | Kjører migrasjonene |
| `npm run create-admin` | Lager admin-brukeren fra `.env` |
| `npm run images` | Gjør originalbildene klare for nett, uten GPS-data (se under) |
| `npm run delete-old` | Viser bestillinger og meldinger som er gamle nok til å slettes. `delete-old:confirm` sletter dem |
| `npm run unsent` | Viser bestillinger og meldinger der e-posten til Andreas ikke er sendt |

Stopp `npm run dev` før du kjører `build`, `setup`, `db:migrate`, `create-admin`, `unsent`, `delete-old` eller `delete-old:confirm`. Databasen kan bare brukes av én prosess om gangen. Den som åpner databasen, lager låsefila `data/pglite.lock` (mappa i `DATA_DIR` med `.lock` bak) med prosess-id-en sin. Kjører `npm run dev` allerede, stopper skriptet med meldingen «Databasen er i bruk av en annen prosess …». Låsefila fjernes når prosessen avslutter på vanlig måte. Blir prosessen drept eller terminalvinduet lukket, kan fila bli liggende. Som regel tar neste prosess den over av seg selv. Windows kan likevel gi prosess-id-en til et annet program, og da ser låsen ut som den er i bruk. Kommer meldingen selv om `npm run dev` ikke kjører, sletter du låsefila som meldingen sier.

### Bilder

Originalbildene legges i mappen `bilder-original/` i prosjektroten. Den står i `.gitignore`, så originalene havner aldri i repoet. Kjør så:

```bash
npm run images
```

Skriptet skalerer hvert bilde til høyst 2000 px på den lengste siden, snur det riktig vei, fjerner alle metadata (også GPS-posisjonen) og legger det i `public/bilder/`. Filnavnet gjøres om til små bokstaver uten mellomrom og æ, ø og å. Hvilke bilder som vises hvor, og den alternative teksten, står i `src/content/content.json`. `npm test` feiler hvis en fil i `public/bilder/` har GPS-data eller andre metadata, eller er for stor.

Du trenger ikke kjøre dette for å starte appen: bildene i `public/bilder/` ligger i repoet.

### Bestillinger som ikke ble sendt

En bestilling lagres alltid før e-posten til Andreas sendes. Feiler sendingen, står bestillingen med e-poststatus `failed`, og kunden kan prøve igjen. `npm run unsent` viser alt som venter: status `pending` eller `failed`, og `sending` som er eldre enn 10 minutter (for eksempel hvis serveren stoppet midt i sendingen). For hver rad vises type (bestilling eller melding), id, når den kom inn (norsk tid), tjeneste (`-` for meldinger) og status, eldste først. Navn, e-post, telefon og adresse vises aldri. Er alt sendt, skriver skriptet «Ingen bestillinger eller meldinger venter. Alle e-poster til Andreas er sendt.» Selve bestillingen leser Andreas på adminsiden.

### Slette gamle opplysninger

Personvernerklæringen lover at opplysningene slettes senest 12 måneder etter at oppdraget eller henvendelsen er avsluttet. Stopp `npm run dev`, og kjør:

```bash
npm run delete-old
npm run delete-old:confirm
```

Den første viser bare hva som kan slettes (type, id og tidspunkt, aldri personopplysninger). Den andre sletter radene for godt. Grensen er 11 måneder, så løftet holdes når kommandoen kjøres minst én gang i måneden. Siden databasen ikke lagrer når noe ble avsluttet, regnes tiden fra da henvendelsen kom inn, eller fra bekreftet oppdragsdato hvis den er senere. E-postene Andreas har fått, må slettes i e-postprogrammet, og filene i `mail-out/` (testmodus) slettes for hånd.

## Testing og kvalitet

GitHub Actions kjører ESLint, Prettier-sjekk, `tsc`, Vitest, `next build` og Playwright på hver pull request til `main`, og på `main` etter fletting.

Playwright sjekker blant annet at ingen offentlig side, 404-siden eller innloggingen har alvorlige tilgjengelighetsbrudd (axe), at hver offentlig side har egen tittel og beskrivelse, og at høyst én fylt knapp synes øverst og nederst på siden (`e2e/submission.spec.ts`).

```bash
npm run build
npm run test:e2e
```

### Nettlesere

`npm run test:e2e` bruker bare Chromium, som `npm run setup` installerer. De to andre motorene installeres for seg:

```bash
npx playwright install firefox webkit
npm run build
npm run test:browsers
```

På Linux bruker du `npx playwright install --with-deps chromium firefox webkit` som første kommando.

| Nettleser | Hvordan sjekket | Resultat |
|---|---|---|
| Chromium, Firefox, WebKit (motoren i Safari) | `npm run test:browsers`, Windows 11, 12. desember 2026 | Røyktesten og bestillingen virker i alle tre |
| Edge | For hånd, 12. desember 2026 | Siden virker som den skal |
| Opera og telefon | For hånd | Ikke sjekket. De automatiske testene kjører også i mobilbredde |

Playwright sin Firefox krasjer når axe kjøres på bekreftelsen etter en bestilling. Siden virker ellers som den skal der, så akkurat den axe-sjekken hoppes over i Firefox og kjøres i Chromium og WebKit.

### Ytelse (Lighthouse)

Kravet på mobil er LCP (tiden til det største innholdet vises) høyst 2,5 s og CLS (hvor mye siden hopper) høyst 0,1. Slik måles det:

1. Stopp `npm run dev`, og kjør `npm run build` og så `npm start`.
2. Åpne <http://localhost:3000> i et privat vindu i Chrome (da forstyrrer ikke utvidelser).
3. Trykk F12, velg fanen **Lighthouse**, velg **Mobile** og **Performance**, og trykk **Analyze page load**.
4. Gjør det samme på <http://localhost:3000/galleri>.

Serveren lager de nedskalerte bildene første gang de vises, så last siden én gang før du måler.

Målt for hånd 12. desember 2026, mot bygget kjørt lokalt:

| Side | LCP | CLS | Kravet |
|---|---|---|---|
| Forsiden | 3,0 s | 0,00 | LCP er ikke nådd |
| Galleri | 2,4 s | 0,00 | Nådd |

Forsiden målte 3,5 s før bildene ble levert som AVIF.

## Kjente mangler

- **Forsiden er for treg på mobil i Lighthouse:** LCP er 3,0 s, kravet er 2,5 s. På det simulerte mobilnettet deler hovedbildet båndbredden med JavaScript og bilder lenger ned.
- **Sletting skjer ikke av seg selv.** `npm run delete-old:confirm` må kjøres minst én gang i måneden (se [Slette gamle opplysninger](#slette-gamle-opplysninger)), og e-postene må slettes for hånd.
- **Siden er ikke publisert.** E-post skrives bare til filer. E-posttjeneste, vert og database i drift velges før lansering.
- **Grensen for innloggingsforsøk er enkel.** Den ligger i minnet og gjelder hele innloggingen, så andre kan stenge Andreas ute i 15 minutter.
- **Adminsiden viser alle rader på én side.** Med mange bestillinger blir den treg.
- **Eiendomsbildene er nedskalerte kopier** (1600 × 900), ikke originaler i full oppløsning.
- **Noe må avklares før lansering:** boligeierne har ikke gitt skriftlig samtykke til bildene, og personvernteksten mangler behandlingsgrunnlag og retten til å klage til Datatilsynet. Andreas godkjente tekstene, bildene og bevegelsene 13. desember. Se [det som venter på Andreas](.docs/venter-pa-andreas.md).

Tekniske notater fra utviklingen står i [deferred-work.md](.docs/implementation-artifacts/deferred-work.md). Noen av punktene der er løst senere.

## Endringer fra product brief

[Product briefen](.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/brief.md) ble skrevet 21. november. Dette er de største endringene siden da. Detaljene står i [PRD-en](.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md) og [tillegget](.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/addendum.md).

| Briefen | Levert | Hvorfor |
|---|---|---|
| Ren HTML, CSS og JavaScript | Next.js, TypeScript og database (PGlite) | Emnet krever både backend og frontend. Next.js ble valgt framfor Astro for å lære mest mulig |
| Ingen innlogging eller adminpanel | Adminside med innlogging | Bestillinger og meldinger lagres, så de ikke går tapt hvis e-posten feiler, og Andreas må kunne se dem (FR-38) |
| Sidene Om, Tjenester, Prosess, Galleri og Kontakt | Forside, Tjenester, Galleri, Om og Kontakt, i tillegg til tjenestesider, bestilling og personvern | Prosess-siden ble tatt ut etter svar fra Andreas (Q-5). Veien videre står i bekreftelsen og i FAQ-en |
| Animert «lysshow» | Mørk stil med husfilm, droneovergang og scrolleffekter | Den lyse retningen som lysshowet forutsatte, ble forkastet. Andreas sa det var greit å gå bort fra lysshowet |
| Boligfoto til fast pris, andre oppdrag «etter avtale» | Fire tjenester med fast pris: foto 2 000 kr, video 3 000 kr | Avgjort 29. november |
| Levering innen 2–3 dager | 1–3 dager etter at bildene er tatt | Svar fra Andreas (Q-2) |
| Vercel som utgangspunkt | Kjører lokalt, ikke publisert | Vert velges før lansering. Vercel Hobby tillater ikke kommersiell bruk (Q-7) |
| Klargjort for Instagram, Facebook og YouTube | Ikke bygd | Legges til etter innleveringen. Kontoene finnes ikke ennå (Story 2.5, FR-30) |

32 av 36 stories er bygd. Disse fire ble utsatt til etter innleveringen på grunn av fristen:

- **2.5** plass til lenker til sosiale medier
- **3.4** hurtiglenker til tjenestene
- **3.5** strukturerte data om tjenestene og prisene for søkemotorer
- **4.3** filtrering av galleriet etter tjeneste

## Planlegging

Arbeidet følger BMAD-metoden. Les dokumentene i denne rekkefølgen:

| Dokument | Innhold |
|---|---|
| [Product brief](.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/brief.md) | Utgangspunktet for prosjektet (merket som utkast). Se [endringer fra product brief](#endringer-fra-product-brief) |
| [Brainstorming](.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md) | Idéer og retning |
| [Research](.docs/planning-artifacts/research/) | Konkurrenter, regelverk, teknikk og brukerstemmer |
| [PRD](.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md) | Kravene til nettsiden |
| [Visuelt design](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md) | Farger, typografi og komponenter |
| [Brukeropplevelse](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md) | Sidestruktur, oppførsel, tilgjengelighet og brukerreiser |
| [Skisser](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/) | HTML-skisser. Last ned repoet og åpne filene i en nettleser |

## Prosess og bruk av KI

Koden og dokumentene er laget med Claude Code. ML bestemte hva som skulle bygges, prøvde siden og flettet pull requestene. Arbeidet gikk slik:

1. Planlegging med BMAD: brief, research, PRD, UX, arkitektur, epics og stories.
2. For de fleste storyene en spesifikasjon før koden, i [implementation-artifacts](.docs/implementation-artifacts/). Noen ble bygd rett fra `epics.md`.
3. Koding på egen gren, med en pull request til `main` per story eller epic.
4. Lint, formatering, typesjekk, tester og bygg i GitHub Actions.
5. Kodegjennomgang med en egen underagent for mange av storyene, men ikke alle.

Arbeidsøktene er logget i [`.logs/mikolaj/`](.logs/mikolaj/), de nyere med promptene ordrett. Åpne punkter er samlet i [`issues.md`](.logs/mikolaj/issues.md). Lista er ført fortløpende, så noen punkter som står åpne der, kan være løst senere.

### Eksempler på styring av KI

| Hva KI-en foreslo eller laget | Hva ML gjorde | Spor |
|---|---|---|
| Astro, fordi det var enklere | Valgte Next.js for å lære mer | [Logg](.logs/mikolaj/985-2026-11-29-18-48-00-arkitektur-hovedvalg.md) |
| Gul «Send melding»-knapp | Godtok den først, og omgjorde da den viste seg å skjule bestillingsknappen | [Logg](.logs/mikolaj/986-2026-11-29-18-21-00-ferdigstill-ux.md) |
| Å kutte flere stories og droneeffektene | Avviste, fordi design er viktig i prosjektet | [Logg](.logs/mikolaj/966-2026-12-11-15-19-56-ny-plan-mot-innlevering.md) |
| Både drone og strek under menyvalget, og landingslys ved bestillingsknappen | Beholdt bare dronen, og fikk lysene byttet ut med et svakt lys på knappen | [Logg](.logs/mikolaj/952-2026-12-13-17-07-33-story-7-3-og-7-5-drone-og-landingslys.md), [PR #40](https://github.com/IBE160-2026/G58-liber/pull/40) |

### Eksempler på feil i KI-generert kode

| Feil | Hvordan den ble funnet og rettet | Spor |
|---|---|---|
| En bestilling eller melding som ble endret etter at svaret forsvant, ble ikke sendt, selv om siden sa «sendt» | Kodegjennomgang, så en test som feilet, så rettelsen | [Logg](.logs/mikolaj/965-2026-12-11-15-42-58-story-2-2-til-2-4-kontakt.md), `1aba462`, `90f2426` |
| Grønne tester som ikke testet noe: en pristest ville godtatt «12 000 kr» der det skulle stå 2 000 kr | Kodegjennomgang av testene | [Logg](.logs/mikolaj/964-2026-12-11-16-20-53-story-3-1-til-3-3-tjenester.md) |
| Ingen virksom grense på innloggingsforsøk, selv om arkitekturen regnet med det | En test viste at riktig passord ble godtatt etter fem feil | [Logg](.logs/mikolaj/946-2026-12-13-20-18-37-grense-paa-innloggingsforsok.md), [PR #45](https://github.com/IBE160-2026/G58-liber/pull/45) |

## Mappestruktur

| Mappe | Innhold |
|---|---|
| `src/` | Koden: sider (`app/`), komponenter, innhold (`content/`) og serverkode (`server/`) |
| `e2e/` | Playwright-testene |
| `scripts/` | Oppsett, admin-bruker, bilder og `unsent` |
| `.docs/` | Planleggingsdokumenter for Dimmen Dronefoto |
| `.logs/` | Sesjonslogger |
| `_bmad/` og `.claude/` | BMAD-rammeverket og verktøyene KI-assistenten bruker |

## Bytte av prosjekt

Arbeidet startet med en bookingnettside for AURA SKIN Klinikk. 21. november 2026 ble prosjektet byttet til Dimmen Dronefoto. Materialet fra det tidligere prosjektet ble fjernet fra `main` 29. november. Det finnes fortsatt i git-historikken, under taggen `arkiv-aura`. Se [loggen fra byttet](.logs/mikolaj/990-2026-11-21-13-44-34-bytt-til-dimmen-dronefoto.md).
