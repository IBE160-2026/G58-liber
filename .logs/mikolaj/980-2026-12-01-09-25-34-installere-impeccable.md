# Installere Impeccable-skillen

## 2026-12-01 kl. 09:25 — Mikolaj

### Oppgave
Installere design-skillen Impeccable i prosjektet og sjekke at den kan brukes, uten å endre nettsidekoden.

### Plan
- Lese installasjonsverktøyet, skillen og oppstartsfilene før installasjon.
- Installere bare for Claude Code, i prosjektet.
- Sammenligne de installerte filene med kilden.

### Resultat
- **Installert** i `.claude/skills/impeccable/` (versjon 4.12.1, commit `d0a9235`, 63 filer, ca. 2 MB), og `skills-lock.json` er laget. Skillen vises i skill-listen uten omstart. Ingenting av dette er committet. Ingen nettsidekode er endret, og ingen hooks er lagt til.
- **Feil underveis:** `npx skills add pbakaus/impeccable` (med valg for ikke-interaktiv kjøring) la `.agents`-utgaven i `.claude/skills/`. Den viste til `.agents/skills/...`, som ikke finnes, og brukte `$impeccable`. Rettet ved å installere på nytt fra `https://github.com/pbakaus/impeccable/tree/main/.claude/skills/impeccable` (`-a claude-code --copy -y`). En `agents/`-mappe som lå igjen fra første forsøk, er slettet.
- **Kontrollert:** installerte filer er like Claude Code-utgaven i kilden (linjeskift ikke sammenlignet).
- **Sikkerhetsrapport** (skills.sh, 2026-11-30): Gen «Safe». Snyk «Critical»: skillen laster ned og kjører et program ved første bruk, ifølge Snyk uten oppgitt verifisering; i tillegg to middels funn (lesing av nettsider, kommandoer som kan endre hooks og prosjektoppsett). Socket: ett lavt varsel om `modern-screenshot.umd.js`; ingen tydelige tegn på skadevare.
- **Egen kontroll:** begge oppstartsfilene kontrollerer SHA-256 ved nedlasting og avviser feil sum (lest `.cmd` i sin helhet, shell-skriptet med søk). Summene ligger i samme repo, så de beskytter ikke mot en ondsinnet utgiver. Et program satt med `IMPECCABLE_BIN` eller som allerede ligger lokalt, kjøres uten denne summen. Selve programmet er ikke gjennomgått, og det er verken lastet ned eller kjørt.

### Prompter og styring
**Ordrett (limt inn i meldingen):**
> Installer Impeccable-skillen i dette prosjektet. Kjør i terminalen:
>
> npx skills add pbakaus/impeccable
>
> Sjekk deretter at skillen ligger i .claude/skills/ (eller vises i skill-listen). Hvis installasjonen feiler, prøv alternativet: /plugin marketplace add pbakaus/impeccable.
>
> Ikke endre noe i koden til nettsiden ennå. Skriv til slutt om installasjonen gikk bra, og om jeg må starte Claude Code på nytt for at skillen skal lastes.

Ingenting er fjernet fra prompten. Resultatet er ikke vurdert av ML ennå.

**Claudes egne valg:** ekstra valg i kommandoen, ny installasjon fra Claude-mappen og sletting av `agents/`. Plugin-alternativet ble ikke brukt.

### Åpne punkter
- Før første bruk av Impeccable: avgjøre om det nedlastede programmet kan kjøres, gitt Snyk-funnet.
- Avgjøre om `.claude/skills/impeccable/` og `skills-lock.json` skal i det offentlige repoet. Committes de: sjekke lisenskrav, og at shell-skriptet beholder LF-linjeskift (`core.autocrlf` er på).
- Etter en eventuell oppdatering av skillen: sjekke at filene ikke viser til `.agents/skills`.
