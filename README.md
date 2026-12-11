# Dimmen Dronefoto

Nettside for Dimmen Dronefoto, et nytt, lite firma for dronefoto og -video, først og fremst av eiendom i Oslo og omegn. Siden skal la eiendomsmeglere og boligselgere se tjenester, priser og eksempler, og bestille.

Prosjektet er laget i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng). Gruppe G58 består av Mikolaj Liber.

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

### Adminsiden

Admin-brukeren har e-posten og passordet som står i `ADMIN_EMAIL` og `ADMIN_PASSWORD` i `.env` (testverdier: `admin@example.test` / `endre-dette-passordet`). Admin lages bare første gang, så det hjelper ikke å endre `ADMIN_PASSWORD` senere: vil du bytte passord, sletter du `data/pglite` og kjører `npm run setup` på nytt. Adminsiden `/admin` viser foreløpig bare antall bestillinger, så **send en bestilling før adminsiden viser noe** (bestillingsskjemaet kommer i Story 1.3 og 1.4). Uten innlogging sendes du til `/admin/logg-inn`, som lages i Epic 5. Til da kan du logge inn med curl mens `npm run dev` kjører:

```bash
curl -c cookies.txt -H "Content-Type: application/json" \
  -d '{"email":"admin@example.test","password":"endre-dette-passordet"}' \
  http://localhost:3000/api/auth/sign-in/email
curl -b cookies.txt http://localhost:3000/admin
```

### Andre kommandoer

| Kommando | Gjør |
|---|---|
| `npm run lint` | ESLint, også lagreglene (hva som kan importeres fra `src/server`) |
| `npm run format` / `npm run format:check` | Formaterer koden med Prettier / sjekker formateringen |
| `npm run typecheck` | Lager rutetypene og kjører `tsc --noEmit` |
| `npm test` | Vitest (database i minnet og falsk e-post, ingen nettverk) |
| `npm run build` og `npm start` | Bygger og starter produksjonsutgaven |
| `npm run test:e2e` | Playwright mot `next build` + `next start` på port 3100, med egen database i `data/e2e`. Kjør `npm run build` først |
| `npm run db:generate` | Lager en ny migrasjon fra `src/server/db/schema.ts` |
| `npm run db:migrate` | Kjører migrasjonene |
| `npm run create-admin` | Lager admin-brukeren fra `.env` |
| `npm run images` | Gjør originalbildene klare for nett, uten GPS-data (se under) |
| `npm run unsent` | Viser bestillinger og meldinger der e-posten til Andreas ikke er sendt |

Stopp `npm run dev` før du kjører `setup`, `db:migrate`, `create-admin` eller `unsent`. Databasen kan bare brukes av én prosess om gangen. Den som åpner databasen, lager låsefila `data/pglite.lock` (mappa i `DATA_DIR` med `.lock` bak) med prosess-id-en sin. Kjører `npm run dev` allerede, stopper skriptet med meldingen «Databasen er i bruk av en annen prosess …». Låsefila fjernes når prosessen avslutter på vanlig måte. Blir prosessen drept eller terminalvinduet lukket, kan fila bli liggende. Som regel tar neste prosess den over av seg selv. Windows kan likevel gi prosess-id-en til et annet program, og da ser låsen ut som den er i bruk. Kommer meldingen selv om `npm run dev` ikke kjører, sletter du låsefila som meldingen sier.

### Bilder

Originalbildene legges i mappen `bilder-original/` i prosjektroten. Den står i `.gitignore`, så originalene havner aldri i repoet. Kjør så:

```bash
npm run images
```

Skriptet skalerer hvert bilde til høyst 2000 px på den lengste siden, snur det riktig vei, fjerner alle metadata (også GPS-posisjonen) og legger det i `public/bilder/`. Filnavnet gjøres om til små bokstaver uten mellomrom og æ, ø og å. Hvilke bilder som vises hvor, og den alternative teksten, står i `src/content/content.json`. `npm test` feiler hvis en fil i `public/bilder/` har GPS-data eller andre metadata, eller er for stor.

Du trenger ikke kjøre dette for å starte appen: bildene i `public/bilder/` ligger i repoet.

### Bestillinger som ikke ble sendt

En bestilling lagres alltid før e-posten til Andreas sendes. Feiler sendingen, står bestillingen med e-poststatus `failed`, og kunden kan prøve igjen. `npm run unsent` viser alt som venter: status `pending` eller `failed`, og `sending` som er eldre enn 10 minutter (for eksempel hvis serveren stoppet midt i sendingen). For hver rad vises type (bestilling eller melding), id, når den kom inn (norsk tid), tjeneste (`-` for meldinger) og status, eldste først. Navn, e-post, telefon og adresse vises aldri. Er alt sendt, skriver skriptet «Ingen bestillinger eller meldinger venter. Alle e-poster til Andreas er sendt.» Selve bestillingen leser Andreas på adminsiden (Epic 5).

GitHub Actions kjører ESLint, Prettier-sjekk, `tsc`, Vitest, `next build` og Playwright på hver pull request til `main`.

## Planlegging

Arbeidet følger BMAD-metoden. Les dokumentene i denne rekkefølgen:

| Dokument | Innhold |
|---|---|
| [Product brief](.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/brief.md) | Utgangspunktet for prosjektet (merket som utkast). Planen er endret siden, se PRD-en |
| [Brainstorming](.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md) | Idéer og retning |
| [Research](.docs/planning-artifacts/research/) | Konkurrenter, regelverk, teknikk og brukerstemmer |
| [PRD](.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md) | Kravene til nettsiden |
| [Visuelt design](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md) | Farger, typografi og komponenter |
| [Brukeropplevelse](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md) | Sidestruktur, oppførsel, tilgjengelighet og brukerreiser |
| [Skisser](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/) | HTML-skisser. Last ned repoet og åpne filene i en nettleser |

## Prosess og bruk av KI

Arbeidsøktene er logget i [`.logs/mikolaj/`](.logs/mikolaj/), og åpne punkter er samlet i [`issues.md`](.logs/mikolaj/issues.md).

## Mappestruktur

| Mappe | Innhold |
|---|---|
| `.docs/` | Planleggingsdokumenter for Dimmen Dronefoto |
| `.logs/` | Sesjonslogger |
| `_bmad/` og `.claude/` | BMAD-rammeverket og verktøyene KI-assistenten bruker |

## Bytte av prosjekt

Arbeidet startet med en bookingnettside for AURA SKIN Klinikk. 21. november 2026 ble prosjektet byttet til Dimmen Dronefoto. Materialet fra det tidligere prosjektet ble fjernet fra `main` 29. november. Det finnes fortsatt i git-historikken, under taggen `arkiv-aura`. Se [loggen fra byttet](.logs/mikolaj/990-2026-11-21-13-44-34-bytt-til-dimmen-dronefoto.md).
