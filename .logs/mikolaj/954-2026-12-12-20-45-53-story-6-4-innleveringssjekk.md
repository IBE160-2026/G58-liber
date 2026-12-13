# Story 6.4: innleveringssjekk

## 2026-12-12 kl. 20:45 — Mikolaj

### Oppgave
Starte Story 6.4: sjekke at sensor kan starte og vurdere siden ved å følge README før innlevering 15. desember.

### Plan
- `bmad-build`: undersøke hva som mangler, skrive spesifikasjon og få den godkjent før noe bygges.
- Spesifikasjon: [spec-6-4-innleveringssjekk.md](../../.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md).

### Resultat
- Spesifikasjonen er godkjent (`ready-for-dev`). Ingen kode er endret.
- Funn: README er utdatert om adminsiden, noen kontroller mangler, CI kjører ikke på `main`, og Firefox- og Safari-motoren er ikke prøvd.
- Grenen `epic/6-innlevering` er laget fra `main` etter at PR #34 ble flettet. Ikke pushet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «ferdig» (etter fletting av PR #34)
- «gjør det som anbefalt»

Svar på spørsmål fra Claude:
- Lighthouse: «Jeg selv i Chrome».
- Sletteløftet i personvernteksten: «Skriv det som kjent mangel». Forslagene om å bygge en slettekommando eller myke opp teksten ble ikke valgt.
- Kodegjennomgang med underagent: «Ja, én gjennomgang».

ML godtok spesifikasjonen uten endringer og valgte å bygge i en ny økt.

### Åpne punkter
- Bygge Story 6.4 etter spesifikasjonen. Start en ny økt og skriv «fortsett med story 6.4».
- Etter byggingen må ML selv: måle Lighthouse, se på siden i Edge, Opera og på telefon, og følge README én gang.

## 2026-12-12 kl. 21:14 — Mikolaj

### Oppgave
Bygge Story 6.4 etter den godkjente spesifikasjonen: sjekke at sensor kan starte og vurdere siden ut fra README.

### Plan
- `bmad-build` fra [spesifikasjonen](../../.docs/implementation-artifacts/spec-6-4-innleveringssjekk.md): bygge uten underagenter, så én kodegjennomgang.

### Resultat
- Ny samlet sidetest (`e2e/submission.spec.ts`), `npm run test:browsers` for Chromium, Firefox og WebKit, og CI også på `main`.
- README har fått gjennomgang for sensor, adminsiden, nettlesere, Lighthouse-oppskrift og kjente mangler. Ny liste: [venter-pa-andreas.md](../../.docs/venter-pa-andreas.md).
- Generalprøve i en fersk klone, bare etter README: oppsett, bestilling, e-postfiler, innlogging og `npm run unsent` virket.
- Gitleaks over hele historikken: fire treff, alle testverdier eller en sjekksum. Ingen `.env`, database eller originalbilder.
- Verifisert: lint, formatering, `tsc`, 495 Vitest-tester, 265 Playwright-tester og 15 i de tre nettlesermotorene.
- Kodegjennomgangen (én underagent) fant blant annet feil i README og lista til Andreas og to tjenestesider uten axe-sjekk. Det er rettet; vurderingen av hvert funn står i spesifikasjonen.
- Playwright sin Firefox krasjer når axe kjøres på bekreftelsen. Den ene sjekken hoppes over i Firefox.
- `npm run build` under en kjørende visning for kunden (annen økt) kunne ødelegge skjemaene der. Den andre økta fikk beskjed og startet serveren på nytt.
- Commits på `epic/6-innlevering`: `d072651` (tester og CI) og `cd34a36` (dokumenter). Ikke pushet.
- Spesifikasjonen står som `in-review` og storyen som `review` til de manuelle sjekkene er gjort.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «start med story 6.4»

ML ga ingen andre instrukser underveis. Resultatet er ikke sett eller godkjent av ML ennå.

### Åpne punkter
- ML: måle Lighthouse (forsiden og galleriet) og få tallene inn i README. Stopp `npm run dev` først, og si fra til økta med visningen, siden målingen krever nytt bygg.
- ML: se på siden i Edge, Opera og på telefon, og følge README én gang.
- Vise lista til Andreas.
- Sjekke at CI er grønn på `main` etter flettingen.
- En rad som henger i `sending`, har ingen knapp for å sende på nytt.
- Én Vitest-test feilet én gang av ni kjøringer; navnet ble ikke fanget.

## 2026-12-12 kl. 21:42 — Mikolaj

### Oppgave
Pushe Story 6.4 og lage pull request.

### Plan
- Sjekke at utgående commits ikke har lenken til visningen, passord eller hemmeligheter.
- Pushe `epic/6-innlevering`, lage PR og følge CI.

### Resultat
- PR #35 mot `main`: alle seks CI-sjekkene er grønne (første gang de nye testene går på Linux). Ikke flettet.
- Ingen `Closes`-linje, siden issuet for Epic 6 allerede er lukket.
- Svarte på hvordan Lighthouse måles, og om lenken til visningen kan vises til kunden.

### Prompter og styring
Prompter ordrett, der kundens navn er byttet ut med «[kunden]»:
- «ja» (til å pushe og lage pull request)
- «hvordan funker lighthouse i opera»
- «kan jeg for resten vise lenken til [kunden]»

ML godtok forslaget om push og pull request. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye. De manuelle sjekkene fra forrige seksjon står fortsatt.

## 2026-12-12 kl. 22:13 — Mikolaj

### Oppgave
Måle Lighthouse (siste automatiske krav i Story 6.4) og rette det som ikke holder.

### Plan
- ML måler i nettleseren. Forsøk i en egen kopi, så visningen for kunden blir stående.

### Resultat
- Første måling på forsiden: LCP 3,5 s, over kravet på 2,5 s.
- Bildet lastet raskt, men ble tegnet sent: på det simulerte mobilnettet delte det båndbredden med JavaScript og bilder lenger ned. Husfilmen var ikke årsaken.
- Slått på AVIF i `next.config.ts` (hovedbildet 297 → 153 kB, samme oppløsning). ML målte forsiden til 3,0 s og galleriet til 2,4 s, CLS 0,00 på begge.
- Kravet er nådd for galleriet, ikke for forsiden. Det står i README under kjente mangler.
- Verifisert: lint, typer, 495 Vitest, 265 Playwright og 15 i de tre nettlesermotorene. CI på PR #35 er grønn.
- Commits `d635e53` og `326937e`, pushet. PR-teksten er oppdatert. Ikke flettet.

### Prompter og styring
Prompter ordrett. Innlimte måltall fra Lighthouse er utelatt her (tallene står over):
- «forside» (med tallene, to ganger, den andre gangen også «galleri»)
- «ja gjør det» (commit og push)

ML godtok anbefalingen om å stoppe på 3,0 s i stedet for å gjøre hovedbildet mindre. Ingenting ble endret eller avvist.

### Åpne punkter
- Forsiden har LCP 3,0 s på mobil; kravet er 2,5 s.
- ML: se på siden i Edge, Opera og på telefon, og følge README én gang (fra første seksjon).

## 2026-12-12 kl. 22:16 — Mikolaj

### Oppgave
Føre inn den manuelle nettlesersjekken og skrive en melding til kunden om visningen.

### Plan
- Oppdatere nettlesertabellen i README med det ML faktisk har sjekket.

### Resultat
- README: Edge er sjekket av ML og virker. Opera og telefon står som ikke sjekket.
- Utkast til melding til kunden gitt i chatten (ikke lagret i repoet).

### Prompter og styring
Prompter ordrett, der kundens navn er byttet ut med «[kunden]»:
- «trenger ikke å sjekke telefon nå det viktigste er at applikasjonen kjører på nettleser på en maskin og den kjører bra på edge, hva skal jeg skrive og sende tril [kunden]»

ML valgte bort sjekken på telefon.

### Åpne punkter
Ingen nye. Sjekk i Opera og på telefon står fortsatt.

## 2026-12-12 kl. 22:24 — Mikolaj

### Oppgave
Avslutte Story 6.4 etter at ML flettet PR #35.

### Plan
- Sjekke flettingen og CI på `main`, og merke storyen som ferdig.

### Resultat
- PR #35 er flettet til `main`. CI på `main` er grønn, alle seks sjekkene.
- Story 6.4 og Epic 6 er satt til `done` på grenen `epic/6-etter-innlevering`. Ikke pushet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «jeg har flettet»

### Åpne punkter
Ingen nye.

## 2026-12-12 kl. 23:33 — Mikolaj

### Oppgave
Finne ut hva som gjenstår før innlevering, og rydde det som kan ryddes i repoet.

### Plan
- Gå gjennom åpne punkter, utgående commits og GitHub-issuene.
- Pushe grenen, lage pull request og lukke de gamle issuene med en statuskommentar.

### Resultat
- `epic/6-etter-innlevering` er pushet, og PR #36 mot `main` er laget. Bare dokumenter og logger er endret.
- GitHub-issue 1–7 er lukket med en kommentar om status på hver. Nr. 2 (registrering og forsikring) og nr. 3 (domene) er lukket som «ikke planlagt» og hører til en lansering.
- Lukket i `issues.md`: punktet om opprydding før levering (`arkiv/` var alt fjernet, hemmelighetsskanningen ble gjort i Story 6.4, og GitHub-oppgavene er nå ryddet).

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «hva står igjen for å fullføre prosjektet»
- «ja, push, lag PR og lukk issuene»

ML godtok forslaget. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye.

## 2026-12-13 kl. 02:05 — Mikolaj

### Oppgave
Sjekke flettingen av PR #36, og lagre det som gjenstår til neste økt.

### Plan
- Sjekke CI på `main`.
- Skrive en huskeliste utenfor repoet, og samle det gjenstående her.

### Resultat
- PR #36 er flettet, og CI på `main` er grønn, alle seks sjekkene. Alt arbeid ligger i `main`.
- Huskelisten er lagret hos ML utenfor repoet.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «jeg har flettet»
- «lagre alt vi skal fortsette imorgemn»

### Åpne punkter
Ingen nye. Disse står i `issues.md` fra før og tas først: spørre faglærer om product briefen gjelder som proposal, lese veiledningen for del 2, samle tilbakemeldingene fra kunden og stoppe visningen. Refleksjonsrapporten leveres innen 15. desember.
