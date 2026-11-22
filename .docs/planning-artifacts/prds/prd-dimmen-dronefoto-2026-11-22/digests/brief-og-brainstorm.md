# Digest: brief, addendum og brainstorm-intent

Kilder (lest i sin helhet):
- **B** = `.docs/planning-artifacts/briefs/brief-dimmen-dronefoto-2026-11-21/brief.md`
- **A** = samme mappe, `addendum.md` (svar fra Andreas, e-post 2026-11-21)
- **BI** = `.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/brainstorm-intent.md` (nyere; overstyrer B ved konflikt. BI sier selv at «alt kan endres».)

Merking: **[ASSUMPTION]** = markert som antakelse i kilden. **[BI-ARBEIDSANTAKELSE]** = BI kaller det antakelse/forutsetning uten å bruke ordet [ASSUMPTION]. **[ÅPENT]** = kilden sier selv at det er uavklart.

---

## 1. Faste fakta og mål

### Firma og prosjekt
- Dimmen Dronefoto: nytt, lite firma som Andreas Dimmen vil starte. Dronefoto og -video, først og fremst av eiendom i Oslo og omegn. (B)
- Andreas: over 4 års erfaring som droneoperatør, kurs og eksamen A1/A3, har levert foto og video til eiendomssalg. Ser seg selv som «fortsatt på amatørnivå». Starter uten logo, nettside og sosiale medier. (B, A)
- Utstyr: DJI Mini 4 Pro. Foto opptil 48 MP (RAW/JPG). Video opptil 4K/60fps HDR. Sakte film 4K/100fps og FHD/200fps. (A)
- Navn: «Dimmen Dronefoto» (full form), «Dimmen» (kort). «Dronefoto» må være med utad. «Dimmen» er Andreas' etternavn. (BI)
- Kontaktinfo: e-post og telefon oppgitt av Andreas (står i briefens tillegg; ikke gjentatt her). (A)
- Firma er ikke registrert nå, kommer senere. Ansvarsforsikring for droneflyging finnes. Droneoperatør-registrering: dokumentasjon sendes senere. (A)

### Hvem som bygger og drifter
- ML (utvikler) bygger som eget prosjekt for en bekjent. (B)
- [ASSUMPTION] Prosjektet fungerer samtidig som referanseprosjekt. (B)
- Redigering: ML gjør endringer i første versjon. Løsning for Andreas avtales etter prosjektet. Begge bør ha tilgang til å endre tekst. Andreas har uttrykt at han selv må kunne endre tekst, priser og bilder etter lansering. (A, B)
- Utenfor første versjon: innlogging og eget adminpanel. (B)

### Frist og rammer
- **Frist: 15. desember 2026**, innlevering i IBE160. Både nettsiden og dokumentasjonen fra BMAD-arbeidet leveres. (B)
- Metode: BMAD. Teknologi: HTML, CSS og JavaScript. Språk: norsk. (B)
- Hosting: Vercel som utgangspunkt. (B)
- Domene: `dimmendronefoto.no` (navnet «kan være»). ML ordner det om mulig; Andreas ber om beskjed hvis ML heller vil at han gjør det selv. **[ÅPENT]** hvem som eier og betaler. (A, B)
- Budsjett: ikke nevnt i noen kilde.
- Bilder fra tidligere oppdrag ligger på Google Drive; ML laster ned. Andreas sier ML kan bruke bildene han har sendt. (A, B)

### Målgrupper
- Hovedkunder: eiendomsmeglere og privatpersoner som selger bolig i Oslo og omegn. Meglere kjøper jevnlig og vil ha rask, forutsigbar levering til klar pris. Privatpersoner kjøper én gang og trenger trygghet og enkelhet. (B)
- [ASSUMPTION] Meglere er viktigste gruppe på sikt (gjentakende oppdrag). (B)
- Rot-behov for megleren (Five Whys): har mange oppdrag samtidig og vil slippe oppfølging av dronefoto helt, så tiden går til å selge flere boliger. (BI)
- Mål for forsiden: på fem sekunder i bilen på mobil skal megleren forstå hva Dimmen gjør og finne bestillingsknappen. (BI)
- Sekundær bruker: Andreas, som skal kunne stå inne for siden som firmaets ansikt utad. (B)

### Suksess og mål
- Besøkende forstår hva som tilbys, hva boligfoto koster og hvordan de bestiller, uten å spørre om noe. (B)
- Andreas får henvendelser via kontaktskjema eller telefon. (B) (se konflikt 8)
- [ASSUMPTION] Mål de første månedene: første betalende oppdrag kommer via siden. Konkret tall avklares med Andreas. (B)
- Siden laster raskt og fungerer godt på mobil. [ASSUMPTION] Mobil er sannsynligvis der de fleste meglere ser den. (B)
- Stil: rent og pent, lite tekst, få knapper, enkelt og raskt for kunden. «Proff, men ikke overdrevet»; troverdig og ærlig, ikke late som firmaet er større enn det er. (BI, B, A)
- Positivt særpreg: alt på ett sted: fastpris, hva som er inkludert, leveringstid, bruksrett, forsikring. 2 000 kr ligger under konkurrentenes frittstående dronepriser (3 000–5 000 kr per B), så det må stå tydelig at alt er inkludert. (B)

### Tjenester, pris og vilkår (fra Andreas)
| Tjeneste | Pris | Kilde / status |
|---|---|---|
| Boligfoto med drone | 2 000 kr per oppdrag, «alt er inkludert» | A, B. Megler kan bruke bildene fritt. Antall bilder og mva-status ikke oppgitt. |
| Dronevideo | Etter avtale, «Be om tilbud» | A, B |
| Tomt / næringsbygg | Etter avtale, «Be om tilbud» | A, B |

- Levering: innen 2–3 dager. (A, B)
- Dekning: Oslo, Asker, Drammen, Lillestrøm. (A, B)
- [ASSUMPTION] Ingen reisetillegg siden reise er inkludert (B). A sier at reisetillegg «ikke er omtalt»; B lister det som åpent spørsmål.

### Merkevare og visuelt (BI, med B/A som bakgrunn)
- Andreas: full frihet på logo og farger; svart/grått mot lysere farger. (A, B)
- Palett (coach-forslag, BI): bakgrunn off-white `#F7F5F0`; tekst `#1A1A1A`; sekundærtekst `#5C5C5C`; lyse flater dus blå `#A9BCD0`; gyllen `#E8A33D` KUN som fyll på bestillingsknappen (mørk tekst, kontrast ca. 8:1); mørk bunnseksjon `#1C1F26`.
- Logo (forslag): ordmerke DIMMEN i store bokstaver med bred sperring, «Dronefoto» mindre og grå under. Symbol: gylden sirkel (sola) som synker bak tynn horisontlinje. Mono sort/hvit variant for varebil og kreditering.
- Tema «lysshow»: rolig overgang fra lys topp (gyllen time, gyllen oransje og dus blå) til mørk bunn. Bestillingsknappen er «sola». Lyden rolig og luftig, følelsen en myk bris.
- Referansesider Andreas liker: oslodroneogfoto.no (favoritt, men «litt for proff»), follodronefoto.no, kvadratfoto.no/dronefoto, aviaprod.no/tjenester/dronefilm, fossdronefoto.no. (A)

---

## 2. Foreslåtte funksjoner per side (nyeste beslutning)

Meny (BI, overstyrer B): **Forside, Tjenester, Prosess, Galleri, Om oss, Kontakt.** Egen Priser-side droppet; pris vises under Tjenester. (B hadde 5 sider: Om, Tjenester, Prosess, Galleri, Kontakt.)

### Forside (BI, Must)
- Kort beskrivelse av selskapet (info kommer fra Andreas) og av hva selskapet gjør, med bildeeksempler.
- Ingen priser. Ingen Andreas-seksjon.
- Synlig bestillingsknapp (se 4). Oppnå «fem sekunder»-målet.
- Hero-video uten lyd: Could, usikker pga. LCP/mobilytelse.
- Fra inspirasjonsseksjonen (idé, ikke krav): tillitslinje under hovedbildet med løfter Andreas kan holde. Ikke Google-stjerner.

### Tjenester (BI, Must)
- Liste med pris til høyre på hver rad, kanskje med bildeeksempel per tjeneste. Tre tjenester: Boligfoto, Video, Tomt/næringsbygg.
- Trykk på en tjeneste gir bestillingsskjemaet. (Idé fra BI §7: knappene forhåndsvelger tjenesten, via f.eks. `?service=` i URL.)
- Idé (BI §7, ikke krav): pris med og uten mva. Krever avklaring av mva og hva prisen dekker.
- Fra B (ikke gjentatt i BI): Boligfoto 2 000 kr fast pris vist åpent; alt inkludert, bildene kan brukes fritt, levering 2–3 dager, dekning Oslo/Asker/Drammen/Lillestrøm; Video og Tomt/næringsbygg «etter avtale» med «Be om tilbud»-knapp. (se konflikt 1–3)

### Prosess (BI, Should)
- Tre steg: 1) bestilling mottatt, 2) bilder tas, 3) bildene leveres på mail. Værregel droppet foreløpig (avtales ved behov).
- **[ÅPENT]** Hva Andreas mener med «Prosess» må dobbeltsjekkes.
- B: [ASSUMPTION] 3–4 steg: ta kontakt, avtal tid og pris, flyging, levering. (overstyrt av BI)

### Galleri (BI, Must)
- Bilder i rutenett (grid); klikk forstørrer.
- Under hvert bilde: kort beskrivelse og tjenestenavn. Ingen pris under bildene.
- Klikk på tjenestenavnet leder til Tjenester. Egen bestillingsknapp på siden; bestilling skjer ikke via selve bildet.
- Bildene vises i lavt, skrått lys (dybde og form).
- Idé (BI §7): galleri delt etter tjeneste, kategori og tittel under bildet.
- B: utvalgte bilder fra tidligere oppdrag fra Google Drive. [ASSUMPTION] Bilder først; video kommer senere via embed når Andreas får YouTube-kanal.

### Om oss (BI, Must)
- Andreas vises KUN her. Profilbilde i elegante klær (alternativt bilde ute med dronen, hvis det finnes), navn, kort presentasjon, sertifikasjoner og erfaring listet under (personlig tillit siden anmeldelser ikke finnes).
- B beskrev «Om» annerledes (se konflikt 4).

### Kontakt (BI, Must)
- E-post og telefon.
- B: i tillegg kontaktskjema til e-post. BI flyttet skjemaet til footer (se konflikt 5).

### Footer, hele nettsiden (BI, justering 7)
- Mørk «natta»-flate med kontaktskjema (for spørsmål) og FAQ. Kontrast og lesbarhet må sikres. Kontaktskjemaets felt og FAQ-innhold er ikke definert.

### Bestilling (tverrgående, BI)
- Bestillingsskjema, **fem felt og ingen flere**: adresse, ønsket dato, navn, e-post, telefon. Separat fra kontaktskjemaet.
- Etter trykk blir knappen til en bekreftelse med klokkeslett (tidspunkt bestillingen ble sendt, ikke ankomsttid), på samme sted, uten ny side.
- Auto-bekreftelse og automatisk levering av bildene med lenke på mail.
- Sticky bestillingsknapp som følger scroll og «synker» mot bunnen; nederst lyser den gyllen.
- Ingen formulering på siden eller i bekreftelsen skal antyde dronelevering («Dimmen leverer bilder, ikke droner»).
- Manuelt hos Andreas: ta bildene, velge de beste, eventuelt redigere.

### MoSCoW (BI)
- **Must:** navn; forside; tjenester med pris; galleri; om oss; kontakt; bestillingsskjema (5 felt); knapp blir bekreftelse med klokkeslett; auto-bekreftelse og levering på mail; sticky bestillingsknapp som synker.
- **Should:** prosess (3 steg); lysshow; strukturert prisdata for AI-bestillere; leveringsløfte 72 t (må bekreftes).
- **Could:** knapp lyser gyllen og spretter mykt; lydsignal ved bestilling (av som standard, ingen autoplay); gatebilde til naboer i samme bestilling; hero-video uten lyd.
- **Won't:** ingen.

### Utenfor første versjon (B)
- Booking med kalender og betaling på nett; innlogging/adminpanel; blogg, kundeanmeldelser og referanser; aktive sosiale medier; organisasjonsnummer og registreringsbevis på siden (forsikring kan nevnes); droneoperatør-registrering nevnes først når bevis foreligger.
- Siden «gjøres klar» for å koble på Instagram, Facebook og YouTube senere, uten at kontoene må finnes ved lansering. (B)

---

## 3. Ikke-funksjonelle krav og begrensninger

- **Ytelse:** «laster raskt og fungerer godt på mobil» (B). BI skriver «LCP ≤ 2,5 s» og sier det står «i briefen», men **B inneholder ikke noe LCP-tall** (se hull H1). Hero-video kan stride mot dette (BI).
- **Lysshow/animasjon:** [ASSUMPTION] gjøres subtilt og skal ikke gå utover lastetid eller lesbarhet på mobil (B). Lyd: av som standard, ingen autoplay (BI).
- **Mobil først:** meglere ser sannsynligvis siden på mobil [ASSUMPTION] (B); forsiden skal fungere «på fem sekunder i bilen på mobil» (BI).
- **Tilgjengelighet:** kun nevnt via kontrast: gyllen knapp med mørk tekst ca. 8:1; kontrast og lesbarhet i mørk bunnseksjon (bestilling, skjema, FAQ) må sikres (BI). Ingen WCAG-nivå eller annet krav er angitt.
- **Personvern:** ikke nevnt i noen kilde. (Bestillingsskjema samler adresse, navn, e-post, telefon. Bildene viser andres boliger.) Se H5.
- **SEO:** ikke nevnt direkte. Nærmeste: «strukturert prisdata for AI-bestillere» (BI, Should). Se H6.
- **Hosting:** Vercel som utgangspunkt (B). Statisk HTML/CSS/JS. E-postsending fra skjema må løses via ekstern tjeneste (f.eks. Formspree) eller liten serverless-funksjon: **[ÅPENT]** (B).
- **Innhold og redigering:** tekst, priser og bilder bør ligge samlet (f.eks. egen innholdsfil) slik at ML og Andreas kan endre uten å røre koden. Redigeringsløsning for Andreas (enkel CMS eller filredigering) avtales etter prosjektet. (B)
- **Språk:** norsk. (B)
- **Tone:** troverdig og ærlig, ikke overdrevet proff. Bruk bare løfter Andreas kan holde (BI §7).
- **Rettslig/omdømme:** droneoperatør-registrering må være dokumentert før betalte oppdrag, uavhengig av firmaregistrering (B). Tillatelse til å vise bilder av andres boliger er uavklart.

---

## 4. Konflikter og hull

### Konflikter mellom briefen (B/A) og brainstorm-intent (BI)

1. **Pris.** B/A: Boligfoto 2 000 kr fast, vist åpent, alt inkludert (Andreas' eget svar). BI §6: «Pris per tjeneste ... ikke avklart. Ikke vis eller lov noe før det er bekreftet», men BI §3 og MoSCoW har «Tjenester med pris per tjeneste» (Must) og «liste med pris til høyre på hver rad». BI virker ikke å ha tatt inn at 2 000 kr allerede er oppgitt i B/A. Videre: B/A har Video og Tomt/næringsbygg «etter avtale»; BI sier «pris på hver rad» uten å si hva som vises for dem. Må avgjøres: vises 2 000 kr, og hva vises for video og tomt/næring.
2. **Bestilling vs «Be om tilbud».** B: Video og Tomt/næringsbygg får «Be om tilbud»-knapp; Prosess starter med «ta kontakt, avtal tid og pris». BI: kun ett bestillingsløp (fem felt, ingen telefon nødvendig, trykk på tjeneste gir bestillingsskjema), ingen tilbudsflyt. Uavklart: går video og tomt/næring gjennom det samme fem-felts-skjemaet uten pris og uten felt for å beskrive oppdraget (omfang, adresse for tomt, ønsket lengde), eller trengs det et eget «be om tilbud»-løp?
3. **Leveringstid.** A/B: «innen 2–3 dager» (Andreas har bekreftet). BI: 72 timer er «bare en arbeidsantakelse», ikke bekreftet, ikke lov noe på siden. Ikke samme løfte (2–3 dager ≈ 48–72 t, men «innen 2–3 dager» kan også bety ukedager). BI virker ikke å ha tatt inn A. Må avgjøres hvilket løfte siden gir (og om det er arbeidsdager).
4. **Sidestruktur.** B: 5 sider (Om, Tjenester, Prosess, Galleri, Kontakt), Om = kort tekst om tilbudet + kontaktinfo nederst + lysshow. BI: 6 sider (ny Forside; Om oss = kun Andreas). Lysshowet er flyttet fra Om til hele siden som tema. Forside og Om oss har dermed nytt innhold som ikke finnes i B.
5. **Kontaktskjema.** B: på Kontakt-siden, sender til e-post, og suksesskriterium er henvendelser via skjema eller telefon. BI: kontaktskjema (spørsmål) i footer på alle sider, Kontakt-siden har bare e-post og telefon, felt er ikke definert; i tillegg et separat bestillingsskjema. Hvordan dette fungerer teknisk (to skjemaer, to mottak) er ikke avklart.
6. **Automasjon.** B: ingen automatisering er nevnt; skjema bare «sendes til e-post»; booking, kalender, adminpanel og oppdragsstyring er utenfor første versjon/«neste steg». BI: Must på auto-bekreftelse på mail og **automatisk levering av bildene med lenke på mail**. Dette er et kvalitativt hopp for en statisk HTML/CSS/JS-side på Vercel (trenger backend/serverless, e-posttjeneste, og en plass for bildene med lenke, f.eks. Google Drive eller lagring). Ikke avklart om dette er «helautomatisk» eller om Andreas sender lenken manuelt fra en mal. BI sier også «Manuelt hos Andreas: ta bildene, velge de beste, redigere», så hvordan de ferdige bildene kommer inn i det automatiske løpet er uklart.
7. **Prosess.** B (4 steg inkl. «avtal tid og pris») mot BI (3 steg, bestilling mottatt, bilder tas, levering). BI sier selv at Andreas må dobbeltsjekkes.
8. **Telefon/kontaktveier.** B: suksess = henvendelser via kontaktskjema eller telefon. BI: «ingen telefon nødvendig» for bestilling, men telefon vises fortsatt på Kontakt. Hva som regnes som suksess (bestilling? henvendelse?) er ikke samkjørt.
9. **Lysshow.** B: animert lysshow som beveger seg mens man blar, på Om, subtilt [ASSUMPTION], gitt som Andreas' ønske. BI: lysshow er et fargeforløp lys til mørk gjennom hele siden, Should, pluss sticky knapp som «synker». Ikke definert om det fortsatt er en scroll-animasjon (B) eller bare gradient/tema (BI), og om det er Must (B: «Andreas ønsker lysshowet») eller Should (BI).
10. **Ytelseskrav.** BI henviser til «LCP ≤ 2,5 s i briefen», men B inneholder ikke et slikt tall.
11. **Andreas' redigering.** A: Andreas «må selv kunne endre» tekst, priser og bilder etter lansering; B/A (ML-avgjørelse): ML gjør endringer i første versjon. BI nevner ikke innholdsstyring. Ikke en ekte konflikt, men BI sin Must-funksjonalitet (priser per tjeneste, galleri) forutsetter at innhold kan oppdateres.
12. **Sosiale medier/YouTube.** B: «klar for å koble på» Instagram, Facebook, YouTube; video i galleri via embed senere. BI: ikke nevnt (hverken ja eller nei).
13. **Sertifikater/trygghet.** B: droneoperatør-registrering nevnes først når bevis foreligger; forsikring kan nevnes; organisasjonsnummer ikke. BI: «sertifikasjoner og erfaring» skal listes på Om oss; hvilke er uavklart (A nevner kurs/eksamen A1/A3 og over 4 år, men ikke dokumentasjon). Må ikke lede til at registrering vises før bevis.

### Hull (PRD trenger, ikke avgjort i kildene)

- **H1. Målbare ytelseskrav:** LCP-mål, vekt/budsjett for bilder, nettleser- og enhetsstøtte. (BI nevner LCP ≤ 2,5 s; B gir ingen tall.)
- **H2. Mva:** 2 000 kr inkl. eller eks. mva? Påvirker «pris med og uten mva» (BI §7). **[ÅPENT]** (B)
- **H3. Reisetillegg** til Asker, Drammen, Lillestrøm. **[ÅPENT]** (B). Dekningsområdet vises ikke i BI-strukturen; uklart hvor det står (Tjenester? FAQ? bestillingsskjema?) og hvordan adresser utenfor området håndteres.
- **H4. Bilder av andres boliger:** samtykke fra kunder/meglere til å vise dem offentlig. **[ÅPENT]** (B). Gjelder også «gatebilde til naboer» (Could, BI), som ikke er definert.
- **H5. Personvern:** personvernerklæring, samtykke og lagring for bestillings- og kontaktdata (adresse, navn, e-post, telefon), informasjonskapsler/analyse. Ikke nevnt noe sted.
- **H6. SEO og synlighet:** søkeord, metadata, lokal SEO, strukturert data. Kun «strukturert prisdata for AI-bestillere» (BI, Should), som igjen forutsetter bekreftet pris (konflikt 1) og er vanskelig for «etter avtale»-tjenester.
- **H7. Tilgjengelighet:** ingen WCAG-nivå, tastaturbruk, animasjon/«reduced motion», alt-tekster, støtte for lydsignal. Kun kontrastpunkter i BI.
- **H8. Skjemaer:** felt for kontaktskjema; validering (adresse, dato), spamvern, hvor e-post går (Andreas' gmail?), feilhåndtering når sending feiler (bekreftelsen med klokkeslett forutsetter at sending lyktes), og hvilken tjeneste som er valgt (BI sier fem felt, ingen tjenestefelt, mens `?service=` forhåndsvelger).
- **H9. Etter bestilling:** hva skjer hvis Andreas ikke kan på ønsket dato? «Bestilling mottatt» er ikke «bekreftet». Ingen definert avslag/endring/avlysning, værregel (droppet), eller betaling/faktura (hvordan, når, hvem).
- **H10. Leveranse av bilder:** hvor de ligger, hvor lenge lenken gjelder, format (RAW/JPG), antall bilder (ikke oppgitt), og bruksrett-tekst («megler kan bruke bildene fritt»; formelt vilkår?).
- **H11. FAQ-innhold** (ikke definert). **Forside-tekst** og **Om oss-tekst** (kommer fra Andreas). **Sertifikater/erfaring** som skal listes. **Foto av Andreas** (profil eller med drone?).
- **H12. Domene og drift:** eier og betaler av `dimmendronefoto.no`; hvem drifter e-post og hosting etter innlevering; budsjett (ikke nevnt).
- **H13. Redigeringsløsning for Andreas** etter prosjektet (CMS eller filer) og innholdsstruktur; avtales etter prosjektet (B).
- **H14. Suksesstall:** konkret mål for første måneder (B, [ASSUMPTION]); ingen måling (analytics) er nevnt.
- **H15. Hero-video og lyd** (Could): uavklart om det passer «enkelt og raskt» og ytelsesmålet.
- **H16. Visuell verifisering:** BI §7 sier konkurrentsiden bør ses visuelt (mobil/desktop) før layout velges; farger/logo er forslag som ikke er godkjent av Andreas.
- **H17. Skille mellom [ASSUMPTION] og avgjort:** flere B-punkter er markert [ASSUMPTION] og er ikke bekreftet av Andreas: referanseprosjekt; tapte oppdrag uten nettside; subtilt lysshow; ingen reisetillegg; Prosess 3–4 steg; galleri bilder først; meglere viktigste gruppe; mål om første betalende oppdrag; mobil som hovedkanal.
