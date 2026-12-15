# Innleveringssjekk og rydding av grener

## 2026-12-15 kl. 10:32 — Mikolaj

### Oppgave
ML spurte om alt er klart til innlevering (frist 15. des. kl. 23:59): selve siden, GitHub-repoet, API-nøkler og hvordan læreren kan teste adminsiden. ML ba så om at ferdig flettede grener ble slettet.

### Plan
- Sjekke git-status, åpne PR-er og issues, CI på `main`, sjekklista `neste-steg.md` og refleksjonsrapport-utkastet.
- Sjekke repoet for hemmeligheter, lokale stier og personopplysninger, og se på rot, grener og filstørrelser.
- Forklare hva som kreves for å kjøre appen og teste admin (README, `.env.example`).
- Slette grenene etter MLs ja.

### Resultat
- Repoet er klart: alle PR-er til og med #47 er flettet, ingen åpne PR-er eller issues, CI på `main` grønn etter #47. Ingen hemmeligheter, lokale stier eller ekte telefonnumre i sporede filer. `.env` og `data/` er ikke sporet.
- Ingen `node`- eller `cloudflared`-prosess kjørte, og port 3000/3200 var ikke i bruk. Den offentlige visningen er altså stoppet (ikke sjekket hos Cloudflare).
- Ingen API-nøkler trengs: databasen er PGlite i `data/`, e-post skrives som `.eml` til `mail-out/`, og `npm run setup` lager `BETTER_AUTH_SECRET`. Læreren tester admin med `admin@example.test` / `endre-dette-passordet` på `/admin` (README, «Prøv siden»).
- ML bekreftet at siden ikke må publiseres på nett, og at sosiale medier tas etter innleveringen.
- Slettet de seks ferdig flettede grenene på GitHub og lokalt: `docs/innlevering`, `docs/readme-oppdatering`, `feat/grense-innloggingsforsok`, `feat/slette-gamle-opplysninger`, `fix/tilbakemelding-kunden`, `innlevering/logger`. Slettet også den lokale `innlevering/status`; de to loggcommitene der lå allerede i `main` (to loggfiler identiske, begge endringene i `issues.md` finnes). Igjen: `main` og taggen `arkiv-aura`. Kjørte `git fetch --prune`.
- Refleksjonsrapporten er ikke ferdig: «Din tur»-boksene (karriere, læring, punktene ML faktisk mener, de fire svarene på 150–250 ord), dato `[DD.12.2026]`, skjermbilder og ordtelling gjenstår.

### Åpne punkter
- Refleksjonsrapporten må skrives ferdig og leveres i Wiseflow innen 15. des. kl. 23:59 (boksene over). Utkast: `refleksjonsrapport-utkast.md` i OneDrive-mappen `IBE160-refleksjon`.
- ML har ikke lest veiledningen for del 2 og sensorveiledningen, så det er ikke bekreftet om innleveringen krever noe mer (for eksempel repo-lenke eller vedlegg i Wiseflow). Står allerede som åpent punkt fra 2026-11-29.
- README-eksemplene under «Prosess og bruk av KI» er ikke lest av ML ennå, og Story 2.5 (sosiale medier) tas etter innleveringen. Begge står allerede i `issues.md` fra 2026-12-13.

### Prompter og styring
ML sine viktigste prompter (ordrett):
- «er alt klart til innlevering av prosjektet_»
- «men er selve siden og github klar da?»
- «den må ikke være publisert på nett, sosiale medier er ikke opretter enda så det tar man etterpå»
- «trenger vi noen api nøkler? og hvordan kan læreren teste adminside?»
- «Okay,Github repo er klart og ryddig også?»
- «hva syns du er best?»
- «ja, slett grenene»

Styring:
- ML presiserte at siden ikke må ligge på nett. Det avklarte kravet, og punktet om publisering ble droppet.
- ML aksepterte at sosiale medier utsettes til etter innleveringen.
- Claude foreslo å slette de flettede grenene og la `innlevering/status` ligge til innholdet var sammenlignet. ML godtok anbefalingen (slette alt) og ga uttrykkelig tillatelse til slettingen.
- Fjernet fra loggen: lokale stier utenfor repoet er utelatt, og ingen personopplysninger om kunden er tatt med.
