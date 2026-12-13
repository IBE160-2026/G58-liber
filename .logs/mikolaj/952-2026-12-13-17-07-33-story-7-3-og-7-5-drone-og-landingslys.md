# Story 7.3 og 7.5: droner i logo og meny, landingslys

## 2026-12-13 kl. 17:07 — Mikolaj

### Oppgave
ML spurte hvordan vi ligger an mot fristen 15. desember, og ville deretter bygge de to
ekstra storyene 7.3 og 7.5, siden det var tid til overs.

### Plan
- Statussjekk mot GitHub (ingen åpne PR-er eller issues, CI grønn på `main`) og sprint-status.
- `bmad-build` med [spesifikasjon](../../.docs/implementation-artifacts/spec-7-3-og-7-5-drone-og-landingslys.md),
  bygging, tester, én kodegjennomgang med underagent, MLs visning i nettleseren, så commit.

### Resultat
- **7.3:** propellene i logoen snurrer ved peker og finger; et trykk over 0,5 s bare snurrer.
  En drone på 14 px står foran gjeldende menyside. Streken under menypunktet er tatt bort.
- **7.5:** små lys rundt «Bestill tjeneste», over droneovergangen (ca. 0,4 s), uten ekstra venting.
- Gjennomgangen (Blind Hunter) ga ti rader i triage: fem rettet, fem avvist eller avgjort av ML.
  Viktigst: et langt trykk kunne likevel åpne forsiden hvis musen gled av logoen og tilbake,
  og lysene sloknet av den vanlige `pageshow` på en treg første lasting.
- Verifisert: lint, format:check, typecheck, 495 enhetstester, bygg og 286 nettlesertester grønne.
- `DESIGN.md`, `EXPERIENCE.md` og `epics.md` oppdatert for drone uten strek; sprint-status:
  7.3, 7.5 og epic 7 er `done`.
- Commits på grenen `epic/7-drone-og-landingslys`: a505869 (kode), 8b73c1b og én liten
  docs-commit. Etter MLs «ja» ble grenen pushet og PR #38 åpnet mot `main`; ML fletter selv. ML flettet PR #38 2026-12-13 kl. 17:19 (CI grønn på PR-en).
- Ingen server lyttet på port 3200 under økten, så den midlertidige visningen for kunden
  så ut til å være stoppet. Tunnelen er ikke sjekket.

### Prompter og styring
Ordrett fra ML (ingenting fjernet):
- «hvordan ligger vi ann?»
- «implementering er helt ferdig?»
- «vi har litt tid så 7.3 og 7.5 kan vi ta nå»
- «lys over overgangen, og ja til underagent»
- «jeg likte ikke dronen pluss uiunderstrekk på menyvalg, vi må gå kun en av de»
- «prøv med bare drone først»
- «ok»
- «ja» (til push og PR)
- «ferdig»
- «husk hva vi har gjort»
- «løs konflikten i PR #37»
- «ja, ta nye skjermbilder»
- «husk det vi har gjort»

Claude anbefalte å ikke bygge mer og heller bruke tiden på refleksjonsrapporten; ML valgte å
bygge. ML godtok at lysene ligger over overgangen (anbefalt) og én underagent. ML avviste drone
og strek sammen, slik storyen og DESIGN sa, og godkjente bare drone etter å ha sett det.

Etterpå: PR #37 (README) kom i konflikt med `main` i `issues.md`. `main` ble flettet inn i
grenen, linjene fra begge sider beholdt, og resultatet pushet. Skjermbildene av forsiden og
galleriet i PR-en viste fortsatt strek under menyvalget, fra før 7.3. ML ba om nye bilder:
`forside.jpg` og `galleri.jpg` er tatt på nytt (1280 × 800) og lagt i PR-en. ML flettet PR #37 2026-12-13 kl. 17:32.

### Åpne punkter
- Prøve propellene (finger) og landingslysene på en ekte telefon.
- Med «reduser bevegelse» skjer det ingenting ved et langt trykk på logoen (slik storyen er
  skrevet). Avgjøre om det skal være slik.

## 2026-12-13 kl. 18:13 — Mikolaj

### Oppgave
ML likte ikke lysene ved «Bestill tjeneste» (FR-37): de ble for mye og hang etter. De skulle
endres eller fjernes.

### Plan
- Finne lysene, fjerne dem på en egen gren fra `main` og vise siden i nettleseren før commit.
- Etter MLs ønske: prøve et delikat lys i stedet, lagt på selve knappen så det ikke kan henge etter.

### Resultat
- De små lysene er fjernet (komponent, stil, e2e-testene og `data-order-button`).
- Den fylte knappen har et svakt lys ved peker over, litt sterkere ved trykk (ren CSS i
  `globals.css`). Det gjelder også «Send bestilling». Ved tastaturfokus vises fokusringen som før.
- Årsaken til etterslepet: lysene var et eget lag tegnet der knappen sto ved trykket, og ble
  stående etter at siden hadde byttet.
- PRD, DESIGN, EXPERIENCE, epics og sprint-status sier at FR-37 / Story 7.5 er endret, og hvorfor.
- Verifisert: lint, bygg og 282 nettlesertester grønne. Typesjekk og 495 enhetstester ble kjørt
  etter fjerningen, før CSS-en kom. Lyset har ingen egen test; det er sett i skjermbilde og av ML.
- Commit e9d0b54 på `fix/fjern-landingslys`, pushet, PR #40 mot `main`.
- CI på PR-en feilet først på Prettier i to filer (ikke kjørt lokalt); formatert og pushet på nytt.
- Loggen ligger denne gangen på PR-grenen, ikke på `innlevering/status`.

### Prompter og styring
Ordrett fra ML (ingenting fjernet):
- «Jeg likte ikke lysarbeidet der man trykker bestill, blir for mye også henger den langt etter, den må endres/fjernes»
- «vi kan prøve med en delikatt lysefekkt»
- «jeg likte det, comit push og lag pr»

Claude valgte først å fjerne lysene helt. ML ville prøve en delikat lyseffekt i stedet, godtok
det nye lyset etter å ha sett det, og ba om commit, push og PR.

### Åpne punkter
- Prøve lyset ved trykk på knappen på en ekte telefon (erstatter punktet om landingslysene).
