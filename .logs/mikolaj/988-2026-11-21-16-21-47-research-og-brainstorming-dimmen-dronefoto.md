# Research og brainstorming for Dimmen Dronefoto

## 2026-11-21 kl. 16:21 — Mikolaj

### Oppgave
Før PRD-en skrives: kjøre research (regelverk, teknisk løsning, kundenes behov) og en brainstorming om lysshow og visuell stil, innhold og struktur, og navn og merkevare. I tillegg: opprette GitHub-issues for det som gjenstår, og fjerne Andreas' registreringsstatus fra den offentlige repoen.

### Plan
- Opprette sju GitHub-issues (`IBE160-2026/G58-liber`, #1–#7) og gjøre teksten om droneoperatør-registrering nøytral i brief, addendum, memlog, logger og `issues.md`. Commit og push (`789c404`).
- Tre research-kjøringer (`bmad-deep-recon`, standard, seks assistenter i første runde og to verifiseringsassistenter), godkjent plan med bruker.
- Brainstorming (`bmad-brainstorming`, Facilitator): 4 valgte teknikker fra velgersiden, 12 valgt av meg og 4 oppfunnet. Memlog: `.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/.memlog.md`.

### Resultat
- **GitHub-issues #1–#7 opprettet** og registreringsstatusen er byttet ut med nøytral ordlyd. Pushet som `789c404`. Teksten ligger fortsatt i tidligere commits i historikken (`5466e70` med flere).
- **Tre research-rapporter** (ikke committet) i `.docs/planning-artifacts/research/`, hver med `digests/`, `.memlog.md` og `research.md`:
  - `domain-regelverk-droneflyging-og-eiendomsfoto-2026-11-21/`
  - `technical-nettside-vercel-skjema-og-redigering-2026-11-21/`
  - `user-voice-meglere-og-boligselgere-om-dronefoto-2026-11-21/`
- Hovedfunn: forsikring er **ikke lovpålagt** for droner under 250 g i åpen kategori (brief og issue #2 antok krav); operatørregistrering kreves, men registreringstype for enkeltperson er uavklart; boligeiere må samtykke til bilder i galleriet (Datatilsynet); **Vercel Hobby er kun for ikke-kommersiell bruk** (Vercel Terms), så produksjonshosting må avgjøres; innhold i `content.json` redigert via GitHub i v1; kontaktskjema via Formspree er raskest; norsk kundestemme finnes nesten ikke offentlig, og «68 % raskere salg» har ingen sporbar kilde. Sitatsjekk og bmad-review er ikke kjørt på de nye rapportene.
- **Brainstorming pågår** (status ikke `complete`): Five Whys (rot: megleren vil slippe oppfølging og bruke tiden på å selge), Future Anthropologist Dig, Three Rounds of Stupid og Steal And Upgrade er kjørt, og Sensory Exploration (lysshow) er halvveis. Ca. 40 ideer er logget. Eksempler: én-knapps bestilling uten telefon og med automatisk bekreftelse, tilbud og tidspunkt automatisk, bilder levert med lenke i mail, gatebilde til naboene i samme bestilling, lydsignal når bestillingen er sendt, hero-video som starter stille og viser pris og løfte, lysshow «som en myk bris, lavt ettermiddagslys».

### Åpne punkter
- Gjenoppta brainstormingen fra `.memlog.md`: neste spørsmål er hvilke farger lysshowet har og hva som skjer med dem mens man blar; så 11 gjenstående valgte teknikker og de 4 oppfunne, konvergering og wrap-up.
- Rette brief («Krav til Andreas») og GitHub-issue #2: ansvarsforsikring er ikke lovpålagt for drone under 250 g i åpen kategori, men er et tillitssignal.
- Spørre Luftfartstilsynet skriftlig hvilken operatørregistreringstype (privat 230 kr, organisasjon 1 500 kr, pilot) en enkeltperson som selger droneflyging skal bruke.
- Skaffe skriftlig samtykke fra boligeierne for bildene i galleriet (eller bruke anonymiserte bilder). Delvis dekket av issue #1.
- Avgjøre produksjonshosting før lansering: Vercel Pro (20 USD/mnd) eller Cloudflare Pages etter at vilkårene er lest i fulltekst. Hold siden vertsuavhengig.
- Kjøre bmad-review og sitatsjekk på de tre nye research-rapportene, og avgjøre om de skal committes.
- Vurdere 2–3 meglerintervjuer for ekte kundestemme.

## 2026-11-22 kl. 13:43 — Mikolaj

### Oppgave
Fortsette brainstormingen om nettsiden til Dimmen Dronefoto fra pausen i Sensory Exploration, komme til navn og struktur, konvergere og lage utdata.

### Plan
- Gjenoppta fra `.memlog.md` (Facilitator-modus, samme stance), fullføre lysshowet og kjøre Metaphor Mapping.
- Etter ønske fra bruker: hoppe rett til navn og struktur (Si det høyt, Fem sekunder i bilen, sidene en for en).
- Konvergere med MoSCoW på 18 samlede ideer, bruker dømmer.
- Synteseavslutning: coach foreslår farger og logo (bruker ga fri hånd; Andreas ønsker svart/grått på lyse farger). Intent-dokument og HTML-prøve laget av to underagenter fra `.memlog.md`.

### Resultat
- **Brainstormingen er avsluttet** (`status: complete`, 110 oppføringer). Mappe: `.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/`.
- **Avgjørelser:**
  - Navn: Dimmen Dronefoto (full) og Dimmen (kort). «Dronefoto» må være med utad, og Dimmen er Andreas' etternavn.
  - Sider: Forside, Tjenester, Prosess, Galleri, Om oss og Kontakt, med kontaktskjema og FAQ i bunnen av hele siden.
  - Pris står ikke på forsiden. Den står under Tjenester (Boligfoto, Video, Tomt/næringsbygg).
  - Bestillingsskjema har fem felt (adresse, dato, navn, e-post, telefon). Knappen blir til en bekreftelse med klokkeslett.
  - Andreas vises bare på Om oss, med profilbilde, navn og sertifikater.
  - Galleri: rutenett, klikk forstørrer, bestilling via egen knapp.
- **MoSCoW:** ti Must, fire Should (Prosess, lysshow, strukturert prisdata, 72 t levering), fire Could (gyllen knapp som spretter, lydsignal, gatebilde, hero-video), ingen Won't.
- **Farger og logo (coach-forslag):** off-white `#F7F5F0`, tekst `#1A1A1A` og `#5C5C5C`, dus blå `#A9BCD0`, gull `#E8A33D` bare på bestillingsknappen, mørk bunn `#1C1F26`. Logo: ordmerket DIMMEN med en gylden sirkel som synker bak en horisontlinje.
- **Filer laget (ikke committet):** `brainstorm-intent.md` (norsk, til bmad-prd) og `farger-og-logo.html` (prøve med palett, logo og mockup). Begge ble skrevet av underagenter; jeg har ikke lest innholdet selv, bare bekreftet at filene finnes og åpnet HTML-fila i nettleseren. `document_output_language` i `_bmad`-konfigen er `english`, men intent-dokumentet er skrevet på norsk fordi prosjektet og brukeren bruker norsk.
- Brief, research og PRD er ikke endret i denne økten.

### Åpne punkter
- Lese gjennom `brainstorm-intent.md` og sjekke `farger-og-logo.html` visuelt (også på mobil) før de vises til Andreas eller brukes videre.
- Vise Andreas fargeforslaget og logoen og få ham til å godkjenne eller korrigere.
- Spørre Andreas hva han mener med «Prosess», og bekrefte leveringstid (arbeidsantakelse 72 timer) og hva som skjer ved dårlig vær.
- Få priser per tjeneste (Boligfoto, Video, Tomt/næringsbygg) og hva hver tjeneste dekker.
- Definere kontaktskjemaets felt og innholdet i FAQ-en i bunnen.
- Få fra Andreas: profilbilde, liste over sertifikater og erfaring, og om det finnes et bilde av ham ute med dronen.
- Bruke `brainstorm-intent.md` som input til PRD-en (`bmad-prd`) eller briefen, og la den erstatte brief-punkter som er endret (pris ikke på forsiden, sidestruktur).
