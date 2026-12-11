# Ny plan mot innleveringen

## 2026-12-11 kl. 15:19 — Mikolaj

### Oppgave
ML ville først kutte stories på grunn av tidsplanen, og deretter ha med så mye som mulig, særlig droneovergangen og designet, med fire dager igjen.

### Plan
- Lese storyene og PRD-en, og foreslå hva som beholdes.
- Justere etter MLs svar, og skrive planen inn i `epics.md` og `sprint-status.yaml`.
- Lage en `/goal` for kontaktdelen (Story 2.2–2.4).

### Resultat
- Commit `709aa5d`: ny plan i [epics.md](../../.docs/planning-artifacts/epics.md) (Milepæler og kuttrekkefølge) og i `sprint-status.yaml`.
- Alle Must-stories bygges. 7.2, 7.4 og 7.1 er tatt inn igjen. 6.3, 7.3 og 7.5 bygges bare hvis det er tid. 2.5, 3.4, 3.5, 4.3 og 4.4 venter til etter innleveringen.
- PRD-en er ikke endret, siden ingen Must-krav er kuttet.

### Prompter og styring
Ordrett, med skrivefeil.

| Prompten min | Styring og resultat |
|---|---|
| «P[ grunn av stram tidsplan så tror jeg vi må kutte drastisk stories […] vi må droppe små stories og fokusere på det sentrale i applikasjonen» (limt inn, forkortet her) | Claude foreslo sju pakker, uten droneeffektene og uten 4.2 og 5.3. |
| «eller tenker du vi klarer alt? Det blir kanskje mye? jeg har likevel 4 dager igjen så vil gjøre så mye som mulig, drone overgangen vil jeg gjerne ha med og design er også fokus i prosjektet de sier den er viktig» | **Avviste** kuttforslaget. Claude laget en dagsplan med alle Must-stories og droneovergangen. |
| «ja, oppdater og lag /goal for kontaktdelen» | **Godtok** dagsplanen. |

### Åpne punkter
- Hvis byggingen havner bakpå: kutt ekstraene først, så husfilmen (7.1), så scrolleffektene (7.4).
- Sette av tid hver dag til refleksjonsrapporten.
