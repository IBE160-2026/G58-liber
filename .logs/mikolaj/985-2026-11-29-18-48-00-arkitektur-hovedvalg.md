# Arkitektur: hovedvalg

## 2026-11-29 kl. 18:48 — Mikolaj

### Oppgave
Jeg ville lage arkitekturen for nettsiden med `bmad-architecture`, veiledet. Sensor og lærer skal lese den, arbeid i både backend og frontend kreves, og jeg vil lære så mye som mulig.

### Plan
- Ta de store valgene ett om gangen, med alternativer og anbefaling, før dokumentet skrives. UX-arbeidet før dette står i [ferdigstill-ux](986-2026-11-29-18-21-00-ferdigstill-ux.md).
- Notere valg, begrunnelser og forkastede alternativer i `.docs/planning-artifacts/architecture/architecture-dimmen-dronefoto-2026-11-29/.memlog.md`.

### Resultat
- Arbeidsmappen er opprettet. `ARCHITECTURE-SPINE.md` er foreløpig en uendret mal.
- **Valgt:** ett fullstack-prosjekt, Next.js, og database sammen med e-post uten adminside.
- Versjoner kontrollert i npm-registeret: `next` 16.4.6 og `astro` 7.4.13. Node 24.19.0 er installert lokalt.
- Sensorveiledningen for del 1 er lest (PDF-en er ikke lagt i repoet). Prosess og KI-styring teller 30 %, funksjonalitet 20 %, testing 15 %, og design, kode og README 10 % hver, ryddig repo 5 %. Appen må kunne installeres og kjøres etter README på en ren maskin.
- Repoet er sammenlignet med veiledningen: ingen app, apptester eller kjøreoppskrift ennå. Jeg fant ingen grener utover `main` og ingen pull requests. Ingen sporede filnavn tyder på hemmeligheter, men innhold og historikk er ikke skannet.
- Lagt til regel i `CLAUDE.md` om å lagre prompter og styring (committet som `9312d2b`).
- `README.md` er skrevet om, så Dimmen Dronefoto vises først, med lenker til planleggingsdokumentene og en kort forklaring av prosjektbyttet. Lenkene er kontrollert lokalt. Committet som `a27324f`, og promptregelen i `CLAUDE.md` som `9312d2b`.
- Valgte A: `arkiv/` (33 filer) er fjernet fra `main` (`8a6a4d9`). Taggen `arkiv-aura` peker på `9312d2b`, der filene fortsatt ligger. README er oppdatert.
- Pushet `main` og taggen til GitHub (`4021afa..8a6a4d9`). Kontrollert etterpå: lokal og ekstern gren var like, og ingen filer i `arkiv/` på `main`. Før push ble nye linjer søkt etter kontaktopplysninger, lokale stier, nøkler og enkelte private opplysninger, uten treff. Søket dekker ikke hele historikken.
- AURA-punktene i `issues.md` ble først ikke merket. En samlekommando med slik merking, notater, commit og push av loggen ble stoppet av tillatelseskontrollen i Claude Code, og ingenting i den ble kjørt. Jeg ba deretter uttrykkelig om merking og push, og 41 AURA-punkter er merket som ikke aktuelle.
- Undersøkt database på nett (søkeutdrag, sidene er ikke åpnet) og versjoner i npm. **Anbefalt, ikke vedtatt:** PostgreSQL hos Neon (Frankfurt), PGlite lokalt og i tester, Drizzle mellom koden og databasen. Frarådet: SQLite (lagres ikke varig i Vercel Functions) og Supabase gratis (prosjekter settes på pause ved lav aktivitet over sju dager).
- **Foreløpig valg:** PostgreSQL hos Supabase, med PGlite lokalt og i tester og Drizzle mellom koden og databasen. Claude hadde anbefalt Neon. Jeg valgte Supabase; egen begrunnelse er ikke oppgitt ennå. **Rettet senere:** Jeg vil bekrefte valget etter å ha gått gjennom undervisningsmateriellet.
- Funn om Supabase (søkeutdrag): gratisprosjekter pauses ved for lite databaseaktivitet over sju dager, og bare betalt plan hindrer det sikkert. Nye tabeller åpnes ikke lenger automatisk i Data API. Drizzle mot transaksjonspooleren (port 6543) krever `prepare: false`. Databehandleravtale tilbys; vilkår på gratisplanen er ikke bekreftet.
- Skrevet statusoversikt med anbefalinger, gjenstående arbeid, neste steg og forslag til tidsplan: [`.docs/status-2026-11-29.md`](../../.docs/status-2026-11-29.md) (ikke committet).

### Prompter og styring
Ordrett fra samtalen 29. november (lokal tid), med skrivefeil.

| Kl. | Prompten min | Styring og resultat |
|---|---|---|
| 18:30 | «1. Veiledet / 2. Sensor og lærer skal lese det / 3. Jobb i backend og frontend kreves, rammeverket vi jobber med er BMAD» | Kravet om backend strider mot «statisk» i PRD og «uten rammeverk» i UX. Claude tolker BMAD som arbeidsmetoden, ikke kodeteknologi. |
| 18:33 | «1 har ikke programert noe særlig men syns option b er good / 2 Jeg må forklare hvorfor og hvordan jeg har brukt disse metodene» | **Godtok** anbefalingen om ett fullstack-prosjekt. Det skal lages et eget begrunnelsesdokument. |
| 18:36 | «ls oss bruke next.js, jeg har lite erfaring med programmering og vil lære så mye som mulig, til sammen vil jeg ha et rammeverk som lager prosjektet trygt og mot mål ogf som oppnår alle nødvendige kriterier» | **Avviste** anbefalingen om Astro (enklere og mer gjenbruk av skissene) og valgte Next.js. Claude presiserte at et rammeverk alene ikke gjør prosjektet trygt eller oppfyller kravene. |
| 18:40 | «[lokal sti til sensorveiledningen for del 1]» | Jeg ga Claude vurderingskriteriene før flere valg ble tatt. Det førte til kravet om at appen må kunne kjøres uten våre kontoer og nøkler, og til forslag om en gren og PR per oppgave (ikke avgjort). |
| 18:45 | «2, jeg har levert proposal om Dimmen Dronefoto, ja lagre prompter» | **Godtok** database og e-post uten adminside (ingen egen begrunnelse oppgitt ennå), og at prompter lagres. |
| etter 18:48 | «1. Hvis proposal er det samme som product brief så er den lagret som en product brief på github / 2. Jeg har ikke fått tilbakemelding på dimmen dronefoto fordi jeg skulle i utgangspunkt jobbe med AURA Skin begg er på github, læreren skal ikke gå gjennom det nå tror jeg / Vet ikke hva jeg skal svare på spøresmålet om database, men en viktig ting er å skjulle gamle prosjektet altså aura skin klinikk slik at dimmen foto skal være synlig og lett tilgjengelig» | **Ny prioritet fra meg:** Dimmen skal være synlig og det gamle prosjektet skjules. README er skrevet om. Fjerning av `arkiv/` ble lagt fram som to valg. Claude påpekte at sensorveiledningen nevner både proposal og eventuell product brief, så det bør avklares med faglærer. |
| senere | «A, commit og push, etterpå forklar meg mer om database og hva som er lurest å gjøre» | **Valgte** å fjerne `arkiv/` fra `main`, i tråd med anbefalingen, og ba om forklaring før databasevalget. |
| senere | «merk AURA-punktene og push, jeg godtar anbefalingen om database men tror vi skal gå for supabase» | **Godkjente uttrykkelig** merking og push etter stoppen. **Godtok** databaseoppsettet, men **valgte Supabase** i stedet for Neon. Claude forklarte ulempen med pause. |
| senere | «jeg må gå gjennom undervisningsmaterialle, kommer tilbake imorgn og bekrefter valg av database. når det gjelder publisering som for prosjektets skyld tror jeg det kan være en test uten noe krav om å publisere på nettet vi skal vise at appen kjøres på et lokalt maskin / Til neste gang vil jeg ha status update på hva som er gjort og hva som gjenstår med eskrivelse på hva vi bør gå for og hvorfor forklar meg de neste stegene» | **Satte databasevalget på vent** til jeg har kontrollert materiellet. **Ny retning, foreløpig:** appen skal kunne vises kjørende lokalt, uten publisering. |

### Åpne punkter
- Bekrefte databasevalget og at lokal kjøring uten publisering holder, etter gjennomgang av undervisningsmateriellet. Holder det, må PRD-en skille mellom leveransen i emnet og en senere lansering.
- Fullføre arkitekturen: hosting (Q-7), e-posttjeneste (Q-10), spamvern, innholdsfilen, testing, og om kontaktmeldinger også skal lagres. Bestemme hvor lenge opplysninger lagres og hvem som har tilgang.
- Finne den leverte proposalen og bekrefte om den er godkjent. Briefen i repoet har `status: draft` og sier HTML, CSS og JavaScript og fem sider med Prosess. Avvik må beskrives og begrunnes.
- Si fra til faglærer om prosjektbyttet, og spørre om product briefen for Dimmen gjelder som proposal og må godkjennes.
- Bestemme før lansering hvordan Supabase-pausen håndteres (gratisprosjekter pauses ved lav aktivitet over sju dager): betalt plan, manuell oppfølging eller annet som er kontrollert.
- Før ekte kundedata lagres i Supabase: kontrollere vilkår for kommersiell bruk og om databehandleravtalen gjelder gratisplanen, og velge EU-region.
- Skrive min egen begrunnelse for valget av Supabase.
- Avklare hva kunden skal se når bestillingen er lagret, men e-posten feiler (FR-10 krever vellykket sending), og hvem som følger med på slike feil.
- Oppdatere NFR-5 i PRD («statisk») og Foundation i EXPERIENCE («uten rammeverk»).
- Lage begrunnelsesdokumentet for sensor, med mine egne forklaringer.
- README må få kjøreoppskrift, `.env.example`, testkommandoer og mappeoversikt.
- Avgjøre om vi bruker en gren og PR per oppgave under byggingen.
- Rydde før levering: oppdatere GitHub-oppgavene, og skanne innhold og historikk for hemmeligheter.
- Lese veiledningen for del 2 (refleksjonsrapporten) og den overordnede sensorveiledningen.

## 2026-12-06 kl. 16:18 — Mikolaj

### Oppgave
ML ba om en oppsummering av prosjektet («recap») og valgte deretter å fullføre arkitekturen, punkt 1 på lista over åpne punkter.

### Plan
- Fortsette `bmad-architecture` i veiledet modus fra memloggen. Valg 1–4 i forberedelsesarket ble tatt 2026-12-01.
- Ta de resterende valgene ett om gangen, med alternativer og anbefaling. MLs begrunnelse noteres ordrett i `.memlog.md`.
- Skrive arkitekturdokumentet ut fra memloggen, kjøre linteren og fire uavhengige gjennomganger, rette funnene og oppdatere PRD, addendum og EXPERIENCE.

### Resultat
- **Valgt (alle med egen begrunnelse unntatt der det står annet):**
  - Kontaktopplysninger: plassholdere i repoet, ekte verdier i `.env` (B). Den samme e-postadressen vises på siden og mottar bestillingene. I prosjektet brukes testverdier.
  - Innholdsfil: `content.json` kontrollert med Zod (A). ML godtok anbefalingen uten egen begrunnelse.
  - Mappestruktur: lagdelt, med frontend og backend i hver sin mappe (A).
  - Testing: Vitest og Playwright (A).
  - Linter: ESLint og Prettier (A).
  - Arbeidsmåte: issue, gren og PR per story, med GitHub Actions (A).
  - E-postfeil: e-poststatus per bestilling og `npm run unsent` (A).
  - **Adminside tas med nå** (endrer valget fra 2026-11-29). Claude anbefalte å vente til 10. desember. Omfang: liste, detaljer og «Send e-post på nytt» (B, Claudes anbefaling uten egen begrunnelse). Innlogging: Better Auth (A).
- `ARCHITECTURE-SPINE.md` er skrevet med AD-1 til AD-18 og satt til `final`. Linteren ga 0 funn, både før og etter rettelsene.
- Fire gjennomganger (avstemming mot PRD og UX, rubrikk, versjoner på nettet, angriper) ligger i `architecture/…/reviews/`. De fant to kritiske og rundt femten høye funn. Blant annet ville `server-only` overalt ha stoppet tester og skript, AD-2 og AD-9 motsa hverandre, og `disableSignUp` stopper den vanlige måten å lage admin på. Funnene er rettet, og det ble lagt til AD-14 til AD-18: forhåndsbygde sider, faste adresser, droneovergang, fundament-story og bilder.
- ML godtok fire valg Claude tok under rettingen: Cache Components og Tailwind av, TypeScript 5.9.3, skjemaer som virker uten JavaScript, og en vanlig feilmelding når spamvernet stopper en innsending.
- Versjoner er kontrollert i npm-registeret 2026-12-06, blant annet next 16.5.0. TypeScript 7 passer ikke med eslint-config-next 16.5.0.
- **Feil fra Claude:** Claude sa først at bildene i repoet har GPS-data. Kontrollen viste at ingen av de 10 JPEG-filene som noen gang er lagt inn, har GPS. Det gjelder bare originalene utenfor repoet. Rettet i arkitekturen og i memloggen.
- PRD: ny FR-38 Adminside, og oppdatert §0, §2.2, FR-14, FR-21, FR-24, FR-36, NFR-4, NFR-5, §5, §6.1, Q-7 og Q-10. Addendum §2 og EXPERIENCE er også oppdatert: innlogging bare for admin, låste stier, 404 og admin i IA, skjemaer uten JavaScript, droneovergang uten lagring, og åpne punkter 6 og 7 lukket.
- Committet som `c16999f`. Ikke pushet.
- Lukket i issues.md: fullføre arkitekturen, NFR-5/Foundation, gren og PR per oppgave, bekrefte databasevalget og droneovergangen uten sessionStorage.

### Prompter og styring
Ordrett, med skrivefeil. Kundens navn er byttet ut med [kunden].

| Prompten | Styring og resultat |
|---|---|
| «recap» | Claude oppsummerte prosjektet fra loggene og issues.md. |
| «1» | Valgte å fullføre arkitekturen. |
| «[kunden] hadde ikke noe imot for at alt ligger på github, men jeg tenker for prosjekt sitt del kan vi bruke en annen nummer og email bare for å tese om meldingene kommer frem, ved senere lansering må vi nok gå for ekte data, men det vil da si at alternativet b er det nærmeste» | **Valgte B** med egne testverdier. Ifølge ML har kunden godtatt at kontaktopplysningene ligger på GitHub, men det er ikke skriftlig. |
| «kjør claude anbefaling» | **Godtok** content.json med Zod. Spørsmålet om ekte e-postsending ble ikke besvart, så fil-testmodus står. |
| «A, det skiller frontend og backend tydelig» | **Valgte** lagdelt struktur. |
| «A, sensor ser både logikken og hele løpet» | **Valgte** Vitest og Playwright. |
| «A, mest brukt og fanger nybegynnerfeil» | **Valgte** ESLint og Prettier. |
| «A, sensor ser hele sporet fra oppgave til fletting» | **Valgte** gren og PR per story. |
| «A, da ser vi feilene uten adminside, men det å justere å ha med en adminside er egentlig ikke dumt kanskje det er noe vi burde lege til» | **Valgte** e-poststatus og **tok opp adminsiden igjen**. |
| «2, siden det går inn i eksamensvesvarelsen» | **Avviste** Claudes anbefaling om å vente til 10. desember, og tok adminsiden med nå. |
| «kjør claude anbefaling» | **Godtok** omfang B (lese og sende på nytt). |
| «A, sikkerheten er laget av folk som kan det» | **Valgte** Better Auth. |
| «ok» | **Godtok** rettelsene fra gjennomgangene, de fire valgene Claude tok og oppdateringen av PRD og UX. |

Fjernet: kundens navn i én prompt og lokale stier.

### Åpne punkter
- Fundament-storyen må prøve PGlite i `next dev` og `next build`, og Better Auth mot PGlite. Virker det ikke, er reserven `iron-session` (AD-9, AD-17).
- ML har ikke gitt egen begrunnelse for innholdsfila (AD-6) og adminens omfang. Den trengs i begrunnelsesdokumentet.
- Få kundens godkjenning skriftlig, for eksempel på melding, av at e-post og telefon ligger i det offentlige repoet.
- Arkitekturen ble ikke gjennomgått på nytt etter rettelsene. Bare linteren ble kjørt.
