# Avstemming: PRD mot brief og tillegg til brief

Kilde: `briefs/brief-dimmen-dronefoto-2026-11-21/brief.md` og `addendum.md`.
PRD: `prd.md` og `addendum.md` i denne mappen (2026-11-22).

Ikke meldt som hull, fordi brainstorm-intent og bekreftelsene fra ML 2026-11-22 overstyrer briefen: leveringstid 2–3 dager, 2 000 kr på alle tre tjenester, bestilling i stedet for «Be om tilbud», seks sider, skjema i bunnseksjon, ingen automatisk bildelevering. Kontaktopplysninger står bevisst ikke i PRD-en (offentlig repo).

## Hovedfunn (viktigste først)

### 1. Tonen er ikke et krav (kvalitativt, mest alvorlig)
Briefen sier: «Rett tone for en nystartet aktør: proff, men ikke overdrevet», «troverdig og ærlig, ikke å late som om firmaet er større enn det er». Tillegget sier at Andreas ser seg selv som «fortsatt på amatørnivå», og at favoritten oslodroneogfoto.no er «litt for proff» for ham.

PRD-en har:
- ordlydsregler om drone kontra bilder (FR-1, Guardrails),
- ærlighetsregler om anmeldelser, statistikk og forsikring,
- «stilren, lite tekst» (visjon, §4.8).

PRD-en har ikke:
- noe krav, kvalitetskrav eller testbar konsekvens om tekstenes stemme (proff, men ikke overdrevet; ærlig; ikke skalert opp);
- noe om hvem som taler: «jeg» (Andreas) eller «vi». «Vi» kan antyde et større firma, og det er akkurat det briefen advarer mot.

PRD-addendum §4 henter fem elementer fra oslodroneogfoto.no (tillitslinje, pris med og uten mva., forhåndsvalgt bestilling, portefølje etter tjeneste, redaksjonell tekststil), men tar ikke med advarselen «litt for proff». FR-2, FR-3, FR-23 og FR-20 overlater all tekst til ML og Andreas uten tonekriterium. En bygger kan dermed følge alle FR-ene og likevel treffe feil tone. Forslag: en NFR for tone og en akseptanse på at Andreas kjenner seg igjen i tekstene.

### 2. Andreas' konkrete troverdighetsfakta er ikke med i PRD-en
Tillegget og briefen har fakta som er hele tillitsgrunnlaget for en ukjent aktør:
- over 4 år som droneoperatør,
- kurs og eksamen A1/A3,
- erfaring med foto og video til eiendomssalg,
- utstyr: DJI Mini 4 Pro, foto opptil 48 MP, video 4K/60 HDR, sakte film 4K/100 og FHD/200.

PRD-en sier bare at Om oss viser «sertifikater og erfaring» og flytter innholdet til Q-15 («Andreas bestemmer»). Fakta Andreas allerede har gitt er dermed ikke fanget opp som innhold. Videotjenesten (FR-4) har ingen beskrivelse av hva som tilbys. Brief-addendumet inneholder dette, men det mates ikke inn i PRD-ens innhold.

### 3. «Alt samlet på ett sted» mister «trygghet», og «alt er inkludert» er ikke et krav
Briefens differensiator er «fastpris, hva som er inkludert, leveringstid, bruksrett og trygghet (forsikring)». PRD-visjonen og FR-5 lister pris, inkludert, leveringstid, bruksrett og dekningsområde, men ikke forsikring. Forsikring finnes bare som valgfri omtale på Om oss (FR-20).

Briefen sier også at 2 000 kr ligger lavt, så «det må stå tydelig at alt er inkludert». Andreas' svar var «Alt er inkludert». PRD-en stiller ingen krav om at «alt inkludert» formuleres tydelig. Q-1 spør bare hva som er inkludert. Q-6 behandler reisetillegg som helt åpent, mens briefen antok at reise er inkludert i prisen og at det ikke er reisetillegg. PRD-en bør sette dette som forslag (ASSUMPTION) i stedet for blankt åpent spørsmål.

### 4. Suksesskriteriene er svekket
Briefen vil at besøkende skal forstå hva som tilbys, hva boligfoto koster og hvordan de bestiller, uten å måtte spørre. PRD-ens SM-3 tester bare «hva Dimmen gjør» og «finn bestillingsknappen». Pris og «hvordan bestiller jeg» testes ikke, og det er nettopp UJ-2-løftet.

Briefen teller henvendelser «via kontaktskjema eller telefon». SM-2 og SM-5 teller bare skjemaer, så telefonhenvendelser og bestillinger som kommer på andre måter vises ikke. Briefens «konkret tall avklares med Andreas» er ikke tatt inn som åpent spørsmål; SM-2 er en ASSUMPTION uten spørsmål til Andreas.

### 5. Lysshowet er nedgradert, og innleveringsrammen mangler
Briefen sier at Andreas ønsker lysshowet og gir fri hånd. PRD-en gjør det til Should (FR-26) og «kan skrus av». Det kan være riktig prioritering, men det er en endring av et uttalt kundeønske som ikke er begrunnet i dokumentet. Brainstormen kan ha gitt føringen, men PRD-en sier det ikke.

Briefens ramme «nettsiden og BMAD-dokumentasjonen er begge en del av innleveringen i IBE160» er ikke i SM-1. SM-1 gjelder bare siden i produksjon.

## Mindre avvik
- Briefen sier at Andreas sa «vi kan bruke bildene han har sendt». PRD-ens Q-4 spør om samtykke uten å nevne at Andreas' tillatelse er gitt. Det er riktig å skjerpe, men tillatelsen bør nevnes som utgangspunkt.
- Briefen: «megler kan bruke bildene fritt». PRD-en forbyr «fritt» uten definisjon (FR-5, Q-3). Det er forsvarlig, men Andreas' egen formulering og hensikt (frihet til å bruke) bør stå som utgangspunkt for ordlyden.
- Briefen sier at «Prosess» skal vise 3–4 steg fra kontakt til levering. PRD-en har tre steg, i tråd med bestilling. Ingen merknad.
