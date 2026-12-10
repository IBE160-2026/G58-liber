---
review: angriper (adversarial)
spine: ../ARCHITECTURE-SPINE.md (status draft, updated 2026-12-06)
date: 2026-12-06
method: For hvert hull konstrueres to enheter ett nivå ned (to stories, gjerne bygget av ulike agenter eller økter) som begge følger hver AD og konvensjon bokstavelig, men som likevel ikke passer sammen.
---

# Angripergjennomgang av arkitekturen

## Konklusjon

Spinen tar de store valgene riktig (lag, lagre-så-sende, én database, én innholdsfil), men den låser nesten ingen **delte former**: feltnavn, svarformen fra Server Functions, spamfeltene, hvem som eier hver tabell, miljøverdiene og testoppsettet. To agenter som følger spinen bokstavelig, vil derfor bygge deler som ikke passer sammen. To regler kan i tillegg ikke følges samtidig (AD-2 mot AD-9 og AD-12).

Det billigste tiltaket som tetter flest hull, er en **fundament-story (story 0)** som flettes før alle andre. Den lager de delte filene én gang, og alle senere stories bygger på dem. Det står som tiltak T-0 til slutt. Forslagene under er skrevet slik at de kan limes inn som nye AD-er eller nye linjer i konvensjonstabellen.

## Oversikt

| # | Alvorlighet | Hull | Enheter som kolliderer |
| --- | --- | --- | --- |
| H-1 | Kritisk | AD-2 kan ikke følges samtidig med AD-9, AD-1 og AD-12 | Adminside og Better Auth-rute mot lagregelen; Vitest og skript mot `server-only` |
| H-2 | Kritisk | Feltnavn og svarformen fra Server Functions er ikke låst | Bestillingsskjema, kontaktskjema, felles skjemakomponent, adminliste |
| H-3 | Høy | To eiere av samme rad og uklar tilstandsmaskin for `emailStatus` | `booking.ts` / `contact.ts` mot `admin.ts` (send på nytt) |
| H-4 | Høy | Spamsjekken er «felles» bare i navnet | Bestilling, kontaktskjema i bunnseksjonen, Playwright |
| H-5 | Høy | Testoppsett, avhengigheter og migrasjoner fra to grener | Tjenestestories, teststories, to grener med `drizzle-kit generate` |
| H-6 | Høy | Kontaktopplysninger: AD-6 og FR-21 mot AD-7 og AD-2 | Bunnseksjonen (telefonlenke) mot Kontakt-siden |
| H-7 | Middels | Tjenestens `slug`, pris og innholdsfila redigert fra flere stories | Tjenestesider, bestilling, Galleri |
| H-8 | Middels | Miljøverdier: navn, innlesing og bibliotek som leser `process.env` selv | config-story, auth-story, skript, Vitest |
| H-9 | Middels | Better Auth: `create-admin` mot stengt registrering, og hva «admin» betyr | auth-oppsett mot `create-admin` og `requireAdmin()` |
| H-10 | Lav | Ønsket dato, e-posttekster og `mail-out/`-formatet | Bestilling mot admin og Playwright |

---

## H-1 — AD-2 kan ikke følges samtidig med AD-9, AD-1 og AD-12 (kritisk)

**Enhet A:** Story «Adminliste» (`src/app/admin/page.tsx`).
**Enhet B:** Story «Innlogging og tilgang» (`src/server/auth`, `src/app/api/auth/[...all]/route.ts`).
**Enhet C/D:** Story «Lagre-så-sende med tester» (Vitest) og story «`npm run unsent` / `create-admin`» (skript).

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-9 sier at hver adminside kaller `requireAdmin()` **fra `src/server/auth`**. AD-2 sier at `src/app` **aldri** importerer fra `src/server/auth`. Agent A må bryte én av reglene. Én agent velger å importere direkte (bryter AD-2), en annen lager en Server Function `checkAdmin()` i `actions` som siden kaller (følger AD-2, men en Server Function er et offentlig endepunkt og passer dårlig til å beskytte en side). Resultat: to ulike mønstre for tilgang i samme adminside.
- AD-1 krever Better Auths API-rute. Ruten ligger i `src/app` og må importere `auth` fra `src/server/auth`, som AD-2 forbyr. Det samme gjelder `proxy.ts`.
- AD-2 krever `import 'server-only'` øverst i **hver** fil i `src/server`. Pakken `server-only` kaster en feil når den lastes utenfor React Server-miljøet. Vitest (AD-12) og skriptene i `scripts/` (kjørt med Node eller `tsx`) importerer `services` og `db`, og stopper derfor med en gang. Testagenten «fikser» det ved å fjerne linjen, ved å mocke den i hver testfil eller ved å kopiere logikken. Alle tre er ulike, og den første bryter AD-2.

**Forslag (tilføyelse til AD-2):**

> Unntak fra importregelen: (a) sider og layouter under `src/app/admin` og `src/proxy.ts` kan importere `requireAdminPage()` fra `src/server/auth`, og ingenting annet derfra; (b) `src/app/api/auth/[...all]/route.ts` importerer `auth` fra `src/server/auth`. `vitest.config.ts` peker `server-only` til en tom fil (`resolve.alias`), og skriptene kjøres med `tsx --conditions=react-server`, slik at `import 'server-only'` kan stå i alle filer.

Kostnad: tre linjer i spinen og én linje i `vitest.config.ts`. Bør prøves første byggedag sammen med PGlite og Better Auth.

---

## H-2 — Feltnavn og svarformen fra Server Functions er ikke låst (kritisk)

**Enhet A:** Story «Bestillingsskjema» (`src/app/bestill`, `actions/booking.ts`, Drizzle-tabellen `booking`).
**Enhet B:** Story «Kontaktskjema i bunnseksjonen» og en felles komponent `<FormField>` / `<FieldError>` i `src/components`.
**Enhet C:** Story «Adminliste og detaljvisning».

**Hvordan begge følger spinen og likevel kolliderer:**

1. **Feltnavn.** ER-diagrammet viser bare `id`, `service_slug`, `price_nok`, `email_status`, `created_at`. Resten «følger feltene i FR-8 og FR-22», som er norske ord. Agent A velger `customerName`, `customerEmail`, `date`. Agent B velger `name`, `email`, `message`. Den felles skjemakomponenten bruker `name`. Adminlisten (C) må skrive to ulike kolonnesett, og den felles komponenten finner ikke feilene til bestillingsskjemaet. Alle navnene er på engelsk og i `camelCase`, så konvensjonen er fulgt.
2. **Formen på `fieldErrors`.** Konvensjonen sier `fieldErrors?`, men ikke typen. Zod 4 gir `z.flattenError(e).fieldErrors` som `Record<string, string[]>`, mens `treeifyError` gir et tre. A returnerer lister, og komponenten fra B venter én tekst. Begge følger konvensjonen.
3. **Tekst eller kode.** `message?` i svaret er brukersynlig tekst. AD-6 sier at all brukersynlig tekst kommer fra `content.json`, men `actions` får ikke importere `src/content` (diagrammet har bare V → C og S → C). A skriver norsk tekst i Zod-meldingene (bryter AD-6 i ånd, men «ingen komponent» er brutt bare om man regner Zod som komponent), B returnerer en kode og slår opp teksten i visningen. Resultat: blandet språk og to oppslagsmåter. I tillegg kolliderer `message` i svaret med skjemafeltet `message` i kontaktskjemaet (`fieldErrors.message` mot `message`).
4. **Signaturen.** Med `useActionState` må funksjonen ta `(prevState, formData)`. A skriver `submitBooking(formData)` for en vanlig `<form action>`, B skriver for `useActionState`. Den felles skjemakomponenten virker bare med én av dem.
5. **Klokkeslettet i FR-10.** «Bestilling sendt kl. HH:MM» skal vise når bestillingen ble sendt. A returnerer `{ ok: true }` og bruker nettleserens klokke; en annen agent forventer serverens `createdAt`. Konvensjonen tillater ikke andre felt enn `ok` i suksess-svaret.
6. **Kontroll i nettleseren.** AD-8 sier at kontrollen i nettleseren er «bare til hjelp», men Zod-skjemaene ligger i `src/server/actions/schemas.ts` med `server-only` og kan ikke lastes i nettleseren. En agent skriver et eget Zod-skjema i komponenten (to regelsett som spriker, for eksempel «dato i fortiden» i lokal tid mot UTC), en annen bruker bare HTML-attributter.

**Forslag (ny AD «Delte former», eller nye linjer i konvensjonstabellen):**

> - Feltnavnene er de samme i skjemaets `name=`, Zod-skjemaet, Drizzle-kolonnen og `fieldErrors`: `name`, `email`, `phone`, `address`, `preferredDate`, `serviceSlug` (bestilling) og `name`, `email`, `message` (kontakt). Lagret i tillegg: `id`, `priceNok`, `emailStatus`, `createdAt`. ER-diagrammet fylles ut med disse.
> - Alle Server Functions har signaturen `(prev: ActionResult | null, formData: FormData) => Promise<ActionResult>` og brukes med `useActionState`.
> - `ActionResult` er definert én gang i `src/server/actions/result.ts`: `{ ok: true; sentAt?: string } | { ok: false; fieldErrors?: Record<string, string>; error?: ErrorCode }`. `fieldErrors` har én verdi per felt, og verdiene er **nøkler** i `content.json` (for eksempel `errors.emailInvalid`), ikke tekst. `error` er en fast kode (`EMAIL_SEND_FAILED`, `SPAM`, `UNAUTHORIZED`, `UNKNOWN`). Visningen slår opp teksten i `content.json`.
> - `sentAt` er `createdAt` fra databasen (ISO), vist i Europe/Oslo.
> - Nettleseren kontrollerer bare med HTML-attributter (`required`, `type="email"`, `min` for dato). Ingen Zod i nettleseren.

Kostnad: én fil (`result.ts`) og fem linjer i spinen. Tetter de fleste sammenstøt mellom skjema, komponent og admin.

---

## H-3 — To eiere av samme rad og uklar tilstandsmaskin for `emailStatus` (høy)

**Enhet A:** Story «Bestilling: lagre og sende» (`services/booking.ts`).
**Enhet B:** Story «Admin: send e-post på nytt» (`services/admin.ts`, `actions/admin.ts`).

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-4 sier «bare `services` endrer `emailStatus`». Både `booking.ts` og `admin.ts` er `services`, så begge skriver til tabellen `booking`. AD-9 sier at «send på nytt» gjenbruker steg 2 og 3, men ikke **hvilken funksjon**. B kopierer steg 2 og 3 inn i `admin.ts`, med sin egen e-posttekst. Nå finnes to utgaver av e-posten til Andreas, og en retting i den ene når ikke den andre.
- **Samtidighet.** Andreas trykker «Send på nytt» to ganger, eller i to faner. Begge kall leser `failed`, begge sender, og Andreas får to e-poster. Ingenting i spinen krever at kallet «tar» raden først.
- **Hengende `pending`.** Krasjer prosessen mellom steg 1 og 3, blir raden stående som `pending` for alltid. Admin-agenten viser knappen bare for `failed` (memloggen), mens en annen agent også viser den for `pending` og dermed kan sende på nytt mens den første forespørselen fortsatt pågår.
- **Steg 4 ved feil.** AD-4 sier ikke om kundens bekreftelse sendes når steg 2 feiler. A sender den uansett (kunden får «vi har mottatt bestillingen» mens siden viser feil og beholder skjemaet, og kunden sender på nytt: to rader og to bekreftelser). Kontakt-agenten sender den bare når steg 2 lyktes. Begge følger AD-4.
- **Hva statusen gjelder.** En agent lar `emailStatus` gjelde begge e-postene, en annen bare e-posten til Andreas. `npm run unsent` og adminlisten viser da ulike ting.
- **Type.** En agent bruker `pgEnum`, en annen `text` med en TypeScript-union. Migrasjonene spriker (se H-5).

**Forslag (strammere AD-4 og AD-9):**

> - Hver tabell har én eier: bare `booking.ts` skriver til `booking`, bare `contact.ts` skriver til `contact_message`. `admin.ts` leser bare, og kaller eierens `notifyOwner(id)` (steg 2 og 3) for «send på nytt». E-postteksten lages bare i eierens fil.
> - `emailStatus` gjelder bare e-posten til Andreas. Verdiene er `pending | sent | failed`, definert én gang som `pgEnum('email_status')` i `src/server/db/schema.ts`.
> - Steg 4 (kunden) sendes bare når steg 3 satte `sent`. «Send på nytt» sender aldri steg 4.
> - `notifyOwner` tar raden først med én betinget oppdatering: `UPDATE … SET email_status = 'pending' WHERE id = $1 AND (email_status = 'failed' OR (email_status = 'pending' AND created_at < now() - interval '5 minutes')) RETURNING *`. Gir den ingen rad, svarer handlingen `{ ok: false, error: 'ALREADY_HANDLED' }`.
> - `npm run unsent` og adminens knapp gjelder `failed` og `pending` eldre enn 5 minutter.

Kostnad: én SQL-setning og fire linjer i spinen. Lar seg teste med to samtidige kall i Vitest.

---

## H-4 — Spamsjekken er «felles» bare i navnet (høy)

**Enhet A:** Story «Bestillingsskjema» (`/bestill`).
**Enhet B:** Story «Kontaktskjema i bunnseksjonen» (ligger i layouten, altså på alle sider, også `/bestill`).
**Enhet C:** Story «Playwright: bestilling fra start til slutt».

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-8 sier honeypot og «minstetid fra skjemaet ble vist», men ikke feltnavn, hvor tidspunktet kommer fra eller hva brukeren får se. A kaller honeypot-feltet `website` og setter `renderedAt` med `Date.now()` i nettleseren. B kaller det `company` og setter tidspunktet i en Server Component. Den «felles» sjekken må nå kjenne begge navnene.
- B legger skjemaet i layouten, som Next.js kan forhåndsgenerere ved bygging. Tidspunktet blir da **byggetidspunktet**, så minstetiden er alltid oppfylt og vernet virker ikke. Legger noen senere til en største alder, blir alle innsendinger avvist.
- På `/bestill` står to skjemaer på samme side. Bruker begge samme feltnavn og samme `id`, kolliderer `id`-ene og etikettene (tilgjengelighet).
- A svarer `{ ok: true }` uten å lagre (vanlig triks for å lure roboter). B svarer `{ ok: false }`. Et menneske som bruker nettleserens autoutfylling, kan sende på under minstetiden. Hos A får det en **falsk bekreftelse** og bestillingen er tapt, noe som strider mot hele poenget med AD-4.
- C fyller ut skjemaet på millisekunder og blir stoppet av minstetiden. Testagenten setter inn `waitForTimeout(3000)` eller slår av sjekken med en miljøverdi som ingen har gitt navn.

**Forslag (strammere AD-8):**

> - Spamvernet ligger i `src/server/actions/spam.ts` som `checkSpam(formData): boolean`, og i én klientkomponent `<SpamFields />` som begge skjemaene bruker.
> - Feltnavnene er faste: honeypot `website` (skjult, `tabIndex={-1}`, `autoComplete="off"`) og `startedAt`, som settes med `Date.now()` når komponenten er lastet i nettleseren (aldri på serveren). `id`-er lages med `useId()`.
> - Minstetiden er `SPAM_MIN_MS` fra `config.ts` (standard 3000). Playwright starter appen med `SPAM_MIN_MS=0`; minstetiden testes i Vitest.
> - Stoppes en innsending, svarer funksjonen `{ ok: false, error: 'SPAM' }` med en nøytral tekst («Prøv igjen, eller ring …»). Skjemaet beholder innholdet. Aldri falsk bekreftelse.

Kostnad: én fil og én komponent, begge små.

---

## H-5 — Testoppsett, avhengigheter og migrasjoner fra to grener (høy)

**Enhet A:** Story «Bestilling: lagre og sende» med Vitest-tester.
**Enhet B:** Story «Kontakt: lagre og sende» med Vitest-tester, bygget i en annen gren samtidig.
**Enhet C:** Story «Admin» som kaller funksjoner fra begge.

**Hvordan begge følger spinen og likevel kolliderer:**

1. **Hvordan tjenestene får databasen og e-posten.** AD-3 sier at ingen annen kode åpner en databasetilkobling enn `src/server/db`, og AD-12 sier at testene bruker PGlite i minnet og en falsk e-post som kan feile. A lar `booking.ts` importere `db` fra `client.ts` og mocker modulen med `vi.mock` i testen. B skriver `createContact(input, { db, email })` og sender inn avhengighetene. C må kalle to tjenester med to ulike mønstre, og testene til C kan ikke gjenbruke noe av oppsettet.
2. **Testdatabasen.** A lager tabellene i testen med `drizzle-kit push`, B kjører migrasjonsfilene. Testene kan da gå grønt mot et skjema som ikke finnes i migrasjonene.
3. **Migrasjoner fra to grener.** A og B kjører `drizzle-kit generate` fra samme `main`. Begge lager `0001_*.sql` og endrer `meta/_journal.json` og øyeblikksbildet. Den andre PR-en får konflikt i journalen. Løser ML konflikten for hånd, blir kjeden av øyeblikksbilder feil, og neste `generate` lager en feil migrasjon. AD-3 («bare migrasjoner fra drizzle-kit») og AD-13 (én gren per story) er begge fulgt.
4. **Én prosess per PGlite-mappe.** PGlite i `data/` tåler bare én prosess. `npm run unsent` eller `create-admin` kjørt mens `npm run dev` går, åpner samme mappe fra en annen prosess. Begge går gjennom `src/server/db`, så AD-3 er fulgt. I tillegg kan Next.js' omlasting i utvikling åpne PGlite flere ganger i samme prosess.

**Forslag (strammere AD-3 og AD-12):**

> - Alle funksjoner i `services` tar avhengighetene som siste parameter: `deps: Deps = defaultDeps`, der `Deps = { db: Db; email: EmailSender }`. `defaultDeps` ligger i `src/server/services/deps.ts`.
> - Testene lager avhengighetene med `createTestDeps()` fra `src/server/testing/test-deps.ts`. Den lager en ny PGlite i minnet, kjører **de samme migrasjonsfilene** (`migrate()` fra Drizzle) og gir en falsk `EmailSender` med `failNext()`. Ingen `vi.mock` av databasen, ingen `push`.
> - Alle tabellene i versjon 1 (`booking`, `contact_message` og Better Auths tabeller) lages i én migrasjon i fundament-storyen (T-0). Må en senere story endre skjemaet, flettes `main` inn først, egen migrasjon slettes og lages på nytt med `generate`. Migrasjonsfiler redigeres aldri for hånd, og bare én åpen PR om gangen endrer `schema.ts`.
> - `client.ts` holder én PGlite-instans på `globalThis`. Skriptene stopper med en tydelig melding hvis appen kjører, og README sier at `npm run dev` må stoppes først.

Kostnad: én hjelpefil for testene og én regel for migrasjoner. Spar tid senere.

---

## H-6 — Kontaktopplysninger: AD-6 og FR-21 mot AD-7 og AD-2 (høy)

**Enhet A:** Story «Bunnseksjonen» (telefonnummer som lenke på alle sider, FR-22, sammen med kontaktskjemaet, som er en klientkomponent).
**Enhet B:** Story «Kontakt-siden» (FR-21).

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-6 sier at **all** brukersynlig tekst kommer fra `content.json`, og PRD FR-21 sier at e-post og telefon «hentes fra Innholdsfilen». AD-7 sier at de leses fra `CONTACT_EMAIL` og `CONTACT_PHONE` i `config.ts`. A følger AD-6 og FR-21 og legger telefonnummeret i `content.json`. B følger AD-7 og leser fra `config.ts`. Nå står nummeret to steder, og de kan vise ulikt, som er akkurat det AD-7 skulle hindre.
- AD-2 nevner ikke `config.ts` blant det visningen ikke får importere, men diagrammet har ingen pil fra Visning til Miljøverdier, og `config.ts` har `server-only`. B importerer `config.ts` i en Server Component (tillatt etter teksten). A trenger nummeret inne i en klientkomponent, får feil fra `server-only`, og lager en Server Function `getContact()` i stedet. To ulike veier til samme verdi, og en av dem gjør en nettverksforespørsel for hver side.

**Forslag (strammere AD-7, og rett FR-21 i PRD):**

> `content.json` har ingen felt for e-post eller telefon. `src/server/config.ts` eksporterer `publicContact = { email, phone }`. Det er den eneste verdien fra `config.ts` som visningen kan importere, og bare i Server Components; klientkomponenter får den som prop. Diagrammet får en pil V → CFG merket «bare `publicContact`». FR-21 endres til «hentes fra miljøverdiene (AD-7)».

Kostnad: én eksport og én setning i PRD.

---

## H-7 — Tjenestens `slug`, pris og innholdsfila redigert fra flere stories (middels)

**Enhet A:** Story «Tjenestesider» (`/tjenester/[slug]`, lenke til bestilling, FR-6, FR-31).
**Enhet B:** Story «Bestillingsskjema» (forhåndsvalg, prisen som lagres).
**Enhet C:** Story «Galleri» (tjenestenavn under bildet, filter, FR-16).

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-6 sier at `slug` brukes i adresser, skjemaer og databasen, men verdiene står ikke noe sted. Konvensjonen sier engelsk i kode og norsk i adresser. A velger `boligfoto` (norsk adresse), B velger `real-estate-photo` (engelsk kode). EXPERIENCE bruker `?service=` som parameter, mens adressene skal være norske. A lenker til `/bestill?service=video`, B leser `?tjeneste=`.
- **Prisen.** Konvensjonen sier at bestillingen lagrer prisen slik den var. B legger prisen i et skjult skjemafelt (prisen kommer da fra nettleseren og kan endres), en annen agent slår den opp på serveren. Siden `actions` ikke får lese `src/content` (bare `services` gjør det), validerer `schemas.ts` `serviceSlug` bare som `z.string()`. `booking.ts` gjør `services.find(...)!.price` og krasjer på en ukjent `slug`, som gir et unntak i stedet for `{ ok: false }`.
- **Innholdsfila.** A, B og C endrer alle `content.json` og `src/content/schema.ts` samtidig i hver sin gren. Hver lager sin egen toppstruktur (`pages.services`, `servicesPage`, `services`), og Galleri viser til tjenesten med **navnet** («Boligfoto») mens tjenestesidene bruker `slug`. Fletting gir konflikter, og en ny pris eller et nytt navn må endres flere steder, som FR-29 skulle hindre.

**Forslag (strammere AD-6):**

> - De fire `slug`-ene er faste og endres aldri: `boligfoto`, `video`, `tomt-naeringsbygg`, `annet-dronefoto`. Tjenestesidene ligger på `/tjenester/<slug>`, bestilling på `/bestill?tjeneste=<slug>` (uten parameter: `boligfoto`).
> - Alt i `content.json` som viser til en tjeneste, bruker `slug`, aldri navnet. Zod-skjemaet sjekker at hver slik `slug` finnes i `services`.
> - Prisen kommer aldri fra skjemaet. `booking.ts` slår opp tjenesten og prisen fra `src/content` og svarer `{ ok: false, fieldErrors: { serviceSlug: … } }` hvis `slug` er ukjent.
> - Fundament-storyen (T-0) lager hele toppstrukturen i `schema.ts` (`site`, `nav`, `services`, `pages.<side>`, `forms`, `errors`, `emails`, `faq`, `gallery`, `footer`). Senere stories fyller bare inn under sin egen nøkkel.

Merk: EXPERIENCE.md bruker `?service=`. Velger ML å beholde det, må konvensjonen om norske adresser få et unntak. Uansett må ett navn stå i spinen.

---

## H-8 — Miljøverdier: navn, innlesing og bibliotek som leser `process.env` selv (middels)

**Enhet A:** Story «Oppsett og config» (`config.ts`, `.env.example`, oppsettkommandoen).
**Enhet B:** Story «Innlogging» (Better Auth).
**Enhet C:** Skriptene og Vitest.

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-11 sier at alle miljøverdier leses i `config.ts` og ingen andre steder. Better Auth leser `BETTER_AUTH_SECRET` og `BETTER_AUTH_URL` direkte fra `process.env` hvis de ikke sendes inn. B lar biblioteket gjøre det (B har ikke skrevet `process.env` selv), og verdiene går dermed utenom Zod-kontrollen i A.
- Navnene står ikke i spinen bortsett fra `EMAIL_MODE`, `CONTACT_EMAIL` og `CONTACT_PHONE`. A kaller databasemappen `DATABASE_URL`, en annen agent `PGLITE_DIR`. B kaller admin-verdiene `ADMIN_USER` og `ADMIN_PASS`, skriptet venter `ADMIN_EMAIL` og `ADMIN_PASSWORD`.
- Next.js leser `.env` selv, men `tsx` og Vitest gjør det ikke. `create-admin` kjører uten verdier og lager en admin med standardpassordet, eller stopper.
- AD-11 sier «en oppsettkommando», men ikke hvilken eller hva den gjør. A lar `config.ts` ha standarder for alt (ingen `.env` trengs). B krever `BETTER_AUTH_SECRET` uten standard. Sensor får en feil på en ren maskin.

**Forslag (strammere AD-11):**

> - Fullstendig liste, med standard i `.env.example`: `DATABASE_DIR` (`./data/pglite`), `EMAIL_MODE` (`file`), `MAIL_OUT_DIR` (`./mail-out`), `CONTACT_EMAIL`, `CONTACT_PHONE`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `BETTER_AUTH_SECRET` (en lokal verdi merket «bytt ved lansering»), `BETTER_AUTH_URL` (`http://localhost:3000`), `SPAM_MIN_MS` (`3000`). Nye verdier legges til i spinen, `.env.example` og `config.ts` i samme PR.
> - Better Auth får `secret` og `baseURL` fra `config.ts`, ikke fra `process.env`.
> - Oppsettkommandoen er `npm run setup`: kopierer `.env.example` til `.env` hvis den mangler, kjører migrasjonene og `create-admin`. Skriptene kjøres med `tsx --env-file=.env` (sjekk at flagget virker med valgt `tsx`-versjon), Vitest setter testverdier i `vitest.config.ts`.

---

## H-9 — Better Auth: `create-admin` mot stengt registrering, og hva «admin» betyr (middels)

**Enhet A:** Story «Innlogging» (Better Auth-oppsett med `emailAndPassword: { enabled: true, disableSignUp: true }`).
**Enhet B:** Story «`npm run create-admin`».
**Enhet C:** Story «Admin: send på nytt» (Server Function med `requireAdmin()`).

**Hvordan begge følger spinen og likevel kolliderer:**

- AD-9 sier at åpen registrering er slått av og at admin lages med en kommando. B kaller `auth.api.signUpEmail(...)`, som trolig avvises fordi A har slått av registrering. B «fikser» det ved å slå registrering på igjen, eller ved å skrive brukeren rett i tabellen med egen passordhash (egenlaget passordlogikk, som AD-9 skulle hindre).
- `requireAdmin()` er ikke definert. A lar den sjekke bare at det finnes en økt. Kommer registreringen noen gang på igjen, er alle som registrerer seg, admin. I en adminside skal den sende videre til innlogging (`redirect()`, som kaster), i en Server Function skal den gi `{ ok: false }` (konvensjonen: ingen unntak til nettleseren). C pakker alt i `try/catch` for å følge konvensjonen og fanger dermed også `redirect`.
- Innloggingsskjemaet: én agent bruker Better Auths klient i nettleseren mot API-ruten, en annen en Server Function med `auth.api.signInEmail`. Den siste trenger tillegget `nextCookies()` for at cookien skal settes. Begge følger AD-1.

**Forslag (strammere AD-9):**

> - `src/server/auth` eksporterer to hjelpere: `requireAdminPage()` (sender til `/admin/logg-inn` med `redirect()`) og `getAdminOrNull()` for Server Functions, som da svarer `{ ok: false, error: 'UNAUTHORIZED' }`. Begge krever en gyldig økt **og** at brukerens e-post er lik `ADMIN_EMAIL`.
> - Innlogging skjer med en Server Function som kaller `auth.api.signInEmail`, med `nextCookies()` slått på. Ingen Better Auth-klient i nettleseren.
> - `create-admin` lager brukeren gjennom Better Auth (ikke egen hash). Hvordan det gjøres med stengt registrering, prøves første byggedag sammen med PGlite (se memloggen) og skrives inn her.

---

## H-10 — Ønsket dato, e-posttekster og `mail-out/`-formatet (lav)

**Enhet A:** Story «Bestilling: lagre og sende».
**Enhet B:** Story «Adminliste» og story «Playwright: bestilling».

**Hvordan begge følger spinen og likevel kolliderer:**

- Konvensjonen sier at tidspunkter lagres som `timestamptz` i UTC. A lagrer ønsket dato som `timestamptz` ved midnatt norsk tid (23:00 UTC dagen før). B viser bare datoen og formaterer i UTC, og datoen vises én dag for tidlig. «Ikke i fortiden» (FR-9) sjekkes i UTC av én og i norsk tid av en annen.
- AD-6 sier at ingen **komponent** skriver brukersynlig tekst i koden. E-postene lages i `services`, som ikke er komponenter. A skriver e-postteksten i `booking.ts`, en annen agent legger den i `content.json`.
- AD-5 sier at testmodus skriver til `mail-out/`, men ikke i hvilket format. Playwright (B) skal sjekke at e-posten til Andreas har alle fem felt (FR-11). A skriver `.eml`, B leter etter `.json`.

**Forslag (nye linjer i konvensjonstabellen):**

> - Ønsket dato er en kalenderdato: kolonnetype `date`, verdien `YYYY-MM-DD`. «I dag» regnes i Europe/Oslo.
> - Teksten i e-postene står i `content.json` under `emails`, med plassholdere som `{name}`.
> - Testmodus skriver én fil per e-post: `<MAIL_OUT_DIR>/<ISO-tid>-<type>.json` med `{ to, subject, text }`. Playwright kjører med egen `DATABASE_DIR` og `MAIL_OUT_DIR` under `data/e2e/`, som tømmes før hver kjøring.

---

## T-0 — Billigste samlede tiltak: fundament-story før alt annet

Mange av hullene over oppstår fordi to stories begge må lage den samme delte filen. Hvis én story (story 0) lager disse filene før andre grener startes, forsvinner de fleste sammenstøtene uten flere regler:

1. `src/server/db/schema.ts` med alle tabeller, feltnavnene fra H-2 og `pgEnum('email_status')`, og én migrasjon (H-2, H-3, H-5).
2. `src/server/actions/result.ts` med `ActionResult` og `ErrorCode` (H-2).
3. `src/server/actions/spam.ts` og `src/components/spam-fields.tsx` (H-4).
4. `src/server/services/deps.ts` og `src/server/testing/test-deps.ts` (H-5).
5. `src/server/config.ts` og `.env.example` med hele listen, og `npm run setup` (H-8).
6. `src/content/schema.ts` med toppstrukturen og de fire `slug`-ene (H-7).
7. `vitest.config.ts` med alias for `server-only`, og `tsx --conditions=react-server` i skriptene (H-1).
8. Første byggedag: prøv PGlite + Drizzle + Better Auth + `create-admin` sammen (H-9, memloggens antakelse).

**Forslag til regel (tilføyelse til AD-13):**

> Story 0 (fundament) flettes før andre story-grener startes. Den eier filene i listen over. Senere stories endrer dem bare i en egen, liten PR, ikke som del av en funksjonsstory.

## Ikke funnet som hull

- Lagrekkefølgen i AD-4 (lagre før sending, hva kunden ser) er presis nok, bortsett fra steg 4 ved feil (H-3).
- AD-10 (ingen lagring i nettleseren) og konvensjonene for bevegelse, farger og beløp ga ingen kollisjoner mellom to stories.
- AD-5 (ett e-postgrensesnitt) holder, bortsett fra filformatet (H-10) og hvordan den falske utgaven sendes inn (H-5).
