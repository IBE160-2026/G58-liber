# Dimmen Dronefoto

Nettside for Dimmen Dronefoto, et nytt, lite firma for dronefoto og -video, først og fremst av eiendom i Oslo og omegn. Siden skal la eiendomsmeglere og boligselgere se tjenester, priser og eksempler, og bestille.

Prosjektet er laget i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng). Gruppe G58 består av Mikolaj Liber.

## Status per 29. november 2026

Prosjektet er i planleggingsfasen. **Applikasjonen er ikke bygget ennå**, så det finnes ingen kjøreoppskrift. Hittil er det valgt Next.js, og database sammen med e-post. Arkitekturen er under arbeid. Leveringsfristen er 15. desember 2026.

## Planlegging

Arbeidet følger BMAD-metoden. Les dokumentene i denne rekkefølgen:

| Dokument | Innhold |
|---|---|
| [Product brief](.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/brief.md) | Utgangspunktet for prosjektet (merket som utkast). Planen er endret siden, se PRD-en |
| [Brainstorming](.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md) | Idéer og retning |
| [Research](.docs/planning-artifacts/research/) | Konkurrenter, regelverk, teknikk og brukerstemmer |
| [PRD](.docs/planning-artifacts/prds/prd-dimmen-dronefoto-2026-11-22/prd.md) | Kravene til nettsiden |
| [Visuelt design](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md) | Farger, typografi og komponenter |
| [Brukeropplevelse](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md) | Sidestruktur, oppførsel, tilgjengelighet og brukerreiser |
| [Skisser](.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/) | HTML-skisser. Last ned repoet og åpne filene i en nettleser |

## Prosess og bruk av KI

Arbeidsøktene er logget i [`.logs/mikolaj/`](.logs/mikolaj/), og åpne punkter er samlet i [`issues.md`](.logs/mikolaj/issues.md).

## Mappestruktur

| Mappe | Innhold |
|---|---|
| `.docs/` | Planleggingsdokumenter for Dimmen Dronefoto |
| `.logs/` | Sesjonslogger |
| `_bmad/` og `.claude/` | BMAD-rammeverket og verktøyene KI-assistenten bruker |

## Bytte av prosjekt

Arbeidet startet med en bookingnettside for AURA SKIN Klinikk. 21. november 2026 ble prosjektet byttet til Dimmen Dronefoto. Materialet fra det tidligere prosjektet ble fjernet fra `main` 29. november. Det finnes fortsatt i git-historikken, under taggen `arkiv-aura`. Se [loggen fra byttet](.logs/mikolaj/990-2026-11-21-13-44-34-bytt-til-dimmen-dronefoto.md).
