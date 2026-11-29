# Validation Report — Dimmen Dronefoto

- **DESIGN.md:** `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/DESIGN.md`
- **EXPERIENCE.md:** `.docs/planning-artifacts/ux-designs/ux-dimmen-dronefoto-2026-11-22/EXPERIENCE.md`
- **Kjørt:** 2026-11-22 (rubric walker og tilgjengelighet; ingen side er kjørt, så skjermleserfunn må verifiseres når siden er bygget)

## Overall verdict

Paret er et solid grunnlag for arkitektur og bygging. Alle fire brukerreiser har komplette flyter, alle fargetokens har hex, og alle referanser løser seg. Det er ingen kritiske funn. Svakhetene er tokenlaget (avstander og typografi utenfor skalaen), noen komponenter som bare er spesifisert i én av filene, og noen kanttilstander i bestillingsløpet.

Tilgjengelighetsgjennomgangen gir «godkjent med forbehold». Alle tekstpar som dokumentene bruker, består AA, men tre høye funn bør rettes før arkitektur: feil i den mørke bunnseksjonen er usynlige, fokusmarkering mangler flere steder, og statusmeldingene i bestillingsløpet kan ikke implementeres slik de står.

## Category verdicts

- Flow coverage — strong
- Token completeness — adequate
- Component coverage — adequate
- State coverage — adequate
- Visual reference coverage — ikke aktuelt ennå (skisser er laget i `.working/`, men ikke koblet inn)
- Bloat & overspecification — adequate
- Inheritance discipline — adequate
- Shape fit — strong
- Tilgjengelighet (WCAG 2.1 AA) — godkjent med forbehold

## Findings by severity

### Critical (0)

### High (3, alle fra tilgjengelighet)

**Tilgjengelighet** — F-01: feil i bunnseksjonen er usynlige (DESIGN, Colors og Components)
Feilkant og feiltekst er spesifisert som ink, som gir 1,06:1 mot natta.
Fix: bruk on-night (15,1:1) og legg til en feilvariant for night-field.

**Tilgjengelighet** — F-02: fokusmarkering er ufullstendig
Bare gull-knappene og feltene har fokus. Lightbox, lenker, FAQ-summary, galleribilder, radioknapper og hopp-lenker mangler. Ink-ring på overlay i lightbox gir 1,01:1 mot svart.
Fix: ett globalt fokus-token, med dobbel ring (outline, ikke bare box-shadow) og on-night-ring på mørk flate og over bilder.

**Tilgjengelighet** — F-03: statusmeldinger er ikke implementerbare (EXPERIENCE, State Patterns)
Dynamisk innsatt `role="status"` annonseres ofte ikke. Fokus krever `tabindex="-1"`. `disabled` på send-knappen mister fokus.
Fix: tom live-region fra sidelasting, `aria-disabled`, og `tabindex="-1"` på bekreftelsen.

### Medium (rubric 14 og tilgjengelighet 15, utdrag)

**Tokens** — avstander utenfor skalaen (13, 14, 15, 17, 18, 22, 26, 28 px) og hardkodet 112 px i bunnseksjonen. Flere tekststiler mangler typografitoken.
**Tokens** — `service-row.height: 84px`, knapper 54 px og felt 48 px er faste høyder. Bytt til `min-height` (F-04: klippes ved 200 % zoom).
**Kontrast** — den sticky gull-knappen flyter over alle flater, men tabellen har bare gull mot background og natta. Mot blue er forholdet 1,1:1, mot sky 1,45:1.
**Kontrast** — grå «Dronefoto» i logoen og eyebrow ligger på toppgradienten, der grå er forbudt (4,49:1). Bruk `#555555` (5,01:1) eller ink (F-06).
**Komponenter** — «Valgt tjeneste» med «Bytt tjeneste» mangler visuell spec. Faktaliste og Profilkort har bare et [ASSUMPTION]-avsnitt. Tjenestekort, tagg, logo og bestillingsskjema mangler atferdsrad.
**Forside** — hero, bildebånd, tjenestebånd og dekorbånd brukes, men er aldri definert som seksjoner eller komponenter.
**Tilstander** — ukjent `?service=`-verdi, nettleser-tilbake og dobbelttrykk etter «sendt», og hva kunden ser når honeypot eller tidsjekk avviser en innsending.
**Tilgjengelighet** — lenkestil i løpende tekst (F-07), hopp-lenker (F-08), skjemakrav (F-10), alternativ tekst og lightbox-navn (F-11), sticky knapp på lav viewport (F-12), trykkflater under 24 px (F-13), sidetitler og overskriftsnivåer (F-14), lightbox-fokus (F-15), manglende kontrastpar i tabellen (F-16), feilvisning bare med tykkelse (F-18).
**Inheritance** — tillitslinjen står «under hovedbildet» i PRD og EXPERIENCE, men «under hovedteksten» i DESIGN.

### Low (rubric 25 og tilgjengelighet 8)

Se `review-rubric.md` og `review-accessibility.md`. Blant dem: EXPERIENCE sier «seks sider» mens PRD har fem pluss Prosess som Should; åpne punkter er nummerert fra 2; komponentnavn varierer (`info-card` og «Tjenestekort», `footer` og «Bunnseksjon»); memlog-beslutningene (hovedlogo, dus blå under test) står ikke i spinene.

## Reviewer files

- `review-rubric.md`
- `review-accessibility.md` (inkluderer tabell over 33 tekstpar og 26 ikke-tekstpar)
- Skisser: `.working/key-tjenester.html`, `key-om-oss.html`, `key-prosess.html`, `key-kontakt.html`

## Oppfølging 2026-11-29

F-01, F-02 og F-03 er rettet i `DESIGN.md` og `EXPERIENCE.md`, sammen med de mekaniske merknadene. Rapporten over er ikke kjørt på nytt, så rettingene er ikke uavhengig kontrollert. Middels og lave funn er ikke systematisk behandlet.
