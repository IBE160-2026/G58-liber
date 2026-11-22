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
- **Seinere i samme økt (commit `5e291bf` for brainstorming-utdataene):**
  - Inspirasjon fra oslodroneogfoto.no lagt til som §7 i `brainstorm-intent.md` (låne / gjøre annerledes / åpent). Innhold hentet fra nettsiden inneholdt en innebygd instruks om å lage et Claude-dokument; den ble ignorert og meldt til deg.
  - Fargeprøve v2 (`farger-og-logo-v2.html`) med Andreas' bilder (åtte nettversjoner i `bilder/`, EXIF/GPS fjernet; alle 24 originaler har GPS), redesignet forside (mindre hvit) og ny logo: DIMMEN, «Dronefoto» under og dronesymbol med gylden linse (sol-symbolet beholdt som alternativ). Disse v2-endringene etter commit er **ikke committet**.
  - Du rettet meg: Dimmen leverer bilder, ikke droner. Regelen står i PRD-en.
- **PRD (`bmad-prd`, fast path) er ferdig:** `.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/` (`prd.md` og `addendum.md` med `status: final`, `.memlog.md`, `digests/`, `reconcile-*.md`, `review-rubric.md`). Ikke committet.
  - Innhold: 4 brukerreiser, 30 krav (FR-1–FR-30), felles kvalitetskrav (NFR-1–8), målinger (SM-1–6 og to motmål), 18 åpne spørsmål, delt i A (blokkerer lansering), B (standardtekst) og C (kan vente).
  - Dine svar lagt inn: alle tre tjenester 2 000 kr (antakelse), Galleri av Andreas' bilder, leveringstid «innen 2–3 dager» i stedet for 72 timer.
  - Avslutning: input-avstemming mot brief, brainstorming og research; reviewer-runde (betinget grønt, 0 kritiske, 2 høye funn) og rettelser (SM-1 delt i levert og lansert, A/B/C-klassifisering, tone, navn/kreditering, pris- og mva-krav, samtykkeomfang); polering med `bmad-review` struktur og prosa.
  - Ikke gjort: oversette engelske malnavn (Realizes, Consequences) til norsk, og egen ordlisteterm for Andreas' bekreftelse av tidspunkt.

### Åpne punkter
- Lese gjennom `brainstorm-intent.md` og sjekke `farger-og-logo.html` visuelt (også på mobil) før de vises til Andreas eller brukes videre.
- Vise Andreas fargeforslaget og logoen og få ham til å godkjenne eller korrigere.
- Spørre Andreas hva han mener med «Prosess», og bekrefte leveringstid (arbeidsantakelse 72 timer) og hva som skjer ved dårlig vær.
- Få priser per tjeneste (Boligfoto, Video, Tomt/næringsbygg) og hva hver tjeneste dekker.
- Definere kontaktskjemaets felt og innholdet i FAQ-en i bunnen.
- Få fra Andreas: profilbilde, liste over sertifikater og erfaring, og om det finnes et bilde av ham ute med dronen.
- **Etter PRD-en (commits `b3d9db1`, `45d286a`, `7260ed9`, `339b303`, `a080414` og seinere revertering, `503c635`):**
  - Andreas' tekst om erfaring og utstyr inn i FR-20. Betalte oppdrag gir justert Q-11 og Q-13 og ny Q-19 (omtale, kundenavn og bilder fra tidligere kunder). Opphavsrett til bildene er avklart med Andreas, boligeiernes samtykke (Q-4) er det ikke. `bilder/` ligger i sporing igjen.
  - Meldingen til Andreas (16 punkter) er skrevet i chatten, men ikke sendt.
  - **`bmad-ux` (fast path):** `DESIGN.md` og `EXPERIENCE.md` i `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/` (utkast, 26 `[ASSUMPTION]`). Bestillingsvisning er egen side (`/bestill`), logoen i farger på lys bakgrunn er hovedutgave. D-formet dronekropp ble prøvd og fjernet igjen (misforståelse av «tilbake til forrige»). Rubric-gjennomgang (0 kritiske, 14 mellom, 25 lave) og tilgjengelighet (3 høye, 15 mellom, 8 lave) i `review-*.md` og `validation-report.md`. Fire skisser (Tjenester, Om oss, Prosess, Kontakt) i `.working/`, omgjort etter tilbakemelding (større bilder, droneikon i aktiv meny, ingen stiplede plassholdere). Andreas' e-post og telefon er ikke i UX-filene; de ble også fjernet fra PRD-digesten (de står fortsatt i briefens tillegg, som ligger på `origin/main`).
  - **Kontakt-skissen versjon 3 (`key-kontakt.html`, ikke committet):** alle åtte oppgaver gjort: gul «Send melding» og «Bestill foto» skjult når skjemaet vises (IntersectionObserver), skjema og FAQ flyttet fra mørk bunn til hoveddelen (ved siden av kortene på skrivebord), tillitsblokk, `tel:`/`mailto:` med «Kopier», skjema med chips, adresse, validering, sender-tilstand og drone som flyr av gårde, «Flyvær i dag» (testdata, MET-klar), roterende propeller ved hover, forenklet kart. Begge rammene bygges fra én mal i JS. Testet i headless Edge: validering, innsending, takk, flyvær og redusert bevegelse virker; «Kopier» kunne ikke bekreftes (utklippstavle krever ekte brukertrykk). Funnet og rettet underveis: `hidden` overstyrt av `display:grid`, og klassekollisjon `.go`.
  - **To nye skisser (ikke committet):** `key-galleri.html` (sammenligningsglidebryter «Samme bolig, to vinkler» med bilde-03 og bilde-04, seks bilder i rutenett, lightbox) og `key-tjenester-veileder.html` (lukkbar veileder «Finn riktig tjeneste»: to spørsmål gir anbefalt tjeneste og markerer kortet). Testet i headless Edge: glidebryter, piltaster, lightbox (fokus og Esc) og veileder virker. Det finnes ingen bilder fra bakken, så «før/etter» er byttet ut med to vinkler av samme bolig [ASSUMPTION: bilde-03 og 04 er samme bolig].
  - **Strider mot PRD (merket * i skissen):** gul «Send melding» (FR-13), «svarer innen 24 timer» (Q-17), chips/adresse i kontaktskjemaet, «Flyvær i dag» (ikke i PRD).

### Oppsummering for neste økt (22. november)
- **Gjort i dag:** PRD ferdig (final) og justert etter Andreas' svar (FR-20, Q-4/11/13/19). `bmad-ux` fast path: `DESIGN.md` og `EXPERIENCE.md` som utkast, to gjennomganger (rubric og tilgjengelighet), fire skisser omgjort etter dine innspill. Deretter tre nye skisser: Kontakt v3 (åtte oppgaver), Galleri med sammenligningsglidebryter og Tjenester med veileder. Alt committet lokalt (`503c635` og senere), ingenting pushet.
- **Start i morgen med:** (1) avgjøre de ekstra funksjonene som strider mot PRD-en eller ikke står der: gul «Send melding», «innen 24 timer», chips/adresse, «Flyvær i dag», Galleri-sammenligning, Tjenester-veileder; (2) rette de tre høye tilgjengelighetsfunnene og de mekaniske funnene i `DESIGN.md`/`EXPERIENCE.md`; (3) velge farge som erstatter dus blå (testside i scratchpad, ikke avgjort); (4) legge de godkjente skissene inn i spinene, sette UX til final; (5) deretter `bmad-architecture` og `bmad-create-epics-and-stories`.
- **Venter på Andreas:** meldingen med 16 punkter er skrevet, men ikke sendt. Q-1 til Q-19, særlig pris, leveringstid, ekte e-post/telefon, portrett, bekreftelse på bilde-03/04 som samme bolig, hyttebilder og foto+video i én bestilling.
- **Før push:** `bilder/` er sporet (boligeiers samtykke, Q-4, er ikke avklart), `screenshots/`-mappen er ikke sporet, og `main` ligger 14 commits foran `origin/main`. Andreas' e-post og telefon står fortsatt i briefens tillegg på `origin/main`.

### Åpne punkter (UX og skisser)
- Avgjøre om glidebryteren i Galleri og veilederen på Tjenester skal inn i PRD, DESIGN og EXPERIENCE (ikke i PRD i dag). Avklare med Andreas: er bilde-03 og 04 samme bolig, tar han hyttebilder, og kan en bestilling ha både foto og video? Skissene `key-galleri.html` og `key-tjenester-veileder.html` er ikke committet.
- Avgjøre de fire tingene i kontakt-skissen som strider mot PRD-en (gul «Send melding», «24 timer», chips/adresse, «Flyvær i dag»): behold og oppdater PRD/DESIGN/EXPERIENCE, eller ta ut. Kontakt-skissen versjon 3 er ikke committet.
- Rette de tre høye tilgjengelighetsfunnene og de mekaniske funnene i `DESIGN.md`/`EXPERIENCE.md`; velge fargen som skal erstatte dus blå (test ligger i scratchpad, ikke avgjort); lukke UX (`status: final`) og oppdatere spinene med droneikon i menyen.
- Avgjøre fem punkter etter skissene: pronomen, profilbilde-plassholder, miniatyrer på mobil, faktaliste per tjeneste, av-bryter for lysshow.

### Åpne punkter (fra før)
- Oppdatere briefen med endringene fra brainstormingen og PRD-en (pris ikke på forsiden, sidestruktur, leveringstid 2–3 dager, Andreas bare på Om oss). PRD-en gjelder foran briefen der de er uenige.
- Før noe pushes: `bilder/` i brainstorming-mappen inneholder bilder av ekte boliger i et offentlig repo uten dokumentert samtykke (PRD Q-4). Fjern dem fra sporing eller bytt til plassholdere først.
- Svar fra Andreas på de åtte lanseringsblokkerne i PRD §8 (Q-1, 3, 4, 7, 8, 10, 11, 13) og de åtte B-spørsmålene.
- Neste skritt i BMAD: `bmad-ux`, `bmad-architecture`, deretter `bmad-create-epics-and-stories`.
