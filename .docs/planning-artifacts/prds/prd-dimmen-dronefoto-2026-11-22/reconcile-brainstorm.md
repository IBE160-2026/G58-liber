# Avstemming: PRD mot brainstormingen

**Kilde:** `brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md` (med `.memlog.md` for idéene i råform).
**Avstemt mot:** `prd.md` og `addendum.md` (utkast 2026-11-22).
**Regel:** Bekreftelsene fra ML 2026-11-22 overstyrer brainstormen (leveringstid 2–3 dager, 2 000 kr på alle tre tjenester, alle tjenester bestilles direkte, ingen automatisk bildelevering, kontaktopplysninger utelatt). Disse avvikene er ikke regnet som hull.

## Oppsummering

Funksjonene (sider, skjema, bekreftelse, validering) er godt dekket. Det kvalitative er det som har falt ut: hensikten «slippe oppfølging» som styrende krav, følelsen og lysshowets innhold, knappen som «sola» som synker, og merkevarens logikk. Disse står i beste fall som prosa i Visjon eller i addendum, uten krav som kan testes.

## Viktigste hull

### H-1. «Slippe oppfølging» er bare en visjonssetning, uten krav, mål eller ærlig avveining
- **Brainstorm:** Rot-behovet (Five Whys 5) er at megleren vil slippe oppfølgingen helt. Konsekvensidéene var én-knapps bestilling, ingen telefon nødvendig, auto-bekreftelse, og at megleren «får tilbud og tidspunkt automatisk».
- **PRD:** Visjonen (§1) gjentar hensikten. Etter ML-bekreftelsen er tidspunktet nå manuelt (FR-12, UJ-1: «Andreas bekrefter tidspunktet»). Det er en ny oppfølging for megleren, og PRD-en sier ikke at den svekker hovedhensikten.
- **Mangler:**
  - Ingen FR, NFR eller SM måler «uten oppfølging». SM-3 tester bare forståelse.
  - Ingen svartid er lovet (Q-17 er åpen), så kunden vet ikke hvor lenge hun venter.
  - «Ingen telefon nødvendig» er ikke et krav. Telefon er et obligatorisk felt, men ikke noe kunden må bruke.
  - FR-12 sier hva som skjer videre, men ikke når.
- **Forslag:**
  - Skriv eksplisitt at manuell bekreftelse er et bevisst unntak fra «ingen oppfølging».
  - Legg inn et krav om at bekreftelsen gir et tidsrom for når kunden hører fra Andreas (når Q-17 er svart).
  - Legg inn et mål av typen «en bestilling krever ingen telefon fra kunden».

### H-2. Lysshow, følelse og tone er redusert til «lys topp til mørk bunn»
- **Brainstorm:**
  - Lyden er rolig og luftig, følelsen en «myk bris».
  - Tid på dagen er sen ettermiddag med lavt sollys (gyllen time).
  - Farger: gyllen oransje og dus blå himmel som blir mørkere nedover.
  - Bunnen er nesten helt mørk, og knappen lyser gyllen der.
  - Galleribildene vises i «lavt, skrått lys» med lange skygger, som gir dybde og form.
  - Stilen er rolig og redaksjonell, med små etiketter og tynne skillelinjer, lite tekst og få knapper.
- **PRD:**
  - FR-26 (Should) sier bare «rolig fra lys topp til mørk bunn».
  - Gyllen time, dus blå himmel og «myk bris» står i addendum §1, ikke i noe krav.
  - Galleri-FR-ene (15–18) har ingenting om skrått lys eller dybde.
  - «Lite tekst, få knapper» står bare i Visjon. Det finnes ingen testbar grense for antall knapper eller mengde tekst per skjermbilde.
  - Tekststilen (rolig, redaksjonell) finnes ikke som krav. Den står bare under «inspirasjon» i addendum.
- **Konsekvens:** UX og utvikling får ingen krav som sikrer at siden *føles* som brainstormingen bestemte. Det er den kvalitative forskjellen mot konkurrentene.
- **Forslag:** Legg inn kvalitative designkrav under §4.8 (tone, tempo, «myk», bildebehandling i lavt lys). Legg til en tone- og tekstregel i NFR eller Constraints («rolig, lite tekst, få knapper»).

### H-3. Må-punkt 11 «Sticky bestillingsknapp som synker» er redusert til «følger med»
- **Brainstorm:**
  - Knappen er «sola». Alt vender seg mot den, den følger med under scroll og synker mot bunnen som sola mot horisonten.
  - Nederst ligger den og lyser gyllen.
  - Dette er den bærende metaforen og knyttes til navnet («Dimmen» ~ «dimme»).
- **PRD:**
  - FR-13 krever bare at knappen er synlig og følger med.
  - Beskrivelsen av «synker» og «lyser nederst» finnes ikke som krav.
  - I §6.2 er Could-punkt 13 omskrevet til «spretter mykt», og «lyser gyllen nederst» er falt ut.
  - Metaforen står bare i addendum §1.
- **Motsigelse i merkevaren:**
  - Brainstormen sier at gull «ikke brukes andre steder» enn på knappen. PRD (FR-25) og Visjon sier «eneste sterke farge», men tillater gull også i logosymbolet.
  - Logoen er i addendum byttet fra solnedgang-symbolet (som bar metaforen og navnekoblingen) til en drone med gylden linse. Solen står kun som «alternativ».
  - Overgangen er ikke begrunnet i brainstormen og kommer fra prototype v2. Q-16 dekker valget, men ikke at den bærende metaforen svekkes.
- **Forslag:**
  - Avgjør om «synker mot bunnen» er Must (som i brainstormen) eller bevisst nedgradert, og skriv det inn i FR-13 eller i en egen FR.
  - Skriv inn atferden for knappen nederst («lyser gyllen»).
  - Gjør det eksplisitt at gull i logoen er et unntak fra «bare på knappen».

### H-4. Navn og merkevare (Must-punkt 1) har ikke et eget krav
- **Brainstorm:**
  - Navnet «Dimmen Dronefoto» med kortform «Dimmen» overlevde «Si det høyt» i telefonsvarer, kreditering og varebil.
  - «Dronefoto» må være med utad, fordi «Dimmen» alene fungerer først etter at man kjenner dem.
  - «Dimmen» er Andreas' etternavn.
  - Kreditering og varebil var testsituasjoner for navn og logo.
- **PRD:**
  - Bare ordlisten (§3) sier hvordan navnet brukes. Det er ingen FR eller testbar konsekvens som sier at «Dronefoto» skal være med første gang, eller at kreditering følger en fast form.
  - Krediteringen «Foto: Dimmen Dronefoto» står bare i addendum.
  - Må-punktet «Navn» har dermed ikke noe krav i §4, selv om det står som Must i brainstormen.
  - Kobling mellom navn, personlig tillit og Andreas som person er bare antydet i Om oss.
- **Forslag:** Legg inn en FR i §4.8 om navnebruk (full form første gang, kreditering, sidetitler) med en testbar konsekvens.

### H-5. Mindre avvik og tap
- **Prosess er Should i brainstormen** (punkt 4), men står som vanlig In Scope i §6.1 og FR-19 uten prioritet. SM-1 krever «alle Must-krav», så Prosess kan bli behandlet som Must.
- **Forsidetekst:** Brainstormen sier at selskapsinfo «kommer fra Andreas». PRD-en antar at ML skriver teksten og Andreas godkjenner (FR-2, `[ASSUMPTION]`). Det er ikke begrunnet.
- **Dårlig vær:**
  - Idéene var nytt tidspunkt avtales, eller dagen deles (innefoto først, utefoto en annen dag).
  - PRD-en har bare «avtales ved behov» (FR-19 Out of Scope, Q-12).
  - FR-23 krever likevel et FAQ-svar om dårlig vær som ikke kan love noe. Det finnes ikke et gjeldende innhold for svaret.
- **«Kort kvalitetslinje» i galleriet:** Brainstormen (Antropolog) foreslo galleri med ekte bilder og en kort kvalitetslinje. PRD-en har galleri og tillitslinje, men ingen kvalitetslinje.
- **Galleri delt etter tjeneste (idé fra oslodroneogfoto.no):** Idéen var å dele galleriet etter tjeneste. PRD-en har tjenestenavn under bildet (FR-16), men ingen filtrering eller deling.
- **«Pris med og uten mva.»:** Brainstormen foreslo dette (megler/bedrift). PRD-en har det bare som spørsmål (Q-1) og som «bør sjekkes».

## Dekket uten hull (kort)

- Må 2, 3, 5, 6, 7, 8, 9: FR-1 til FR-6, FR-8 til FR-10, FR-15 til FR-17, FR-20 til FR-22.
- Må 10: endret etter ML-bekreftelse. Auto-bekreftelse er dekket (FR-12), automatisk levering bevisst tatt ut (Non-Goals).
- Should 17 (strukturert prisdata): FR-7. Should 12 (lysshow): FR-26, men se H-2.
- Could 13 til 16: §6.2, men se H-3 for 13.
- Tillitslinje med bare holdbare løfter, ingen Google-stjerner: FR-3.
- Ordlyd «Dimmen leverer bilder, ikke droner»: FR-1 og Constraints.
- Lydsignal av som standard: addendum §1 og §6.2.
- Kontrast i bunnseksjonen: FR-22 og NFR-3.
- Andreas bare på Om oss: FR-2 og FR-20.
