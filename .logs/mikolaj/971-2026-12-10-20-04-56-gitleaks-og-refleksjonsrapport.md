# Gitleaks og skrivehjelp til refleksjonsrapporten

## 2026-12-10 kl. 20:04 — Mikolaj

### Oppgave
ML ba om hjelp til refleksjonsrapporten. Rapporten skal ML skrive selv, med egne ord, og levere i Wiseflow. Den skal ikke inn i repoet. Etterpå spurte ML om Gitleaks er verdt å bruke, og ba om at det ble installert og kjørt mot repoet.

### Plan
- Hente fakta fra alle loggene, blant annet delene «Oppgave» og «Prompter og styring».
- Lage en skrivehjelp som følger kursets mal punkt for punkt, med stikkord, fakta og spørsmål, men uten ferdige avsnitt. Legge den sammen med en kopi av malen i en egen mappe utenfor repoet.
- Installere Gitleaks med winget, skanne hele git-historikken og arbeidskopien med hemmelighetene skjult (`--redact`), og sjekke hvert treff for hånd.

### Resultat
- **Refleksjonsrapporten:**
  - Skrivehjelpen og en kopi av malen ligger i en egen mappe på MLs maskin. Den er utenfor repoet og blir ikke committet. Stien er fjernet her.
  - Claude har ikke skrevet tekst til selve rapporten.
  - Claude anbefalte hele setninger og avsnitt, og lister bare der malen legger opp til det (2.3, 2.4 og 7.1).
- **Gitleaks 8.30.1** ble installert med winget.
- **Historikken:** 198 commits ble skannet og ga 3 treff. Alle er falske alarmer:
  - `e2e/admin-user.ts`: et testpassord som bare brukes til Playwright, `e2e-passord-kun-for-test`.
  - `src/server/auth/index.test.ts`: en testhemmelighet i en enhetstest.
  - `_bmad/_config/files-manifest.csv`: en SHA-256-sjekksum av en fil.
- **Arbeidskopien:** 24 treff, ingen lekkasjer.
  - `.env` har den ekte lokale `BETTER_AUTH_SECRET`, men den er git-ignorert, og `git log --all -- .env` viser at den aldri har vært committet.
  - Resten ligger i `.next/` (byggeresultat, git-ignorert) og `node_modules/`, i tillegg til de tre testverdiene over.
  - Treffet «private-key» i `.next/` er kode fra biblioteket `jose` som sjekker om en tekst starter med `-----BEGIN PRIVATE KEY-----`. Det er ikke en nøkkel.
- Ingen filer i repoet ble endret. Rapportene fra Gitleaks ble lagret midlertidig på maskinen, ikke i repoet.
- Punktet i `issues.md` om å skanne for hemmeligheter før levering står fortsatt åpent, fordi skanningen må kjøres på nytt rett før levering.

### Prompter og styring
Ordrett. Lokale stier er fjernet.

| Prompten min | Styring og resultat |
|---|---|
| «Kan du hjelpe meg med en refleksjonsrapport rund prosjektet? Det er ikke noe som skal bli sendt til github mer hjelp for meg som skriove det med egne ord» | Claude ga struktur og spørsmål, men ingen ferdig tekst. |
| «[sti til malen fjernet] her er templaten» | Claude laget skrivehjelpen etter malen. |
| «kan du åpne filen» | Fila ble åpnet. |
| «hvor skal jeg skrive den» | Claude anbefalte en kopi av malen i VS Code, utenfor repoet. |
| «ja men husk at raporten skal ikke til githiub den sender jeg via wiseflow» | **Godtok** mappa. ML presiserte at rapporten leveres i Wiseflow, og det ble lagret i Claudes minne. |
| «burde jeg skrive fulle setninger i raporten eller?» | Claude anbefalte hele setninger, med lister bare der malen legger opp til det. |
| «Er gitleaks noe jeg/vi bør laste ned og bruke, eller ikke» | Claude anbefalte å skanne nå og før levering, men ikke å legge det inn i CI. |
| «ja, installer og skann» | **Godtok** anbefalingen. |

ML avviste ingenting i denne økten.

### Åpne punkter
- Skriv ned erfaringer fra byggingen underveis. De trengs til «Fase 2: Utvikling» og «Tekniske utfordringer» i refleksjonsrapporten.

## 2026-12-12 kl. 23:30 — Mikolaj

### Oppgave
Lage et faktagrunnlag om byggefasen til refleksjonsrapporten, hentet fra loggene. ML skriver rapporten selv.

### Plan
- Lese loggene fra byggingen, `issues.md`, git-historikken og `sprint-status.yaml`.
- Skrive stikkord og spørsmål, ikke ferdige avsnitt.

### Resultat
- Stikkordfil lagret hos ML utenfor repoet. Innholdet legges ikke her.

### Prompter og styring
Prompter ordrett (ingen opplysninger er fjernet):
- «gjør det» (svar på forslaget om å lage lista)

ML godtok forslaget. Ingenting ble endret eller avvist.

### Åpne punkter
Ingen nye. Rapporten skal leveres innen 15. desember.
