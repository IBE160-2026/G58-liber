# Story 1.4 – sende bestillingen og få bekreftelse

## 2026-12-10 kl. 23:16 — Mikolaj

### Oppgave
Fullføre Story 1.3 (PR #14, CI, fletting) og bygge Story 1.4 med `bmad-build`: bestillingsskjemaet kobles til serveren, bestillingen lagres, Andreas og kunden får e-post, og kunden ser en bekreftelse.

### Plan
- Story 1.3: PR #14 og grønn CI. ML flettet.
- Story 1.4: issue #15 og grenen `story/1-4-sende-bestillingen`.
  - Plan i [spec-1-4-sende-bestillingen.md](../../.docs/implementation-artifacts/spec-1-4-sende-bestillingen.md).
  - Koding ved underagent, egen kontroll, tre gjennomgangsagenter og retting.

### Resultat
- Story 1.3: PR #14 flettet (`893e6e7`), issue #13 lukket.
- Story 1.4: lokal commit (se `git log`), ikke pushet, status `review`.
  - `submitBooking` sjekker spam og alle feltene på serveren.
  - `createBooking` lagrer først, med prisen fra `content.json`, og ved nytt forsøk oppdateres raden bare mens e-posten ikke er sendt.
  - Deretter sender `notifyOwner` til Andreas, og kunden får bekreftelse ved første vellykkede sending.
  - `ActionForm` er en felles skjemakomponent med statusregion og feilregion fra start, «Sender …», låste felt og «Bestilling sendt kl. HH:MM».
  - «Ny bestilling» er en lenke som også virker uten JavaScript.
- Kontrollert selv:
  - ESLint, Prettier og `tsc` gir ingen feil.
  - 198 Vitest-tester, `next build` og 41 Playwright-tester er grønne.
  - En egen prøve viste at sending uten JavaScript gir bekreftelsen.
- Gjennomgangen ga 20 funn: 10 rettet, 8 avvist og 2 utsatt til Story 1.5. Det viktigste var at kundens rettelser ble ignorert ved nytt forsøk, og at et brudd i nettet tok bort skjemaet.

### Prompter og styring
- «done» (Story 1.3 flettet).
- «start story 1.4».
- «1, godkjenn og fortsett».
- «ok, fortsett» og «lets go».
- Ingen personopplysninger eller lokale stier er tatt med.

### Åpne punkter
- Story 1.5: sjekk med NVDA at bekreftelsen ikke leses opp to ganger (statusregionen og fokus på boksen).
- Story 1.5: bestillinger som henger i `sending` (fra Story 1.1).
