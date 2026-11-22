# Spine Pair Review — Dimmen Dronefoto

Gjennomgått: `DESIGN.md` og `EXPERIENCE.md` (begge `status: draft`, 2026-11-22) mot PRD (UJ-1 til UJ-4, FR/NFR), `references/design-md-spec.md` og eksemplene i `assets/`. Kontrastforholdene i DESIGN.md er regnet ut på nytt og stemmer (avvik under 0,1).

## Overall verdict

Paret er et solid kontraktsgrunnlag. Alle fire UJ har fullstendige Key Flows. Alle fargetokens har hex, alle `{token}`-referanser løser seg, og begge filer følger kanonisk rekkefølge. Det finnes ingen kritiske funn.

Svakhetene ligger i tre felt. Tokenlaget er ikke komplett (avstand utenfor skalaen, typografi uten token, gull-knappens kontrast mot flatene den flyter over). Noen komponenter og flater mangler motstykket i den andre filen: «Valgt tjeneste», Faktaliste, Profilkort, Tjenestekort og Forside-seksjonene. Noen kanttilstander i bestillingsløpet er ikke bestemt. Dette bør rettes før arkitektur og stories starter, men ingenting er brutt.

Antall funn: 0 critical, 0 high, 14 medium, 25 low.

## 1. Flow coverage — strong

Utledet fra `sources`: UJ-1 til UJ-4 i PRD §2.3. Alle fire har en Key Flow med verbatim navn, protagonist (Kari, Ola, Kari, Andreas), nummererte steg, **Klimaks** og feilvei. Klimaksene stemmer med PRD (UJ-1: «Bestilling sendt kl. 14:32» på samme sted; UJ-2: pris og innhold uten å spørre; UJ-3: bilder og ekte person; UJ-4: alt Andreas trenger). Edge-casene (sending feiler, utenfor dekning, ingen anmeldelser, søppelpost og uklar adresse) er dekket. Flere FR er nådd via IA-tabellens kolonner «Leverer» og «Reise».

### Findings
- **low** Kontaktskjemaet er et sidespor i Flow 2 (steg 4, «eller»). Sendefeil og «Melding sendt» står bare i Voice og State Patterns, ikke som egen feilvei. (EXPERIENCE §Key Flows, Flow 2). *Fix:* én setning om feilveien i Flow 2 som viser til State Patterns «Sending feilet».
- **low** Flow 1 steg 3 («Telefonen fyller ut navn, e-post og telefon») hviler på en [ASSUMPTION] om `autocomplete`. Det samme gjelder tidsjekken mot spam, som er åpent punkt 8 og kan avvise akkurat denne utfyllingen. (EXPERIENCE Flow 1 og Åpne punkter 8). *Fix:* marker steget som avhengig av åpent punkt 8, eller avgjør terskelen i arkitekturen.

## 2. Token completeness — adequate

Alle 19 farger har hex. Det er ingen lys/mørk-par, siden siden bare har én natta-seksjon og ikke noe mørkt tema. `row-hover` og `overlay` har 8-sifret hex med alfa. Alle `{colors|typography|spacing|rounded.*}`-referanser i prosa og komponenter løser seg mot frontmatter, også fra EXPERIENCE. Kontrasttabellen dekker de fleste bærende par og er verifisert. Hullene er i avstands- og typografitokens og i enkelte kontrastpar.

### Findings
- **medium** Gull-knappen flyter over alle flater (sticky), men tabellen oppgir bare gull mot background (2,0:1) og night (7,6:1). Uoppgitte par: gull mot surface 2,2:1, sky-soft 1,75:1, sky 1,45:1, blue 1,11:1 og dusk 2,5:1. Knappen identifiseres da bare av tekst og skygge, og det står ikke eksplisitt. (DESIGN §Colors, kontrasttabell). *Fix:* legg til radene og én setning om at 1.4.11 er oppfylt via teksten (ink på gull 8,1:1) og skyggen.
- **medium** Spacing-skalaen (4, 8, 12, 16, 20, 24, 32, 48) er «avrunding av prototypen», men prosa og komponenttokens bruker mange verdier utenfor skalaen: 13, 14, 15, 17, 18, 22, 26, 28, 120 px, `padding: 14px 16px` og `6px 20px 112px`. Footer-padding hardkoder 112 i stedet for `{spacing.footer-clearance}`. En utvikler vet ikke hva som vinner. (DESIGN §Layout & Spacing, Components, frontmatter `components`). *Fix:* runde til skalaen eller utvide den med navngitte tokens, og la komponenttokens referere dem.
- **medium** Flere tekststiler har ingen typografitoken: tjenestenavn-lenken under Galleri-bilde (13 px/600/store bokstaver/0,04em), Lukk-knapp (15/600), tagg (12/600), feilmelding (14/600), bunnlinje (13 px), mobilmeny (17 px) og «+» i FAQ (22 px). `eyebrow` sier «store bokstaver» uten at tokenet bærer det. (DESIGN §Typography, Components). *Fix:* legg til tokens (for eksempel `link-caps`, `label-strong`) eller beskriv dem som varianter av eksisterende tokens.
- **medium** `service-row.height: 84px` i frontmatter, men prosa sier «minst 84 px». Fast høyde brekker ved 200 % tekstforstørrelse (NFR-3). (DESIGN frontmatter `service-row`, §Components). *Fix:* bruk `minHeight`.
- **low** Brytpunktene (640 og 420 px) og 320 px-kravet er bare prosa, ikke tokens. `display-desktop` er knyttet til 640 bare i prosa. (DESIGN §Typography, Layout). *Fix:* legg til `breakpoints` eller et notat i spacing.
- **low** Skygge (`0 8px 22px rgba(28,31,38,.30)`), fokusring (3 px + 3 px), kantbredder (1 px, 1,5 px, 2 px) og gradientstopp er rå verdier i prosa uten token. Skyggefargen refererer ikke `{colors.night}`. (DESIGN §Elevation, Components). *Fix:* navngi dem eller si at de er prosa-only.
- **low** Menyknappens 1 px `{colors.line}`-kant er 1,3:1. Det er greit fordi ikonet bærer identifiseringen, men det står ikke i tabellen. Det samme gjelder fokusringens kontrast og kreditering i lightbox mot `overlay`. (DESIGN §Colors, Components). *Fix:* tre ekstra rader i kontrasttabellen.
- **low** Komponenttokens mangler tilstander utenom `service-row-hover`: knapp-hover og -fokus, felt-feil, deaktivert og aktiv (trykket). De står i prosa. (DESIGN frontmatter `components`). *Fix:* akseptabelt for et statisk nettsted, men nevn at tilstandene i prosa gjelder foran tokens.

## 3. Component coverage — adequate

DESIGN-tokens: logo-lockup, button-order, button-send, button-contact-send, confirmation, navigation-link, navigation-toggle, trust-line, service-row, gallery-grid, gallery-tile, credit, lightbox, lightbox-close, field, field-on-night, order-form, footer, faq-item, tag, info-card, step. De fleste kjernekomponentene har både visuell og atferdsmessig rad. Hullene ligger i kanten.

### Findings
- **medium** «Valgt tjeneste» med «Bytt tjeneste» og tre radioknapper (FR-6, FR-8) har atferd i Component Patterns, men ingen visuell spec og ingen token i DESIGN. Komponenten ligger på hovedløpet i Flow 1. (EXPERIENCE §Component Patterns, DESIGN §Components). *Fix:* legg til rad og token (radiochip eller radiorad, valgt tilstand, fokus, plassering).
- **medium** Faktaliste og Profilkort har atferd i EXPERIENCE, men i DESIGN bare ett avsnitt merket [ASSUMPTION] og ingen tokens. Faktalisten er selve klimakset i Flow 2. (DESIGN §Components siste avsnitt). *Fix:* gi dem tokens (`fact-list`, `profile-card`) og en reell visuell spec.
- **medium** `info-card` (kalt «Tjenestekort» i DESIGN), `tag`, `logo-lockup`, `order-form` og `footer` har visuell spec, men ingen atferdsrad. Er Tjenestekortet en lenke til Tjenester? Er taggen klikkbar? Logoens atferd står bare som én setning under Navigasjon. (EXPERIENCE §Component Patterns). *Fix:* legg til rader, eller si at de er statiske.
- **medium** Forsidens sammensetning er ikke spesifisert som seksjoner eller komponenter. «Hero», «bildebånd», «tjenestebånd» og «dekorbånd» brukes i DESIGN (Colors, Layout, Elevation) uten definisjon. IA-tabellen oppgir bare formål per flate, ikke seksjonsrekkefølge. Forsiden er bare beskrevet i prototypen. (DESIGN §Layout, EXPERIENCE §Information Architecture). *Fix:* legg til en kort seksjonsliste per flate (minst Forside og Tjenester), eller lenk skissene når de finnes.
- **medium** Manglende komponenter som bærer lovpålagte eller bestemte funksjoner: feilmeldingstekst og statusmelding (`role=alert/status`) som egen komponent, tekstområde for «melding» i kontaktskjemaet (høyde, resize), hopp-lenker, «Ny bestilling»-lenken og 404-siden. Ingen av dem har visuell spec. (DESIGN §Components, EXPERIENCE §State Patterns, Interaction). *Fix:* legg til `field-message`, `field-textarea` og `skip-link`.
- **low** Navneavvik: `info-card` mot «Tjenestekort», `footer` mot «Bunnseksjon», og kontaktknappen heter `button-contact-send` i DESIGN, «Send melding» i Interaction Primitives og er utelatt fra Kontaktskjema-raden (`footer` + `field-on-night`). (EXPERIENCE §Component Patterns, Interaction). *Fix:* samme navn overalt, med token i parentes første gang.
- **low** Lukk-knappen i lightbox er 44 px, mens regelen ellers er 48 px (`tap-min`). Avviket er notert, men ikke begrunnet. (DESIGN §Layout, Components). *Fix:* én setning om hvorfor.

## 4. State coverage — adequate

Gått gjennom hver flate (Forside, Tjenester, Prosess, Galleri, Om oss, Kontakt, Bestilling, Bunnseksjon, Personvern, Lightbox). Dekket: skjema tomt, valideringsfeil, sender, sendt, sending feilet, få bilder, bilde laster og feiler, uten JavaScript, utenfor dekning, luftromsrestriksjon, ingen anmeldelser, manglende profilbilde, 404, fokus og hover. Offline er behandlet som «sending feilet». Det er ingen tillatelseskontroller.

### Findings
- **medium** Ugyldig eller ukjent `?service=` (for eksempel `?service=foo`). Fallback til Boligfoto er bare satt for manglende parameter. (EXPERIENCE §Interaction Primitives «Forhåndsvalg»). *Fix:* ukjent verdi behandles som manglende.
- **medium** Det er ikke bestemt hva som skjer ved nettleser-tilbake, gjenlasting eller dobbelttrykk etter «sendt». Faren er en ny innsending eller et tomt skjema. «Ny bestilling»-lenken er bare en [ASSUMPTION]. (EXPERIENCE §Component Patterns «Bekreftelse»). *Fix:* bestem om bekreftelsen overlever gjenlasting, og beskriv tilbake-oppførselen.
- **medium** Spamavvisning: hva ser en kunde når honeypot-feltet er fylt ut eller tidsjekken slår feil (åpent punkt 8)? Et falskt positivt avviser en ekte bestilling uten feedback. (EXPERIENCE §Component Patterns «Skjemafelt», Åpne punkter 8). *Fix:* spesifiser en nøytral feilmelding og samme behandling som «sending feilet».
- **low** Tjenester med pris som ikke er avklart (Q-1): «Ingen pris ved rader uten avklart mva» sier ikke hva raden viser i stedet (tom, «pris på forespørsel», skjult). (EXPERIENCE §Component Patterns «Tjenesterad»). *Fix:* velg plassholder, eller si at siden ikke bygges uten pris.
- **low** Lightbox har ikke tilstand for bilde som laster eller feiler, og heller ikke for treg nettverkstilkobling. (EXPERIENCE §Component Patterns «Lightbox»). *Fix:* blå flate og alt-tekst, som for andre bilder.
- **low** Innholdsfilen kan ikke lastes (åpent punkt 9) har ingen tilstandsrad. (EXPERIENCE §Åpne punkter 9). *Fix:* legg til når arkitekturen har avgjort.
- **low** Sticky bestillingsknapp i liggende mobil, med tastatur oppe eller ved 200 % forstørrelse, tar høy andel av visningsflaten (70 px av omtrent 360 px). Bare `scroll-padding-bottom` er spesifisert. (EXPERIENCE §Interaction Primitives). *Fix:* regel for lav høyde, for eksempel mindre knapp eller ikke sticky under en viss høyde.
- **low** Ingen tidsavbrudd eller treg-sending-tilstand utover «Sender …». (EXPERIENCE §State Patterns «Sender»). *Fix:* tidsavbrudd som utløser «sending feilet».

## 5. Visual reference coverage — ikke aktuelt ennå

Det finnes ingen `mockups/`, `wireframes/` eller `imports/` (bekreftet: mappen inneholder bare DESIGN.md, EXPERIENCE.md og `.memlog.md`). Skisser lages parallelt i `.working/` og kobles inn senere. Prototypen `farger-og-logo-v2.html` er listet som kilde og som komposisjonsreferanse i EXPERIENCE-innledningen. Regelen «spines vinner» står der og i DESIGN §Colors.

### Findings
- **low** Når skissene finnes: lenk dem inline per flate i IA-tabellen med en setning om hva hver viser, og gjenta «spines vinner» i DESIGN. Prototypen er nå eneste kilde for Forside-komposisjonen, og er bare nevnt generelt. (EXPERIENCE §innledning, §Information Architecture). *Fix:* gjør dette ved neste Update, når filene finnes.
- **low** Memlog-beslutninger er ikke i spinene: foretrukket logoutgave er «farge på lys», D-formet dronekropp er prøvd, og test av mørkere farge i stedet for dus blå pågår. (`.memlog.md`, DESIGN §Components «Logo»). *Fix:* nevn hovedlogoen, og marker `blue` som foreløpig.

## 6. Bloat & overspecification — adequate

Lengden (396 og 273 linjer for 10 flater og 23 komponenter) er rimelig. Det er rikelig med faktisk bestemte regler. DESIGN.md prosa har lov til å ha redaksjonell stemme, og det er stort sett begrunnet i beslutninger. Noen steder går EXPERIENCE.md lenger enn nødvendig.

### Findings
- **medium** Piksel-presisjon utover tokens: sticky-avstander (28/22 px), 13 px luft i menyen, 15 px i FAQ og 26 px mellom menylenker. Dette er prototypens løse verdier, og det er motsetningen til påstanden om at skalaen er avrundet (se §2). (DESIGN §Components, Layout). *Fix:* rund til skalaen og la tokens bære det.
- **low** Samme regler står to steder og kan drive fra hverandre: «Forbudt» i Interaction Primitives mot DESIGN Do's and Don'ts (marquee, korn, autoplay), og Accessibility Floor gjentar Esc-/fokusregler fra Component Patterns og State Patterns. (EXPERIENCE §Interaction Primitives, Accessibility Floor, DESIGN §Do's). *Fix:* behold én eier og pek dit fra den andre.
- **low** Inspiration-tabellen «Ikke for proft» og listen over anti-mønstre gjenfinner konkurranserapporten og er lang for det den bestemmer. Konkurrenter (Foss, oslodroneogfoto.no) nevnes også i DESIGN. (EXPERIENCE §Inspiration, DESIGN §Typography). *Fix:* behold beslutningene, trim sammenligningen.
- **low** Key Flows 3 og 4 gjentar UJ-3 og UJ-4 nesten ordrett. Flow 4 ligger utenfor nettsiden. (EXPERIENCE §Key Flows). *Fix:* akseptabelt, men flow 4 kan kortes til klimaks og krav til skjemaet.
- **low** Ca. 25 [ASSUMPTION]-tagger (5 i DESIGN, 20 i EXPERIENCE) overlapper delvis PRD §9 og «Åpne punkter». (begge filer). *Fix:* samle de som er bestemt som beslutninger, og la bare ekte åpne punkter stå som [ASSUMPTION].

## 7. Inheritance discipline — adequate

Alle fem `sources` i frontmatter finnes. UJ-navnene er verbatim fra PRD. Glossaret (Tjeneste: Boligfoto, Video, Tomt/næringsbygg; Bestillingsvisning, Bunnseksjon, Galleri-bilde, Kreditering, Innholdsfil, Lysshow) er brukt likt. Alle FR-referanser i IA-tabellen peker på riktig krav. `design: DESIGN.md` i EXPERIENCE løser seg.

### Findings
- **medium** Plasseringen av tillitslinjen er ulik: PRD FR-3 og EXPERIENCE sier «under hovedbildet», DESIGN §Components sier «under hovedteksten». (DESIGN §Components «Tillitslinje»). *Fix:* velg én plassering, og skriv den likt i begge filer.
- **low** EXPERIENCE sier «Seks sider (PRD §6.1)», men PRD §6.1 har fem Must-sider og Prosess som Should. (EXPERIENCE §Information Architecture). *Fix:* «fem sider pluss Prosess (Should)».
- **low** DESIGN `sources` mangler konkurranserapporten og brief, selv om «Foss Dronefoto» og oslodroneogfoto.no er hentet derfra. (DESIGN frontmatter). *Fix:* legg til `research.md`.
- **low** Åpne punkter i EXPERIENCE er nummerert fra 2 (punkt 1 mangler), og det er blandet med Q-nummer fra PRD. (EXPERIENCE §Åpne punkter). *Fix:* renummerer.

## 8. Shape fit — strong

DESIGN.md har alle åtte seksjoner i kanonisk rekkefølge (Brand & Style, Colors, Typography, Layout & Spacing, Elevation & Depth, Shapes, Components, Do's and Don'ts). EXPERIENCE.md har alle påkrevde standardseksjoner (Foundation, IA, Voice and Tone, Component Patterns, State Patterns, Interaction Primitives, Accessibility Floor, Key Flows). Inspiration & Anti-patterns og Responsive & Platform er med der de utløses (konkurranseanalyse, brytpunkter). «Åpne punkter» er en oppfunnet seksjon som fortjener plassen sin, men trenger rydding.

### Findings
- **low** Key Flows står før Inspiration og Responsive, mens eksemplene har dem etter. Rekkefølgen er ikke låst for EXPERIENCE, så dette er bare en merknad. (EXPERIENCE struktur). *Fix:* ingen krav.
- **low** Layout & Spacing i DESIGN bærer atferd (menyen fra knapp til åpen liste ved 640 px, sticky-plassering) som også står i EXPERIENCE Responsive. (DESIGN §Layout, EXPERIENCE §Responsive). *Fix:* behold bredder og avstander i DESIGN og atferd i EXPERIENCE.
- **low** Det står ikke at siden ikke har mørkt tema (bare natta-seksjonen). (DESIGN §Colors). *Fix:* én setning, så ingen bygger `prefers-color-scheme` med par.

## Mechanical notes

- Alle fem `sources`-filer finnes. `design: DESIGN.md` løser seg.
- Alle `{path.to.token}` i prosa og komponenter løser seg mot frontmatter. Kontrastforholdene i §Colors er verifisert uten avvik over 0,1.
- `row-hover: '#A9BCD047'` og `overlay: '#1C1F26DB'` er 8-sifret hex med alfa. Det er gyldig, men verifiser at verktøyet som leser tokens støtter det.
- `service-row.height` mot «minst 84 px» (se §2). `footer.padding` hardkoder 112 px (se §2).
- Navn som ikke er like på tvers: `info-card` / «Tjenestekort», `footer` / «Bunnseksjon», `button-contact-send` / «Send melding».
- «Åpne punkter» i EXPERIENCE er nummerert fra 2.
- Frontmatter har `title`, `status`, `created`, `updated` ut over `name` og `sources`. Det er greit.
- Ingen Mermaid i dokumentene.
- Det er ingen fil i `mockups/`, `wireframes/` eller `imports/` å koble til ennå.
