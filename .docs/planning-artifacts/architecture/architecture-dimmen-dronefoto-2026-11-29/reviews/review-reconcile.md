---
title: 'Review: avstemming av arkitekturspinen mot PRD, addendum og UX'
reviewed: ARCHITECTURE-SPINE.md (updated 2026-12-06, ikke committet)
date: 2026-12-06
inputs:
  - ../../../prds/prd-dimmen-dronefoto-2026-11-22/prd.md
  - ../../../prds/prd-dimmen-dronefoto-2026-11-22/addendum.md
  - ../../../ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md
  - ../../../ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md (bare skumlest)
  - ../.memlog.md
---

# Review: avstemming (reconcile)

## Konklusjon

Spinen dekker backend-løpet godt (lagring, e-post, spamvern, admin, kjørbarhet), men flere stille krav fra PRD og EXPERIENCE har ikke landet: ytelse og gjengivelse (NFR-1, SM-4, SM-C2), droneovergangen med 0,4 s-grensen (FR-33, Q-22), tilgjengelighet i skjemaene (NFR-3), adressekontrakten med `?service=`, og to punkter EXPERIENCE eksplisitt overlot til arkitekturen (åpent punkt 6 og 7). I tillegg har spinen to interne motsetninger som vil stoppe byggingen: AD-2 mot AD-7 (hvordan kontaktopplysningene når visningen) og `import 'server-only'` mot Vitest og `scripts/`. Ingen funn er kritiske, men sju er høye.

Kjent og bevisst: FR-38 (adminside) overstyrer «ingen adminside» i PRD FR-36. Det er ikke regnet som funn. Stedene som må oppdateres, står i siste del.

Linjenumre i spinen viser til versjonen datert 2026-12-06.

## Oversikt

| ID | Alvor | Kort |
| --- | --- | --- |
| R-1 | Høy | Ingen regel for gjengivelse (statisk/server) og innhold uten JavaScript; NFR-1 ikke bundet |
| R-2 | Høy | Droneovergangen: mekanisme, 0,4 s, 4 s-grensen og «ikke ved første innlasting» mangler |
| R-3 | Høy | Tidsjekken mot spam: terskel og målemåte ikke valgt (EXPERIENCE åpent punkt 6) |
| R-4 | Høy | AD-2 forbyr visningen å lese `config.ts`, men AD-7 krever at kontaktopplysninger vises på alle sider |
| R-5 | Høy | `import 'server-only'` i hver fil i `src/server` stopper Vitest og `scripts/` |
| R-6 | Høy | PGlite tåler ikke flere prosesser på samme `data/`; Better Auth + PGlite er ubekreftet uten reserve i spinen |
| R-7 | Høy | Adressekontrakten mangler: sideliste, `?service=`, slug-verdier, standard og ugyldig verdi |
| R-8 | Middels | NFR-3 ikke bundet: statusregioner, feltfeil og fokus i skjemaene |
| R-9 | Middels | Bilder: skalering, GPS-fjerning og formater (FR-18, NFR-1) uten regel |
| R-10 | Middels | Ønsket dato: tidssone i valideringen og datatype; ERD mangler feltene |
| R-11 | Middels | Dobbel innsending etter feil når bestillingen faktisk er lagret |
| R-12 | Middels | Pris i bestillingen: må slås opp på serveren fra `slug` |
| R-13 | Middels | AD-6 «all brukersynlig tekst fra content.json» kolliderer med feilmeldinger, e-posttekster, admin og miljøverdier |
| R-14 | Middels | Personvern: lagringstid utsatt mot FR-24 (Must), innsyn og sletting, persondata i terminal |
| R-15 | Middels | Felles sideramme: offentlig vs. admin, bestillingsknapp skjult på `/bestill`, 404, innloggingsside |
| R-16 | Middels | «Én oppsettkommando» er ikke definert (migrasjoner, admin, Playwright-nettlesere, `.env`) |
| R-17 | Middels | Testplanen dekker ikke NFR-3, FR-1, FR-13 eller måling av SM-4 |
| R-18 | Lav | NFR-7 og FR-7: sidetitler, beskrivelser og strukturert data uten regel |
| R-19 | Lav | `binds` utelater NFR-1, 2, 3, 6, 7, 8 uten forklaring |
| R-20 | Lav | Klokkeslettet i bekreftelsen: hvem setter det, og svaret `{ ok: true }` har det ikke |
| R-21 | Lav | Zod-skjemaet for content.json bør håndheve krav fra FR-2, FR-16, FR-18 |
| R-22 | Lav | Status for e-posten til kunden (steg 4) lagres ikke |
| R-23 | Lav | NFR-5 vertsuavhengighet: Next-funksjoner krever Node-server |
| R-24 | Lav | EXPERIENCE nevner videoklipp på Video-tjenesten; spinen og Q-21 sier ingen video |
| R-25 | Lav | Forutsetningen «design/forslag-b flettes til main før bygging» står bare i memlog |

## Funn

### R-1 — Ingen regel for gjengivelse og innhold uten JavaScript (Høy)

- **Mangler:** Spinen sier ikke om de offentlige sidene forhåndsgjengis (statisk) eller gjengis på serveren per forespørsel, og ikke at de skal være lesbare uten JavaScript. NFR-1 (LCP ≤ 2,5 s, CLS ≤ 0,1, hovedbildet først), SM-4 og SM-C2 er ikke bundet av noen AD. EXPERIENCE overlot spørsmålet uttrykkelig til arkitekturen.
- **Kilde:** EXPERIENCE «Åpne punkter» 7 (l. 310) og «State Patterns», Manglende JavaScript (l. 147); PRD §4.10 NFR-1 (l. 459), §7 SM-4 og SM-C2 (l. 512, 518); DESIGN «Typography» (l. 241: «Ingen nettfonter (NFR-1)»); spinen `binds` (l. 11).
- **Forslag:** Ny AD, for eksempel «AD-14 — Offentlige sider gjengis på serveren og virker uten JavaScript»: offentlige sider er Server Components som forhåndsgjengis ved bygging fra `content.json`; klientkomponenter (`'use client'`) bare for bevegelse, meny, lightbox, galleri-filter og skjemaenes tilstand; innhold, meny, FAQ og tjenesteliste virker uten JavaScript; ingen nettfonter (heller ikke `next/font/google`); hovedbildet lastes med prioritet. Bind NFR-1 og SM-C2.

### R-2 — Droneovergangen mangler mekanisme og tidsgrenser (Høy)

- **Mangler:** AD-10 sier bare at overgangen bygges uten lagring. Spinen sier ikke hvordan, og har ikke tidsgrensene: sidebytte etter ca. 0,4 s (Q-22), drone ut senest etter 0,6 s, sløret alltid borte innen 4 s, ingen ventetid med `prefers-reduced-motion`, unntak for ny fane, Ctrl/Cmd/Shift-klikk, nedlasting, anker og eksterne lenker, og at tilbake/frem også gjelder. Uten lagring er den farlige løsningen å legge sløret i server-HTML-en, men da dekker det også første innlasting fra Google, som skader LCP (NFR-1, SM-C2) og strider mot «ingen glimt»-hensikten. Landingslysene (FR-37) får ikke forlenge ventetiden.
- **Kilde:** PRD FR-33 (l. 383–392), Q-22 (l. 556), FR-37 (l. 411–420), SM-C2 (l. 518); EXPERIENCE «Interaction Primitives», Droneovergang (l. 166); addendum §2 (l. 104); spinen AD-10 (l. 112), konvensjonen «Bevegelse» (l. 142).
- **Forslag:** Egen AD for sidebytte: overgangen gjelder bare klientnavigasjon i appen (én felles komponent i rot-layouten som fanger interne lenker, venter ca. 400 ms og kaller ruteren), aldri første innlasting; sløret er `aria-hidden` og fjernes alltid innen 4 s; tilbake/frem viser bare ut-animasjonen (popstate kan ikke utsettes); unntakene over; ingen ventetid med redusert bevegelse; adminsidene har ikke overgang. Skriv tallene (0,4 s, 0,6 s, 4 s) inn i regelen, så de kan testes.

### R-3 — Tidsjekken mot spam: terskel og målemåte ikke valgt (Høy)

- **Mangler:** AD-8 sier «en minstetid fra skjemaet ble vist», men ikke hvem som måler tiden (nettleseren eller serveren), hvilken terskel, eller at den må tåle autofyll på telefon (UJ-1: hele skjemaet fylt på noen sekunder). EXPERIENCE ber arkitekturen velge terskel. Hvis tiden måles med JavaScript, virker skjemaet ikke uten JavaScript; hvis tidspunktet settes av serveren i et skjult felt, kan det virke uten (se R-1).
- **Kilde:** EXPERIENCE «Åpne punkter» 6 (l. 309), «State Patterns» Manglende JavaScript (l. 147); PRD FR-14 (l. 236–241); addendum §2 Skjema (l. 87); spinen AD-8 (l. 100).
- **Forslag:** Legg til i AD-8: serveren skriver tidspunktet i et skjult felt når skjemaet gjengis; Server Function avviser innsendinger raskere enn en fast terskel (for eksempel 3 s, lest fra én konstant) og eldre enn for eksempel 24 t; avvist innsending gir samme svar som en vanlig feil (ikke avslør spamsjekken); terskelen testes med et autofyll-scenario. Avgjør samtidig om skjemaene skal virke uten JavaScript (Server Functions i `<form action>` gjør det mulig), og oppdater EXPERIENCE etter valget.

### R-4 — AD-2 og AD-7 motsier hverandre om kontaktopplysningene (Høy)

- **Motsetning:** AD-7 sier at e-post og telefon leses fra `CONTACT_EMAIL` og `CONTACT_PHONE` i `src/server/config.ts` og vises på Kontakt. FR-22 krever telefonlenken i bunnseksjonen på alle sider, og feilmeldingene i begge skjemaene skal ha telefon og e-post. Men AD-2 og diagrammet lar `src/app` og `src/components` bare importere Server Functions fra `src/server/actions` og lese `src/content`. Visningen har dermed ingen lovlig vei til verdiene. PRD FR-21 sier dessuten at verdiene hentes fra Innholdsfilen.
- **Kilde:** spinen AD-2 (l. 64), AD-7 (l. 94), diagrammet (l. 37–50); PRD FR-21 (l. 325), FR-22 (l. 331); EXPERIENCE «Eksempeltekster», Sending feilet (l. 93).
- **Forslag:** Velg én lovlig vei og skriv den inn: for eksempel en offentlig, skrivebeskyttet funksjon `getPublicContact()` i `src/server/config.ts` som Server Components i `src/app` får importere (legg pilen V → CFG i diagrammet og unntaket i AD-2), eller la `src/content/index.ts` slå sammen innhold og offentlige kontaktverdier. Si også at verdiene leses ved bygging hvis sidene forhåndsgjengis (endring krever ny bygging), og før FR-21 inn i listen over PRD-endringer.

### R-5 — `import 'server-only'` stopper Vitest og skriptene (Høy)

- **Motsetning:** AD-2 krever `import 'server-only'` øverst i hver fil i `src/server`. Pakken kaster en feil når den importeres utenfor React Server-miljøet, altså i Vitest (AD-12 tester `services`, Zod-skjemaer og tilgangskontroll) og i `scripts/create-admin.ts` og `scripts/unsent.ts`, som må bruke `src/server/db` (AD-3). AD-2 sier i tillegg at `services` ikke kjenner Next.js, men `server-only` er en Next/React-pakke.
- **Kilde:** spinen AD-2 (l. 64), AD-3 (l. 70), AD-12 (l. 124), Structural Seed `scripts/` (l. 178).
- **Forslag:** Presiser i AD-2: `server-only` brukes i filer som kan nås fra visningen (`actions`, `auth`, `config.ts`), eller i alle filer med en fast løsning for test og skript (Vitest-alias av `server-only` til en tom modul, og skriptene kjøres med `--conditions=react-server`). Skriv valget inn, så den første storyen ikke oppdager det.

### R-6 — PGlite og flere prosesser; Better Auth + PGlite ubekreftet (Høy)

- **Mangler:** PGlite er en innebygd database i én prosess. `npm run unsent` og `npm run create-admin` mens `npm run dev` kjører, eller Playwright mot en dev-server som deler `data/`, åpner samme mappe fra to prosesser. Next.js i utviklingsmodus kan også lage flere instanser ved hot reload. Memloggen sier at samspillet PGlite–Next.js skal testes tidlig, og at Better Auth + Drizzle mot PGlite ikke er bekreftet i noen kilde, med iron-session som reserve. Ingen av delene står i spinen.
- **Kilde:** `.memlog.md` l. 48 («Samspill PGlite og Next.js skal sjekkes … og testes tidlig») og l. 67 (Better Auth-antakelse og reserve); spinen AD-3 (l. 70), AD-9 (l. 106).
- **Forslag:** Legg til i AD-3: én PGlite-instans per prosess (lagret på `globalThis` i `client.ts`); skriptene krever at dev-serveren er stoppet, eller går mot en egen kopi; Playwright bruker egen `data/`-mappe eller database i minnet. Legg risikoen og reserven inn i AD-9 eller som Deferred/åpen risiko med «testes første byggedag».

### R-7 — Adressekontrakten mangler (Høy)

- **Mangler:** Spinen sier at tjenestens `slug` brukes i adresser, skjemaer og database, men ikke hvilke adresser som finnes, hvilke slug-verdier, navnet på parameteren eller hva som skjer uten eller med ugyldig verdi. Det er nettopp en kontrakt mellom deler som bygges hver for seg (Forside, Tjenester, tjenestesider, Galleri, `/bestill`). Konvensjonen «Adresser (URL-er) på norsk» kolliderer med `?service=`, som PRD og EXPERIENCE bruker.
- **Kilde:** EXPERIENCE «Information Architecture» (l. 30–45, sti-antakelsen l. 45), «Interaction Primitives» Forhåndsvalg (l. 161), Galleri `?kategori=` (l. 126); PRD FR-6 (l. 154–161), FR-13 (l. 227); addendum §5 (l. 157); spinen AD-6 (l. 88), konvensjonen «Språk» (l. 136).
- **Forslag:** Ny rad under Consistency Conventions eller egen AD med sidelisten: `/`, `/tjenester`, `/tjenester/[slug]`, `/galleri`, `/om-oss`, `/kontakt`, `/bestill`, `/personvern`, 404, `/admin`, innloggingssiden. Slug-verdiene `boligfoto`, `video`, `tomt-naeringsbygg`, `annet-dronefoto` kommer fra `content.json`. `/bestill?service=<slug>` forhåndsvelger; uten eller med ukjent verdi er `boligfoto` valgt (FR-6); `/galleri?kategori=<slug>`. Gjør et bevisst unntak fra «adresser på norsk» for `service` (eller bytt til `?tjeneste=` og oppdater EXPERIENCE).

### R-8 — NFR-3 i skjemaene er ikke bundet (Middels)

- **Mangler:** Konvensjonene nevner bare bevegelse. EXPERIENCE har detaljerte regler som går på tvers av bestilling og kontaktskjema: status- og feilregion finnes tomme fra sidelasting, `aria-disabled` (ikke `disabled`) under sending, `readonly` på feltene, `aria-invalid` og `aria-describedby`, fokus på første ugyldige felt, fokus til bekreftelsen bare i bestillingen. Svaret `{ ok: false, fieldErrors }` er kontrakten som skal drive dette, men spinen kobler dem ikke. `lang="nb"` og hopp-lenker hører til felles layout.
- **Kilde:** PRD NFR-3 (l. 461); EXPERIENCE «Statusmeldinger» (l. 191–201), «State Patterns» (l. 137–142), «Accessibility Floor» (l. 174–189); spinen konvensjonen «Svar fra Server Functions» (l. 140).
- **Forslag:** Bind NFR-3. Legg til en konvensjon: begge skjemaene bruker én felles skjemakomponent som oversetter `fieldErrors` (nøkkel = feltnavn) til `aria-invalid`/`aria-describedby`, har tomme status- og feilregioner fra start og følger tilstandene i EXPERIENCE. `fieldErrors` sin form (feltnavn → én norsk melding) skrives inn.

### R-9 — Bilder uten regel (Middels)

- **Mangler:** FR-18 krever skalerte bilder uten GPS/EXIF og alternativ tekst; NFR-1 og addendum krever forhåndsgenererte størrelser, `width`/`height`, `srcset` og hovedbildet uten lazy loading. Alle 24 originaler har GPS. Spinen nevner bare `public/bilder/`. Det er uavklart om `next/image` brukes (krever bildeoptimalisering på serveren) eller ferdige filer.
- **Kilde:** PRD FR-18 (l. 282–289), NFR-1 (l. 459); addendum §2 Bilder (l. 96–98); spinen Structural Seed (l. 180).
- **Forslag:** Regel: originaler legges aldri i repoet; et skript i `scripts/` skalerer og fjerner metadata før filene legges i `public/bilder/`; en Vitest-test sjekker at ingen fil i `public/bilder/` har GPS-data; alle bilder har faste mål (DESIGN «Layout & Spacing», l. 268). Velg `next/image` eller vanlige `<img>` med `srcset`.

### R-10 — Ønsket dato: tidssone og datatype; ERD mangler felt (Middels)

- **Mangler:** FR-9 krever at datoen ikke ligger i fortiden. Serveren kjører i UTC; uten regel avvises eller godtas feil dato mellom midnatt og kl. 01/02 norsk tid. Konvensjonen «ID-er og tid» gjelder tidspunkter, ikke en kalenderdato. ERD-en viser verken adresse, ønsket dato, navn, e-post, telefon eller meldingstekst; den sier bare at feltene «følger FR-8 og FR-22».
- **Kilde:** PRD FR-9 (l. 194–200), FR-36 (l. 248–250); EXPERIENCE Skjemafelt (l. 121: `min` = i dag); spinen konvensjonen «ID-er og tid» (l. 138), ERD (l. 185–202).
- **Forslag:** Konvensjon: ønsket dato lagres som `date` (ikke `timestamptz`), og «i dag» regnes i Europe/Oslo både i nettleseren og på serveren. Fyll ut ERD-en med alle felt og typer.

### R-11 — Dobbel innsending etter feil (Middels)

- **Mangler:** Når steg 2 i AD-4 svikter, er bestillingen lagret (`failed`), men kunden ser en feilmelding, beholder innholdet og trykker igjen (FR-10, UJ-1). Det gir to lagrede bestillinger, og senere to e-poster til Andreas. Dobbeltrykk under sending er bare stoppet i nettleseren (EXPERIENCE Send-knapp).
- **Kilde:** PRD FR-10 (l. 207), UJ-1 kant (l. 51); EXPERIENCE Send-knapp (l. 111); spinen AD-4 (l. 76).
- **Forslag:** Gi hvert skjema en innsendings-ID som lages når skjemaet gjengis, lagre den med unik indeks, og la et nytt forsøk med samme ID prøve steg 2–3 på nytt i stedet for å lagre på nytt. Alternativt: skriv uttrykkelig at duplikater godtas i versjon 1 og at admin ser dem.

### R-12 — Prisen i bestillingen må slås opp på serveren (Middels)

- **Mangler:** Konvensjonen «Beløp» sier at bestillingen lagrer prisen slik den var, men ikke at serveren slår den opp i `content.json` ut fra `slug`. Uten regelen kan noen sende prisen fra nettleseren. Ukjent `slug` er heller ikke nevnt.
- **Kilde:** spinen konvensjonen «Beløp» (l. 139), AD-6 (l. 88); PRD FR-4 (l. 138), FR-29 (l. 447).
- **Forslag:** Legg til: skjemaet sender bare `slug`; Zod-skjemaet godtar bare kjente slugs; `services` slår opp pris og navn i innholdet.

### R-13 — AD-6 «all brukersynlig tekst fra content.json» er for absolutt (Middels)

- **Motsetning:** AD-6 forbyr brukersynlig tekst i koden. Men feltfeilene (EXPERIENCE «Eksempeltekster») ligger naturlig i Zod-skjemaene i `src/server/actions/schemas.ts`; e-posten til Andreas og bekreftelsen til kunden (FR-11, FR-12) er tekst; adminsiden har tekst; og kontaktverdiene kommer fra miljøverdier (AD-7). Byggere vil tolke regelen ulikt.
- **Kilde:** spinen AD-6 (l. 88), AD-7 (l. 94), AD-8 (l. 100); EXPERIENCE «Eksempeltekster» (l. 86–100); PRD FR-12 (l. 218–223).
- **Forslag:** Si hvor hver teksttype bor: feilmeldinger og e-postmaler i `content.json` (Zod-skjemaene henter meldingene derfra) eller i én fil `src/server/messages.ts`; admin-tekst kan stå i koden; kontaktverdier fra miljøverdier (unntak fra AD-6).

### R-14 — Personvern: lagringstid, innsyn og sletting, persondata i terminalen (Middels)

- **Mangler:** FR-24 er Must og krever at erklæringen sier hvor lenge opplysningene lagres. Spinen utsetter lagringstid til «før lansering», så erklæringen ved innlevering mangler et innhold PRD krever. Q-10 spør også hvordan opplysninger slettes eller hentes ut; adminsiden viser dem, men ingen sletting finnes (bevisst valgt bort i memlog). AD-5 skriver hele e-posten til terminalen, mens konvensjonen sier «Personopplysninger logges ikke».
- **Kilde:** PRD FR-24 (l. 350–354), Q-10 (l. 528), §6.1 Must (l. 492), NFR-4 (l. 462); spinen AD-5 (l. 82), konvensjonen «Feil og logging» (l. 141), Deferred «Lagringstid» (l. 242).
- **Forslag:** Sett en foreløpig lagringstid (for eksempel 12 måneder) som erklæringen kan oppgi i versjon 1, og si at sletting og innsyn gjøres manuelt av ML på forespørsel (eventuelt et `npm run`-skript). Skriv at testmodus for e-post er unntatt loggregelen og aldri brukes i drift (config-kontrollen kan nekte `EMAIL_MODE=file` når `NODE_ENV=production`).

### R-15 — Felles sideramme for offentlige sider og admin (Middels)

- **Mangler:** FR-13 (bestillingsknapp på alle sider unntatt `/bestill`), FR-22 og FR-24 (bunnseksjon og personvernlenke på alle sider), droneovergangen og 404 (EXPERIENCE) er felles sideramme. Spinen sier ikke hvor rammen bor, eller at adminsidene og innloggingssiden ikke skal ha den. Adminsidene bør dessuten være `noindex`, ikke mellomlagres og gjengis per forespørsel. Innloggingssidens adresse står ikke.
- **Kilde:** PRD FR-13 (l. 227–233), FR-22 (l. 331), FR-24 (l. 354); EXPERIENCE «Information Architecture» (l. 57: 404), «State Patterns» (l. 152); spinen AD-9 (l. 106), Structural Seed (l. 168).
- **Forslag:** Legg til i Structural Seed: rutegrupper `src/app/(public)/layout.tsx` (toppfelt, bestillingsknapp, bunnseksjon, overgang) og `src/app/admin/layout.tsx` (egen enkel ramme, `robots: noindex`, dynamisk). `/bestill` skjuler bestillingsknappen. `not-found.tsx` i den offentlige rammen.

### R-16 — «Én oppsettkommando» er ikke definert (Middels)

- **Mangler:** AD-11 sier at `npm install`, «en oppsettkommando» og `npm run dev` er nok, men ikke hva oppsettet gjør. Det må minst kopiere `.env.example`, kjøre migrasjonene og eventuelt lage admin. Memloggen sier at README må ha nedlasting av Playwright-nettlesere. Det er uklart om `.env.example` skal ha et standard adminpassord i det offentlige repoet.
- **Kilde:** spinen AD-11 (l. 118), AD-9 (l. 106); `.memlog.md` l. 59; PRD NFR-9 (l. 467).
- **Forslag:** Gi kommandoen et navn (for eksempel `npm run setup`) og list stegene. Skriv at adminverdiene i `.env.example` bare er for lokal bruk og at config-kontrollen nekter dem i drift. Nevn `npx playwright install` for testene.

### R-17 — Testplanen dekker ikke flere testbare krav (Middels)

- **Mangler:** AD-12 nevner logikk og tre Playwright-løp. Ikke dekket: tilgjengelighet (NFR-3, for eksempel axe i Playwright), FR-1 (390 × 844 uten scrolling), FR-13 (aldri mer enn én fylt hovedknapp, knappen skjult på `/bestill`), FR-6 (`?service=`), redusert bevegelse, og hvor SM-4 (Lighthouse) måles.
- **Kilde:** PRD FR-1 (l. 104), FR-6, FR-13, NFR-3, SM-4 (l. 512); EXPERIENCE «Statusmeldinger» Test (l. 201); spinen AD-12 (l. 124).
- **Forslag:** Utvid AD-12 med: axe-sjekk på hver offentlig side; en Playwright-test for `?service=` og mobilvisning; Lighthouse kjøres manuelt mot `npm run build && npm start` før innlevering, med resultatet i README eller loggen.

### R-18 — Søkbarhet og strukturert data (Lav)

- **Mangler:** NFR-7 (unike titler og beskrivelser) og FR-7 (strukturert pris- og tjenestedata, ikke `LocalBusiness`) er ikke bundet. Kartet nevner FR-7 bare som del av sidene.
- **Kilde:** PRD FR-7 (l. 163–169), NFR-7 (l. 465); addendum §2 Lokal SEO (l. 109).
- **Forslag:** Én linje i AD-6 eller kartet: titler og beskrivelser per side og JSON-LD for tjenester lages fra `content.json` via Next.js `metadata`; ingen `LocalBusiness` før foretak finnes.

### R-19 — `binds` utelater flere NFR (Lav)

- **Mangler:** `binds` har NFR-4, 5, 9, men ikke NFR-1, 2, 3, 6, 7, 8. NFR-2 (360 px, nettlesere), NFR-6 (bokmål) og NFR-8 (tone) er riktignok mest UX, men en leser kan tro at de er glemt.
- **Kilde:** spinen frontmatter (l. 11); PRD §4.10 (l. 459–467).
- **Forslag:** Bind NFR-1 og NFR-3 (se R-1, R-8). Skriv én setning om at NFR-2, 6, 7 og 8 eies av DESIGN/EXPERIENCE og ikke krever arkitekturregler.

### R-20 — Klokkeslettet i bekreftelsen (Lav)

- **Mangler:** EXPERIENCE sier at nettleseren setter klokkeslettet (24-timers, ikke `toLocaleTimeString`); PRD sier at det viser når bestillingen ble sendt. Svaret `{ ok: true }` har ikke tidspunktet, og spinen sier ikke hvem som setter det. Ellers kan bekreftelsen og `created_at` vise ulike tider.
- **Kilde:** PRD FR-10 (l. 208); EXPERIENCE Bekreftelse (l. 112); spinen konvensjonen «Svar fra Server Functions» (l. 140).
- **Forslag:** Velg: nettleseren setter det (som EXPERIENCE), eller svaret blir `{ ok: true, sentAt }` formatert i Europe/Oslo.

### R-21 — Skjemaet for content.json kan håndheve innholdskrav (Lav)

- **Mangler:** Zod-skjemaet kan stoppe feil som PRD ellers bare sjekker for hånd: alternativ tekst er påkrevd (FR-18), hvert galleribilde har beskrivelse og gyldig tjeneste-`slug` (FR-16), minst tre bilder til forsiden (FR-2), fire tjenester med pris som heltall (FR-4), sosiale lenker valgfrie (FR-30).
- **Kilde:** PRD FR-2, FR-4, FR-16, FR-18, FR-30; spinen AD-6 (l. 88).
- **Forslag:** Nevn disse som eksempler på hva skjemaet håndhever.

### R-22 — Status for e-posten til kunden lagres ikke (Lav)

- **Mangler:** AD-4 lagrer bare status for e-posten til Andreas. Svikter steg 4, får kunden ingen e-post og ingen ser det, unntatt i serverloggen.
- **Kilde:** spinen AD-4 (l. 76); PRD FR-12 (l. 218–223).
- **Forslag:** Enten et eget felt (`customerEmailStatus`) som adminsiden viser, eller skriv uttrykkelig at feilen bare logges.

### R-23 — Vertsuavhengighet (Lav)

- **Mangler:** NFR-5 sier at siden ikke skal knyttes unødig til én vert. `proxy.ts`, Server Functions og eventuelt bildeoptimalisering krever en Node-server; Deferred nevner bare Q-7.
- **Kilde:** PRD NFR-5 (l. 463), Q-7 (l. 527); addendum §2 Hosting (l. 78–82); spinen Deferred (l. 239).
- **Forslag:** Skriv i Deferred at appen bygges slik at den kan kjøre som vanlig Node-server (`next start` eller `output: 'standalone'`), ikke bare hos Vercel.

### R-24 — Videoklipp på Video-tjenesten (Lav, motsetning i kildene)

- **Motsetning:** EXPERIENCE «Tjeneste uten bilde» sier at Video viser et videoklipp uten lyd; DESIGN «Tjenesteseksjon» sier «bilde (eller video for Video)». PRD Q-21 sier ingen video i galleriet, og EXPERIENCE forbyr automatisk avspilling. Spinen har bare «Ekte video i hero» under Deferred.
- **Kilde:** EXPERIENCE «State Patterns» (l. 144), «Interaction Primitives» Lyd og video (l. 171); DESIGN «Components» (l. 316); PRD Q-21 (l. 555).
- **Forslag:** Utvid Deferred-raden til «ekte video i hero og på Video-tjenesten», eller avgjør at Video bruker et stillbilde i versjon 1.

### R-25 — Forutsetning for arbeidsmåten står bare i memloggen (Lav)

- **Mangler:** Memloggen sier at `design/forslag-b` må flettes inn i `main` før byggingen. AD-13 nevner det ikke.
- **Kilde:** `.memlog.md` l. 61; spinen AD-13 (l. 130).
- **Forslag:** Én setning i AD-13.

## Hva som må oppdateres oppstrøms

Følgende steder i kildene stemmer ikke med spinens beslutninger og må endres (FR-38 regnes som kjent).

### PRD (`prd.md`)

| Sted | Hva må endres | Årsak i spinen |
| --- | --- | --- |
| §0 Dokumentformål / Status (l. 15–17) | Nevn arkitekturen og FR-38; Q-7 og Q-10 er delvis avgjort | AD-1, AD-3, AD-5, AD-9 |
| §2.2 Non-Users (l. 40) | Presiser at innlogging bare gjelder admin, ikke kunder | AD-9 |
| FR-14 (l. 241) | «før cookiebruken er undersøkt (Q-10)» → ingen tredjepartstjeneste for spamvern eller captcha | AD-8 |
| FR-21 (l. 325) | E-post og telefon hentes fra miljøverdier, ikke Innholdsfilen | AD-7 |
| FR-24 (l. 353) | Erklæringen nevner adminens øktcookie og at innlogget admin ser opplysningene; lagringstid | AD-9, AD-10, Deferred |
| FR-36 (l. 245, 252) | Fjern «Det finnes ingen adminside»; «kan ikke hentes ut gjennom nettsiden» → bare av innlogget admin | AD-9, FR-38 |
| Ny FR-38 | Adminside: liste, detalj, «Send e-post på nytt», én adminrolle | AD-9 |
| NFR-4 (l. 462) | Unntak: nødvendig øktcookie for innlogget admin | AD-10 |
| NFR-5 (l. 463) | Lokal levering er avgjort (2026-12-01); hosting og Supabase ved lansering | AD-3, Deferred |
| §5 Non-Goals (l. 480) | «Innlogging og eget adminpanel» fjernes eller presiseres (ingen kundeinnlogging) | AD-9 |
| §6.1 Must (l. 492) | Legg til adminsiden | FR-38 |
| Q-7 (l. 527) | Delvis avklart: lokal levering i IBE160; vert velges før lansering | Deferred |
| Q-10 (l. 528) | Delvis avklart: e-post i testmodus nå, ekte tjeneste ved lansering; PGlite lokalt, Supabase (EU) ved lansering; «uten adminside» fjernes; lagringstid fortsatt åpen | AD-3, AD-5, Deferred |
| §8 Avklart | Ny oppføring for e-poststatus og `npm run unsent` (svar på «hvem oppdager feil») | AD-4 |

### Addendum (`addendum.md`)

| Sted | Hva må endres |
| --- | --- |
| §2 Teknisk retning (l. 70) | «uten adminside» → med adminside (FR-38) |
| §2 (l. 72) | «Foreløpig, ikke bekreftet: Supabase … PGlite … Drizzle» → vedtatt: PGlite lokalt og i test, Supabase ved lansering; Q-7 avgjort for innleveringen |
| §2 Skjema (l. 84–87) | Formspree/Resend/Turnstile og «tidsjekk i JavaScript» → AD-5 (testmodus) og AD-8 (honeypot + minstetid på serveren, ingen captcha) |
| §2 Innholdsfil og kontaktopplysninger (l. 93–94) | «Åpent: hente JSON med JavaScript eller bygge HTML» er avgjort av Next.js; e-post og telefon fra miljøverdier, ikke innholdsfila |
| §2 Lightbox og lysshow (l. 104) | Droneovergangen bygges uten `sessionStorage` (AD-10) |

### EXPERIENCE (`EXPERIENCE.md`)

| Sted | Hva må endres |
| --- | --- |
| Foundation (l. 22) | «har ingen innlogging» og «setter ingen cookies» → gjelder de offentlige sidene; admin er unntak (AD-9, AD-10). Merk: Foundation sier allerede Next.js, så «uten rammeverk» står ikke lenger der; det står bare i addendum som forkastet |
| Information Architecture (l. 30–45) | Legg til `/admin`, innloggingssiden og 404 i tabellen; fjern [ASSUMPTION] når stiene er låst (R-7) |
| Eksempeltekster, Sending feilet (l. 93) | «fra Innholdsfilen, FR-21» → fra miljøverdier (AD-7) |
| State Patterns, Manglende JavaScript (l. 147) | Oppdater etter valget i R-1/R-3 (skjemaene kan virke uten JavaScript med Server Functions) |
| State Patterns, Tjeneste uten bilde (l. 144) | Avklar videoklipp mot Q-21 (R-24) |
| Interaction Primitives, Droneovergang (l. 166) | Fjern NOTE om `sessionStorage`; vis til AD-10 og ny AD for sidebytte (R-2) |
| Interaction Primitives, Forbudt (l. 172) | «siden setter ingen» → de offentlige sidene setter ingen |
| Åpne punkter 6 og 7 (l. 309–310) | Lukk med terskelen og gjengivelsesregelen når spinen har dem (R-1, R-3) |

### DESIGN (`DESIGN.md`)

Ingen motsetninger funnet. Adminsiden har ikke noe utseende i DESIGN.md; det bør enten avgjøres at den bruker de samme tokens enkelt, eller noteres som utenfor DESIGN.md.
