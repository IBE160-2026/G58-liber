# Valideringsrapport — Dimmen Dronefoto (UX)

- **DESIGN.md:** `DESIGN.md`
- **EXPERIENCE.md:** `EXPERIENCE.md`
- **Kjørt:** 2026-12-01, etter oppdateringen til designforslag 1 (grafitt)
- **Gjennomganger:** rubrikk, tilgjengelighet, samsvar med PRD

## Samlet vurdering

DESIGN.md er ren og står i riktig rekkefølge. Alle fargene har hex-verdi, og kontrasttabellen stemmer når den regnes ut på nytt. Men spinene er ikke klare som kontrakt for arkitektur og stories ennå. Det har tre årsaker:

1. **Designforslag 1 bryter PRD-en på to punkter som ble oversett da forslaget ble laget:**
   - Forsiden viser priser og overskriften «Bilder tatt av Andreas». FR-2 sier «ingen priser og ingen Andreas-presentasjon».
   - De egne sidene for hver tjeneste (FR-31) mangler.
2. **EXPERIENCE.md ble bare lappet og har rester av den lyse retningen:** `{colors.gold}`, `service-row`, brytepunkter på 640 px, «ingen feilfarge», «blå flate».
3. **Tekst og fokus over hovedbildet har for svak kontrast.** I tillegg bryter skissens skjema reglene i spesifikasjonen for fokus og statusmeldinger.

## Vurdering per kategori (rubrikk)

| Kategori | Vurdering |
|---|---|
| Flytdekning | tilstrekkelig |
| Token-fullstendighet | **brutt** |
| Komponentdekning | tynn |
| Tilstandsdekning | tilstrekkelig |
| Visuelle referanser | tilstrekkelig |
| Oppblåsthet | tilstrekkelig |
| Arvdisiplin | tynn |
| Formtilpasning | sterk |

## Antall funn

| Gjennomgang | Kritisk | Høy | Middels | Lav |
|---|---|---|---|---|
| Rubrikk | 5 | 10 | 10 | 7 |
| Tilgjengelighet | 0 | 7 | 19 | 12 |
| Samsvar med PRD | 2 | 6 | 6 | 4 |

## Viktigste funn

### Kritisk
- **[PRD] Priser på forsiden (FR-2).**
  - PRD-en sier «Forsiden viser ingen priser og ingen Andreas-presentasjon».
  - DESIGN.md har «Priser rett på forsiden» som en Do og knappen «Se priser», og skissen har prisliste. EXPERIENCE.md Flow 2 sier derimot «ingen pris».
  - *Retting:* ML bestemmer om PRD-en eller designet skal endres.
- **[PRD] Tjenestesidene mangler (FR-31).** De står ikke i informasjonsarkitekturen eller i flytene. *Retting:* legg til `/tjenester/<tjeneste>` i IA, og la tjenestenavn i Galleri og «Les mer» lede dit.
- **[Rubrikk] Ukjente tokens og komponenter i EXPERIENCE.md.** `{colors.gold}`, `{colors.row-hover}` og `service-row` finnes ikke i DESIGN.md. *Retting:* bytt til `price-row`/`service-section` og eksisterende tokens.
- **[Rubrikk] «Siden har ingen feilfarge»** (åpent punkt) motsier `{colors.error}`.
- **[Rubrikk] Brytepunktene er ulike.** EXPERIENCE.md Responsive bruker 420/640/1200, mens DESIGN.md bruker 600/900/1000/1180.

### Høy
- **[Tilgjengelighet] Tekst over hovedbildet** kan få ca. 1,5–2,5:1 over lyse bildepartier på mobil (WCAG 1.4.3). *Retting:* toning på minst ca. 0,7 bak tekstblokken, og måling mot det lyseste bildet.
- **[Tilgjengelighet] Fokusringen** i `#DAD6CE` er nesten usynlig mot den lyse knappen og over lyse bilder (1,0–1,45:1). *Retting:* totonet ring, det vil si outline i aksentfarge og en mørk ytre `box-shadow`.
- **[Tilgjengelighet] Skjemaet i skissen:**
  - `disabled` på knappen etter sending gjør at fokus forsvinner.
  - Det finnes ingen `role="alert"`-region.
  - Klokkeslettet lages med `toLocaleTimeString`.
  - Disse feilene må ikke kopieres inn i Next.js.
- **[Tilgjengelighet] Uten JavaScript** finnes det ingen mobilmeny, fordi `hidden` står i HTML-en.
- **[Tilgjengelighet] Droneovergangen** kan dekke siden i opptil 4 s mens fokus flyttes under sløret.
- **[PRD] FR-4/FR-5: utdatert tekst.**
  - Spesifikasjonen har fortsatt «ingen pris før Q-1», «inkl./eks. mva» og «alle bildene, redigert».
  - Spesifikasjonen mangler «Eks. 10–20 bilder» og «Innholdet avtales på forhånd».
- **[PRD] Bevegelse:**
  - FR-35 (scrolleeffekter) er motsagt av «ingen parallakse».
  - FR-34 (drone i logo og meny) og FR-37 (landingslys) mangler.
- **[PRD] FR-21:** Kontakt er ikke egen side i skissen. Dekningsområde og «svar innen 24 timer» mangler på Kontakt.
- **[Rubrikk] Komponenter uten motpart:**
  - `button-send`, `confirmation`, `faq-item`, `trust-line`, `gallery-grid` og `credit` mangler i DESIGN.md.
  - `filter-chip`, `page-transition`, husfilm, hurtiglenker og mobilmeny mangler oppførsel i EXPERIENCE.md.

### Middels og lav (utvalg)
- Prisraden gir vannrett scroll ved 320 px (WCAG 1.4.10).
- Den faste bestillingsknappen står etter footer i DOM-en.
- Filterknappene er 44 px, mens kravet er 48 px.
- Det finnes ingen token for plassholdertekst.
- Forsiden kan vise to fylte «Bestill tjeneste»-knapper samtidig (FR-13).
- FAQ-en mangler avbestilling og flytting.
- Inspiration sier «én skrift».
- Kildelisten i EXPERIENCE.md peker på den gamle lyse prototypen.
- «Store tall» på forsiden bør sjekkes mot NFR-8.

## Gjennomgangsfiler
- `review-rubric.md`
- `review-accessibility.md`
- `review-prd.md`
