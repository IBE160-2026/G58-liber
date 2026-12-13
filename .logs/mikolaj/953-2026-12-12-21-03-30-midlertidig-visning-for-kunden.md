# Midlertidig visning av netsiden for kunden

## 2026-12-12 kl. 21:03 — Mikolaj

### Oppgave
ML ville sende en lenke til netsiden til kunden, slik at kunden kan se gjennom den før innleveringen. Siden var ikke publisert noe sted.

### Plan
- Sjekke om siden allerede lå på nett.
- Velge en midlertidig tunnel framfor publisering: hosting er ikke avgjort, og databasen (PGlite) trenger fast lagring.
- Kjøre en egen produksjonsutgave med egen database og eget adminpassord, fordi testpassordet i `.env.example` ligger åpent i repoet.

### Resultat
- Installerte `cloudflared` 2026.12.0 med winget på MLs PC.
- Laget egen database i `data/visning` og nytt adminpassord i `data/visning-passord.txt` (mappen står i `.gitignore`).
- Kjørte `npm run build` fra arbeidskopien på `epic/6-innlevering`, med ukommitterte endringer. Startet `next start` på port 3200, bare for lokal maskin, og en Cloudflare-tunnel til den. MLs server på port 3000 ble ikke rørt.
- `/`, `/galleri`, `/tjenester`, `/bestill`, `/kontakt` og `/om-oss` svarte 200 på den offentlige adressen. Adminpålogging og bestilling gjennom tunnelen er ikke prøvd.
- Adressen og passordet står ikke i loggen, siden repoet er offentlig.
- Ingen kode ble endret.
- Senere samme kveld bygde en annen økt (Story 6.4) på nytt i samme mappe. Serveren på port 3200 ble startet på nytt med samme adresse. Etterpå svarte sidene, admininnloggingen og `/admin` 200. Bestilling er fortsatt ikke prøvd.

### Prompter og styring
Ordrett, der kundens navn er byttet ut med «[kunden]»:

1. «hvordan kan jeg få sendt lenke til netsiden til [kunden] slik at han kan se gjennom før innleveringen»
2. «hvordan kan han åpne lenken da¨»
3. «ja, installer cloudflared og lag lenken»

ML godtok forslaget om midlertidig tunnel. Ingenting ble endret eller avvist.

### Åpne punkter
- Stoppe den midlertidige visningen (tunnel og server på port 3200) når kunden har sett siden.
- Samle tilbakemeldingene fra kunden før innleveringen 15. desember.
- Visningen viser testverdier for e-post og telefon fra `.env`.

## 2026-12-13 kl. 19:32 — Mikolaj

### Oppgave
ML ba om en ny lenke til kunden.

### Plan
- Sette opp visningen på samme måte som sist: egen database i `data/visning`, eget adminpassord, server bare lokalt og en Cloudflare-tunnel til den.

### Resultat
- Kjørte migrasjonene på `data/visning` og `npm run build` fra `innlevering/logger` (samme kode som `main`).
- Startet `next start` på port 3200 og en ny tunnel. MLs server på port 3000 ble ikke rørt.
- Forsiden, galleri, tjenester, bestill, kontakt, om oss og admininnlogging svarte 200 på den offentlige adressen. Bestilling er ikke prøvd.
- Adressen og passordet står ikke i loggen, siden repoet er offentlig.
- Serveren og tunnelen kjører som bakgrunnsjobber i Claude Code-økten, og stopper hvis økten lukkes.

### Prompter og styring
Ordrett, der kundens navn er byttet ut med «[kunden]»:

1. «kan du lage ny lenke til [kunden]»

ML har ikke svart på resultatet ennå.

### Åpne punkter
- Stoppe visningen når kunden har sett siden, og samle tilbakemeldingene (står allerede i `issues.md`).

