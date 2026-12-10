# Gjennomgang: verifisering mot nett og npm-register

- **Dokument:** `ARCHITECTURE-SPINE.md` (status draft, oppdatert 2026-12-06)
- **Linse:** Er hver bindende beslutning kontrollert mot nettet eller npm-registeret, og ikke bare påstått ut fra treningsdata? Gjelder versjoner, om teknologiene finnes og passer, og hvilke standardvalg `create-next-app` 16.5.0 faktisk gjør.
- **Dato:** 2026-12-06
- **Metode:** `npm view` mot registeret, `npm install --dry-run` i en egen mappe utenfor prosjektet (ingenting er installert i prosjektet), utpakkede npm-pakker (`create-next-app@16.5.0`, `better-auth@1.7.29`, `drizzle-orm@0.45.4`, `drizzle-kit@0.31.11`, `server-only`) og dokumentasjonen til hvert prosjekt. Spinen er ikke endret.

## Konklusjon

Alle versjonsnumrene i Stack stemmer med npm-registeret i dag. Men flere ADOPTED-regler bygger på antakelser som ikke er kontrollert. Fire av dem stemmer ikke med hvordan verktøyene faktisk oppfører seg: standardvalgene i `create-next-app`, `import 'server-only'` overalt, `disableSignUp` sammen med `create-admin`, og lagdelingen i AD-2 sammen med Better Auths rutefil. Det må rettes før første story.

## Hva som er bekreftet (ingen endring nødvendig)

| Påstand i spinen | Resultat | Kilde |
| --- | --- | --- |
| Versjonene i Stack (next 16.5.0, react 19.3.1, zod 4.6.7, drizzle-orm 0.45.4, drizzle-kit 0.31.11, pglite 0.6.1, better-auth 1.7.29, vitest 5.1.2, @playwright/test 1.65.2, eslint 10.16.0, eslint-config-next 16.5.0, prettier 3.10.2) | Alle er `latest` i registeret 2026-12-06. TypeScript 6.0.3 finnes (nyeste i 6.x), og `latest` er 7.0.2. | `npm view <pakke> version dist-tags` ([registry.npmjs.org](https://registry.npmjs.org/)) |
| TypeScript 7 støttes ikke av eslint-config-next 16.5.0 | Stemmer. Peer `typescript >=4.8.4 <6.1.0` (også i typescript-eslint 8.74.0). Testinstallasjon med typescript@7.0.2 stopper med `ERESOLVE could not resolve`. Next sine dokumenter sier det samme og viser en løsning med alias. | `npm view eslint-config-next@16.5.0 peerDependencies`; [nextjs.org/docs/app/api-reference/config/eslint](https://nextjs.org/docs/app/api-reference/config/eslint) («With TypeScript 7») |
| better-auth 1.7.29 passer med next 16, drizzle-orm 0.45 og vitest 5 | Stemmer. Peer: `next ^14 \|\| ^15 \|\| ^16`, `drizzle-orm ^0.45.2 \|\| >=1.0.0-rc.1`, `vitest … ^5.0.0`, `drizzle-kit >=0.31.4`. | `npm view better-auth@1.7.29 peerDependencies` |
| `proxy.ts` erstatter `middleware.ts`, ligger i `src/` | Stemmer. «Create a `proxy.ts` … in the project root, or inside `src` if applicable». Proxy bruker Node.js-runtime, og `runtime` kan ikke settes. | [nextjs.org/docs/app/api-reference/file-conventions/proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) |
| Tilgangskontroll i hver Server Function, ikke bare i proxy (AD-9) | Stemmer med Next sin veiledning: «Always verify authentication and authorization inside each Server Function rather than relying on Proxy alone.» Data Access Layer anbefales for nye prosjekter. | [proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy#execution-order), [nextjs.org/docs/app/guides/data-security](https://nextjs.org/docs/app/guides/data-security) |
| `server-only` anbefales fortsatt | Ja, Next anbefaler den fortsatt («Preventing client-side execution of server-only code»). Pakken er uendret siden 2022 (0.0.1). Se likevel F-2. | [data-security](https://nextjs.org/docs/app/guides/data-security#preventing-client-side-execution-of-server-only-code) |
| Drizzle `casing: 'snake_case'` finnes i 0.45 | Ja. `drizzle-orm@0.45.4/utils.d.ts`: `export type Casing = 'snake_case' \| 'camelCase'`, og `DrizzleConfig.casing?`. drizzle-kit 0.31.11 har også `casing` og `driver: "pglite"`. Se likevel F-7. | utpakket `drizzle-orm@0.45.4`, `drizzle-kit@0.31.11` |
| `disableSignUp` finnes i Better Auth | Ja. `emailAndPassword.disableSignUp` (standard `false`). Se F-3. | [better-auth.com/docs/reference/options](https://better-auth.com/docs/reference/options) |
| Better Auth sender ikke data ut av seg selv (AD-10, AD-11) | Telemetri er av som standard (`default: false`). | [better-auth.com/docs/reference/options](https://better-auth.com/docs/reference/options) |
| Playwright 1.65 med Next 16 | Next 16.5.0 har peer `@playwright/test ^1.51.1`. Next anbefaler å teste mot `build` + `start` og viser `webServer`. | `npm view next@16.5.0 peerDependencies`; [nextjs.org/docs/app/guides/testing/playwright](https://nextjs.org/docs/app/guides/testing/playwright) |
| Hele stacken lar seg installere | `npm install --dry-run` med alle pakkene i Stack går gjennom, med tre advarsler `ERESOLVE overriding peer dependency` (se F-9). | dry-run 2026-12-06 |

## Funn

### F-1 — `create-next-app` 16.5.0 gjør andre standardvalg enn spinen forutsetter — **høy**

Ingen oppføring i `.memlog.md` viser at standardvalgene i startmalen er kontrollert. Utpakket `create-next-app@16.5.0` (`dist/index.js`) og dokumentasjonen viser:

| Standard i 16.5.0 | Spinen | Følge |
| --- | --- | --- |
| **Cache Components på** (`cacheComponents: true` og `partialPrefetching: true` skrives i `next.config.ts`) | Nevnes ikke | Adminsidene leser `headers()` (Better Auth-økten) og databasen, og bestillingssiden leser `searchParams` (`?service=`). Med Cache Components må slike komponenter ligge inni `<Suspense>`, ellers kommer feilen «Uncached data was accessed outside of `<Suspense>`», også i `next build`. Tidligere sider blir dessuten liggende skjult i DOM-en, så Playwright-locatorer må ta hensyn til synlighet. |
| **Tailwind CSS på** (`tailwindcss` og `@tailwindcss/postcss` 4.3.3) | «Bare tokens fra DESIGN.md, som CSS-variabler». Tailwind nevnes ikke. | Uavklart om Tailwind skal brukes. |
| **Ingen `src/`** | Hele Structural Seed ligger under `src/` | Uten `--src-dir` havner `app/` i rotmappa. |
| **`typescript: "^5"`** (gir 5.9.3) | TypeScript 6.0.3 | Startmalen installerer ikke den versjonen som står i Stack. |
| **`@types/node: "^20"`** | Node 24 | Gir harde installasjonsfeil med Vitest 5 (se F-5). |
| `eslint: "^10"`, eslint-config-next, flat config (`eslint.config.mjs` med `core-web-vitals` og `typescript`) | ESLint 10.16.0 | Stemmer. |
| Turbopack er standard bundler i dev og build | Nevnes ikke | Gjelder PGlite (F-6). |
| AGENTS.md og «Agent feedback» på | Nevnes ikke | Lager filer og innstillingen `experimental.agentFeedback` i repoet. |

Kilder: utpakket `create-next-app@16.5.0` (standardobjekt `{typescript:true, linter:"eslint", tailwind:true, srcDir:false, cacheComponents:true, agentsMd:true, …}` og `typescript:"^5","@types/node":"^20"`); [nextjs.org/docs/app/api-reference/cli/create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) («Yes, use recommended defaults – TypeScript, ESLint, No React Compiler, Tailwind CSS, No src/ directory, Cache Components, AGENTS.md, Agent feedback»); [nextjs.org/docs/messages/blocking-route](https://nextjs.org/docs/messages/blocking-route); [cacheComponents](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents); [Playwright-guiden, «Testing routes preserved by Cache Components»](https://nextjs.org/docs/app/guides/testing/playwright); [nextjs.org/blog/next-16](https://nextjs.org/blog/next-16) (Turbopack som standard).

**Tiltak:** Skriv selve oppstartskommandoen inn i spinen eller i første story, med hvert valg tatt med vilje. For eksempel:
`npx create-next-app@16.5.0 . --ts --eslint --app --src-dir --no-tailwind --import-alias "@/*" --use-npm --no-agent-feedback`
Bestem også `--cache-components` eller `--no-cache-components`. For en nybegynner med kort frist anbefales `--no-cache-components`. Velges det å ha det på, må konvensjonene få en regel om at alt som leser økt, database eller `searchParams`, ligger inni `<Suspense>`. Bytt deretter `typescript` og `@types/node` slik F-4 og F-5 beskriver.

### F-2 — `import 'server-only'` i hver fil i `src/server` stopper tester, skript og verktøy — **høy**

AD-2 sier: «Hver fil i `src/server` starter med `import 'server-only'`.» Pakken (`server-only@0.0.1`) har `exports: { "react-server": "./empty.js", "default": "./index.js" }`, og `index.js` kaster feilen `This module cannot be imported from a Client Component module`. Bare Next.js løser opp `react-server`. Alt som kjører utenfor Next, krasjer når det importerer slike filer:

- **Vitest** (AD-12 tester `services` og tilgangskontrollen): krasjer ved import.
- **`scripts/create-admin.ts` og `scripts/unsent.ts`**: krasjer når de importerer `src/server/...`.
- **drizzle-kit** leser `src/server/db/schema.ts`: krasjer hvis schema.ts har importen.
- **Better Auth CLI** (`generate`): kjent feil, «Please remove import 'server-only' from your auth config file temporarily».
- **`'use server'`-filer** i `src/server/actions`: React krever at `'use server'` står «at the very beginning … above any other code including imports». En fil kan altså ikke *starte* med `import 'server-only'` og samtidig være en Server Function-modul.

Kilder: utpakket `server-only@0.0.1` (`package.json`, `index.js`); [react.dev/reference/rsc/use-server](https://react.dev/reference/rsc/use-server); [answeroverflow: Better Auth CLI og server-only](https://www.answeroverflow.com/m/1351139964632694794); [Next-commit som la til tom stub for `next/jest`](https://github.com/vercel/next.js/commit/4a14671fa6ac7d8686c2cb4706cc4c037ea1451c).

**Tiltak:** Skriv AD-2 om:
1. `'use server'` står først i `actions`-filene, og `import 'server-only'` kommer rett etter.
2. `src/server/db/schema.ts` og Better Auth-konfigurasjonen som CLI-en leser, har **ikke** `server-only`. Gjør heller `client.ts` og `auth/index.ts` server-only.
3. Vitest får `resolve.alias: { 'server-only': <absolutt sti til tom fil> }` eller `vi.mock('server-only', () => ({}))` i setup-fila.
4. Skript kjøres med `tsx --conditions=react-server scripts/…` eller får en tilsvarende alias. Legg `tsx` til i Stack, for den mangler i dag selv om skriptene i Structural Seed trenger den.

### F-3 — `disableSignUp: true` stopper også `auth.api.signUpEmail` på serveren, så det er uklart hvordan `create-admin` skal lage admin — **høy**

AD-9 slår av åpen registrering og sier at admin opprettes med `npm run create-admin`. Hvordan står ikke. I `better-auth@1.7.29/dist/api/routes/sign-up.mjs` står:
`if (!ctx.context.options.emailAndPassword?.enabled || ctx.context.options.emailAndPassword?.disableSignUp) throw APIError.from("BAD_REQUEST", { … code: "EMAIL_PASSWORD_SIGN_UP_DISABLED" })`
Den sjekken skiller ikke mellom kall fra nettleseren og fra serveren. Den åpenbare løsningen, `auth.api.signUpEmail`, virker derfor ikke. Admin-pluginets `auth.api.createUser` (`dist/plugins/admin/routes.mjs`) tillater kall uten økt når det verken er `request` eller `headers` (`if (!session && (ctx.request || ctx.headers)) throw UNAUTHORIZED`). Det hasher passordet og lager kontoen `credential`. Det krever at admin-pluginet legges til, og pluginet legger kolonnene `role`, `banned` og så videre til i `user`. Dokumentasjonen nevner også en CLI for første admin i v1.8 (beta), men den finnes ikke i 1.7.

Kilder: utpakket `better-auth@1.7.29` (`sign-up.mjs` linje 145, `plugins/admin/routes.mjs` linje 135–215); [better-auth.com/docs/reference/options](https://better-auth.com/docs/reference/options); [better-auth.com/docs/plugins/admin.md](https://better-auth.com/docs/plugins/admin.md); [answeroverflow: «creating the first user, where disableSignUp is true»](https://answeroverflow.com/m/1354152670759227485) (siden svarte 429 og er ikke lest, bare søkeutdraget).

**Tiltak:** Bestem framgangsmåten i AD-9. Anbefalt: bruk admin-pluginet, og la `create-admin` kalle `auth.api.createUser({ body: { email, password, name, role: 'admin' } })` uten headers. Da sjekker `requireAdmin()` at `session.user.role === 'admin'`, ikke bare at økten finnes. Skriv en Vitest-test som viser at `signUpEmail` avvises.

### F-4 — TypeScript 6.0.3 er valgt uten å sjekke at det virker med Next 16.5 og startmalen — **middels**

Stack låser TypeScript til 6.0.3, men `create-next-app` installerer `^5` (5.9.3), se F-1. Next 16 krever bare «TypeScript 5+ (minimum 5.1.0)». Ingen kilde fra Next bekrefter TS 6. TS 6.0 endrer standardverdier: `types` blir `[]` («This will affect many projects»), `noUncheckedSideEffectImports` blir `true`, `rootDir` blir `.`, og `strict` blir `true`. `tsconfig.json` fra startmalen setter ikke `types`.

Kilder: [nextjs.org/blog/next-16](https://nextjs.org/blog/next-16) («Version Requirements»); [devblogs.microsoft.com/typescript/announcing-typescript-6-0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/); utpakket `create-next-app@16.5.0` (`templates/app/ts/tsconfig.json`).

**Tiltak:** Velg én av to og skriv valget i Stack. (a) Behold 5.9.3 fra startmalen. Det er enklest og innenfor eslint-config-next sin grense `<6.1.0`. (b) Bytt aktivt til 6.0.3, sett `"types": ["node"]` i tsconfig og kjør `tsc --noEmit` og `next build` første dag. Uansett: oppdater teksten «TypeScript 6.0.3» så den sier hvordan versjonen kommer inn i prosjektet.

### F-5 — Vitest 5 krever nyere Node og `@types/node` enn spinen og startmalen oppgir — **middels**

- `vitest@5.1.2` har `engines.node: ^22.12.0 || ^24.0.0 || >=26.0.0`. Next sin Vitest-guide sier: «Vitest 5 and jsdom 31 require … Node.js 24.15 or later in the Node.js 24 release line», og ber om å installere `@types/node@24` fordi startmalen har `@types/node@20`.
- Testinstallasjon av `vitest@5.1.2` sammen med `@types/node@^20` stopper med `ERESOLVE could not resolve` (vite 8 krever `@types/node ^20.19.0 || >=22.12.0`, vitest krever `^22 || >=24`).
- Stack sier «Node.js 24.19.0 (krav ≥ 20.9.0)», og AD-11 sier «Node 24». Kravet på ≥ 20.9.0 gjelder bare Next. ESLint 10 krever `^20.19.0 || ^22.13.0 || >=24`.

Kilder: `npm view vitest@5.1.2 engines peerDependencies`; dry-run 2026-12-06; [nextjs.org/docs/app/guides/testing/vitest](https://nextjs.org/docs/app/guides/testing/vitest); `npm view eslint@10.16.0 engines`.

**Tiltak:** Endre Stack til «Node.js ≥ 24.15 (lokalt 24.19.0)», og skriv det samme i AD-11 og README. Sett `"engines": { "node": ">=24.15" }` i `package.json` og legg til `.nvmrc`. Legg `@types/node@24` i Stack. Vitest trenger også `@vitejs/plugin-react`, `jsdom`, `vite-tsconfig-paths` og eventuelt `@testing-library/react`. De står ikke i Stack, så versjonene deres er ikke kontrollert.

### F-6 — PGlite i Next 16 og Turbopack er ikke prøvd, og PGlite tåler bare én tilkobling — **middels**

`.memlog.md` 2026-12-01 sier selv: «Samspill PGlite og Next.js skal sjekkes på nettet og testes tidlig.» Det er ikke gjort, og likevel er AD-3 ADOPTED. Dette fant jeg:

- PGlite sin egen bundler-veiledning sier bare: «When using Next.js, make sure to add `@electric-sql/pglite` to the `transpilePackages` array». Turbopack nevnes ikke. `@electric-sql/pglite` står ikke på Next sin liste over pakker som automatisk holdes utenfor bundling. En eldre melding fra Next 14 løste en WASM-feil med `serverComponentsExternalPackages`, som nå heter `serverExternalPackages`.
- «PGlite is single connection only». Ingen dokumentasjon sier at to prosesser trygt kan bruke samme `dataDir`. Når `npm run unsent` eller `create-admin` kjører mens `npm run dev` holder `data/` åpen, eller når Playwright starter en egen server mot samme `data/`, er det dermed en kjent risiko. Det finnes også meldinger om ødelagt WAL etter uren nedstengning (PR #994, lukket uten fletting).
- Hot reload i dev kan lage flere instanser hvis klienten lages på modulnivå. Vanlig løsning er en singleton på `globalThis`.

Kilder: [pglite.dev/docs/bundler-support](https://pglite.dev/docs/bundler-support); [nextjs.org/docs/app/api-reference/config/next-config-js/serverExternalPackages](https://nextjs.org/docs/app/api-reference/config/next-config-js/serverExternalPackages); [github.com/electric-sql/pglite/issues/199](https://github.com/electric-sql/pglite/issues/199); [pglite.dev/docs/multi-tab-worker](https://pglite.dev/docs/multi-tab-worker); [pglite.dev/docs/filesystems](https://pglite.dev/docs/filesystems); [github.com/electric-sql/pglite/pull/994](https://github.com/electric-sql/pglite/pull/994); [orm.drizzle.team/docs/connect-pglite](https://orm.drizzle.team/docs/connect-pglite).

**Tiltak:** Legg en spike inn som første story: `next dev` og `next build` + `next start` med Turbopack. Prøv `serverExternalPackages: ['@electric-sql/pglite']` først og `transpilePackages` som reserve. Utfallet føres i memlog. Utvid AD-3 med tre regler: (1) én PGlite-instans per prosess, som singleton på `globalThis`; (2) skript og migrering kjøres bare når dev-serveren er stoppet, ellers stopper de med en tydelig feil (for eksempel en låsefil); (3) Playwright bruker sin egen datamappe (`DATA_DIR=data-e2e/`) eller `memory://`.

### F-7 — Better Auth + Drizzle-adapter på `drizzle-orm/pglite` er fortsatt ikke bekreftet av noen kilde — **middels**

Søk 2026-12-06 fant ingen offisiell veiledning eller eksempel. Det eneste treffet er en tråd i fellesskapet med spørsmålet «Using drizzle pglite with better-auth», uten bekreftet svar. Adapteren tar `provider: "pg"` og et Drizzle-objekt, og PGlite-driveren bruker pg-core. Det gjør det sannsynlig at det virker, men det er en slutning og ikke bekreftet. Memlog har riktignok en reserveplan (iron-session), men AD-9 er ADOPTED uten at antakelsen er nevnt. Den nåværende dokumentasjonen viser også `npx auth@latest generate`, ikke `@better-auth/cli`. CLI-en leter etter `auth.ts` i `./`, `./utils` og `./lib` (også under `src`), ikke i `src/server/auth/`, så den trenger `--config`.

Kilder: [better-auth.com/docs/adapters/drizzle.md](https://better-auth.com/docs/adapters/drizzle.md); [answeroverflow: Using drizzle pglite with better-auth](https://www.answeroverflow.com/m/1326399817894854668); [better-auth.com/docs/concepts/cli](https://better-auth.com/docs/concepts/cli).

**Tiltak:** Merk AD-9 med antakelsen og en frist, for eksempel: «Gjelder når spiken viser innlogging, utlogging og `getSession` mot PGlite. Ellers alternativ B.» Ta det med i samme spike som F-6. Skriv inn kommandoen `npx auth@latest generate --config src/server/auth/config.ts`, eller lag Better Auth-tabellene for hånd i `schema.ts`.

### F-8 — Drizzle-dokumentasjonen beskriver nå v1 RC, og der er `casing` fjernet — **middels**

npm `latest` er 0.45.4, men `rc` er 1.0.0-rc.6. orm.drizzle.team viser v1-merket, og PGlite-siden ber om å installere `drizzle-kit@rc`. I v1 står det: «The legacy `drizzle({ casing: 'camelCase' })` has been replaced with a table/view/schema-level API.» Mappestrukturen for migrasjoner er også ny (v3). Navnekonvensjonen i spinen («Drizzles `casing`») gjelder 0.45 og er riktig der, men eksemplene på nettstedet passer ikke for en nybegynner som bruker 0.45. Better Auth har allerede peer `>=1.0.0-rc.1`.

Kilder: `npm view drizzle-orm dist-tags`; [orm.drizzle.team/docs/v0-v1-changes](https://orm.drizzle.team/docs/v0-v1-changes); [orm.drizzle.team/docs/sql-schema-declaration](https://orm.drizzle.team/docs/sql-schema-declaration); [orm.drizzle.team/docs/connect-pglite](https://orm.drizzle.team/docs/connect-pglite).

**Tiltak:** Lås eksakte versjoner (`drizzle-orm@0.45.4`, `drizzle-kit@0.31.11`, uten `^`). Skriv i AD-3 eller Stack at prosjektet bruker 0.x-API-et, og at v1 RC ikke skal tas i bruk før etter innleveringen. Sett `casing: 'snake_case'` både i `drizzle()` og i `drizzle.config.ts`, slik at migrasjonene og spørringene får samme navn.

### F-9 — AD-2 kolliderer med det Better Auth krever i `src/app` — **høy**

Better Auth krever en rutefil `app/api/auth/[...all]/route.ts` med `toNextJsHandler(auth)`. Økten leses med `auth.api.getSession({ headers: await headers() })`, og Server Functions som logger inn, trenger `nextCookies()`. Spinen sier samtidig at (AD-2) `src/app` «importerer aldri fra … `src/server/auth`», og at (AD-9) «hver adminside … kaller `requireAdmin()` fra `src/server/auth`». Begge kan ikke gjelde, og rutefila mangler i Structural Seed. `nextCookies()` er heller ikke nevnt. Uten den blir ikke øktcookien satt når innloggingen går gjennom en Server Function.

Kilder: [better-auth.com/docs/integrations/next.md](https://better-auth.com/docs/integrations/next.md).

**Tiltak:** Gi AD-2 et unntak med navn: `src/app/api/auth/[...all]/route.ts`, `src/proxy.ts` og serverkomponenter under `src/app/admin` får importere `requireAdmin` og `auth` fra `src/server/auth`. Ingen andre deler av `src/server` er unntatt. Legg rutefila inn i Structural Seed, og skriv `nextCookies()` som siste plugin i AD-9.

### F-10 — ESLint 10 gir advarsler om peer-avhengigheter ved installering — **lav**

`eslint-plugin-react@7.37.5`, `eslint-plugin-jsx-a11y@6.10.2` og `eslint-plugin-import@2.32.0` (nyeste versjoner) støtter bare `eslint` opp til ^9. Testinstallasjonen gir tre advarsler `npm warn ERESOLVE overriding peer dependency`, men fullfører. Next skriver at pakkebehandleren «may show peer dependency warnings, or fail when strict peer dependencies are enabled». Fra eslint-config-next 16.4.0 er feilen med `context.getFilename` rettet.

Kilder: `npm view eslint-plugin-react version peerDependencies.eslint` (tilsvarende for de to andre); dry-run 2026-12-06; [nextjs.org/docs/app/api-reference/config/eslint](https://nextjs.org/docs/app/api-reference/config/eslint).

**Tiltak:** Skriv i README at disse advarslene er ventet, så sensor ikke tror installasjonen feilet. Ikke slå på `strict-peer-deps` i `.npmrc`. Alternativet er ESLint 9, som gir null advarsler i testinstallasjonen.

### F-11 — Prettier mangler koblingen til ESLint — **lav**

Next anbefaler `eslint-config-prettier`, så ESLint og Prettier ikke krangler om formatering. Pakken står ikke i Stack, og AD-13 kjører begge i CI.

Kilde: [nextjs.org/docs/app/api-reference/config/eslint](https://nextjs.org/docs/app/api-reference/config/eslint) («With Prettier»).

**Tiltak:** Legg `eslint-config-prettier` (versjon fra `npm view`) i Stack og i `eslint.config.mjs` (`eslint-config-prettier/flat`).

### F-12 — Better Auths standardoppførsel i dev og prod er ikke beskrevet — **lav**

- Rate limiting er `true` i produksjon og `false` i utvikling. Deferred sier at «Standarden holder lokalt», men under `npm run dev` er det ingen begrensning i det hele tatt.
- I produksjon (`next start`, som Next anbefaler for Playwright) stopper Better Auth med «You are using the default secret» hvis `BETTER_AUTH_SECRET` mangler. Den advarer også når hemmeligheten er kortere enn 32 tegn.

Kilder: [better-auth.com/docs/reference/options](https://better-auth.com/docs/reference/options); utpakket `better-auth@1.7.29/dist/context/create-context.mjs` linje 36–45.

**Tiltak:** Rett teksten i Deferred til «Av under `npm run dev`, på i produksjon». La oppsettkommandoen i AD-11 lage `.env` med en tilfeldig `BETTER_AUTH_SECRET` på minst 32 tegn, og la `.env.example` liste `BETTER_AUTH_SECRET` og `BETTER_AUTH_URL`.

## Kort sagt

Versjonene er kontrollert. Det som mangler, er å sjekke hvordan teknologiene oppfører seg: standardvalgene i startmalen, `server-only` utenfor Next, `disableSignUp` på serveren, PGlite i Turbopack og Better Auth mot PGlite. Det er F-1, F-2, F-3, F-6, F-7 og F-9. De fire som er merket høy (F-1, F-2, F-3, F-9), kan rettes i teksten med en gang. F-6 og F-7 avgjøres i en spike på første byggedag, med resultatet ført i `.memlog.md`.
