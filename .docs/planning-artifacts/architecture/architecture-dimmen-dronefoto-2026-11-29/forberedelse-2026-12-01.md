# Forberedelse til arkitekturøkten 2026-12-01

Skrevet 2026-11-30. Arket tar ingen avgjørelser. Beslutninger føres i `.memlog.md`, og arkitekturdokumentet (`ARCHITECTURE-SPINE.md`) er fortsatt en tom mal.

## 1. Sjekk dette i undervisningsmateriellet før økten

| Spørsmål | Hvorfor det betyr noe |
|---|---|
| Må nettsiden ligge på nett, eller holder det at den kjører på din maskin? | Avgjør hosting, domene, database i drift og ekte e-post nå (Q-7). |
| Finnes det krav til database, teknologi eller hva som teller som frontend og backend? | Avgjør om databasevalget kan stå. |
| Må forslaget eller produktbriefen være godkjent? Er det gjort? | Godkjenningen er ikke bekreftet. |
| Hva krever refleksjonsrapporten (del 2, 30 %), og når er fristen? | Kan påvirke hva vi må dokumentere underveis. Veiledningen for del 2 er ikke lest. |

Skriv ned svaret og hvor du fant det. Finner du ikke svaret, skriv «fant ikke». Da går vi videre med en tydelig merket antakelse. Du kan gi Claude veiledningene i økten. Ikke legg dem i repoet, siden det er offentlig.

Sensorveiledningen for del 1 er lest. Den krever at sensor kan starte appen på en ren maskin ved å følge README. Claude fant ikke noe publiseringskrav i den.

## 2. Dette er bestemt

- Ett prosjekt for både frontend og backend, med **Next.js 16** (ML 2026-11-29).
- Bestillinger **lagres i en database** og sendes på **e-post**. **Ingen adminside** (ML 2026-11-29).
- PRD-en er oppdatert 2026-11-30 og er utgangspunktet. Disse kravene styrer arkitekturen mest:

| Krav | Kort sagt |
|---|---|
| FR-9, FR-14 | Skjemaene kontrolleres også på serveren, med vern mot søppelpost uten cookies. |
| FR-10 til FR-12, FR-36 | Bestillingen lagres, sendes til Andreas og bekreftes til kunden. |
| FR-29, FR-31 | Tekst, priser og bilder ligger i én innholdsfil, og hver tjeneste har egen side. |
| FR-32 til FR-35, FR-37 | Bevegelsene må virke i Next.js og respektere «reduser bevegelse». |
| NFR-4, NFR-5 | Ingen sporingscookies. Siden har en serverdel. |
| NFR-9 | Appen kan kjøres og testes lokalt uten kontoene våre, med automatiske tester. |

## 3. Dette er foreløpig

- PostgreSQL hos Supabase ved publisering, PGlite lokalt og i tester, og Drizzle. Du har ikke bekreftet dette.
- Lokal levering uten publisering.

## 4. Valg vi tar i økten, i denne rekkefølgen

| # | Valg | Claudes forslag (ikke vedtatt) |
|---|---|---|
| 1 | Publisering | Lever lokalt, hvis materiellet tillater det. |
| 2 | Database | Behold PGlite og Drizzle. La Supabase vente til en lansering. |
| 3 | E-posten feiler (Q-20) | Vis «sendt» bare når bestillingen er lagret og Andreas har fått e-posten. Lagre meldinger på samme måte. |
| 4 | E-post lokalt | Testmodus som skriver e-posten til fil eller terminal. Ekte tjeneste kan velges senere. |
| 5 | Kontaktopplysninger | Repoet er offentlig, men siden skal vise Andreas' telefon og e-post (FR-21). Hold ekte verdier utenfor Git og bruk plassholdere ellers. Hvordan avgjøres i økten. |
| 6 | Mappestruktur og innholdsfil | Tas sammen i økten. |
| 7 | Testing, formatering og arbeidsmåte | Verktøy velges i økten. Forslag fra før: linter og formatter fra første dag, og en gren og PR per oppgave. |

For valg 2 trenger du **én setning med egne ord** om hvorfor. Den må du kunne forklare for sensor.

## 5. Slik går økten

1. Du svarer på punkt 1.
2. Vi tar valgene i punkt 4 ett om gangen. Claude forklarer, og du velger.
3. Claude sjekker versjonene på nytt. Sist sjekket 2026-11-29.
4. Claude skriver arkitekturdokumentet og kontrollerer det.
5. Neste steg er å dele arbeidet i epics og stories (mindre oppgaver).

## 6. Tidsplan (forslag, flyttet en dag)

Fristen er 15. desember. Planen forutsetter 3–4 timer per dag.

| Dato | Arbeid |
|---|---|
| 1. des | Arkitektur |
| 2. des | Kort oppdatering av `DESIGN.md` og `EXPERIENCE.md` til forslag B, deretter epics og stories |
| 3. des | Prosjektoppsett som kjører |
| 4.–9. des | Alt som er Must |
| 10.–11. des | Testing og kvalitetssikring. Should bare hvis det er tid |
| 12.–13. des | README og opprydding. Test oppstart på en ren maskin |
| 14. des | Reserve |
| 15. des | Levering |

Målet var et kjørende oppsett 2. desember. Det flyttes til 3. desember i dette forslaget. Planen har ikke satt av egen tid til refleksjonsrapporten, fordi krav og frist ikke er lest.

## 7. Greit å vite om repoet

Alt fra 30. november ligger på grenen `design/forslag-b`. Det er ikke flettet inn i `main` og ikke pushet.
