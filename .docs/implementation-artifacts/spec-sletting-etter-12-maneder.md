# Sletting av gamle bestillinger og meldinger

13. desember 2026. Tidligere valgt ført som kjent mangel (Story 6.4). ML ba om å få den bygget likevel.

## Krav

Personvernerklæringen: opplysningene slettes senest 12 måneder etter at oppdraget eller henvendelsen er avsluttet.

## Valg

- **Kommando, ikke automatisk jobb.** Appen er ikke publisert, og ingen vert er valgt. Kommandoen følger mønsteret til `npm run unsent`.
- **Forhåndsvisning først.** `delete-old` endrer ingenting. `delete-old:confirm` sletter.
- **11 måneder**, så løftet holdes når kommandoen kjøres én gang i måneden.
- **Ingen migrering.** Tidspunktet for avslutning lagres ikke. Tiden regnes fra da raden kom inn, eller fra bekreftet oppdragsdato hvis den er senere.
- **Ingen personopplysninger** i utskriften (AD-10).

## Ikke med

- Automatisk kjøring. Må settes opp når vert er valgt.
- Sletting av e-post, både hos Andreas og i `mail-out/`.
