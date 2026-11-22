# Research-digest for PRD: Dimmen Dronefoto

Uttrekk fra fire research-rapporter (alle hentet 2026-11-21, ikke juridisk rådgivning). Merking: **[belagt]** = kilde lest og tydelig; **[søkeutdrag/svak]** = kun søkeutdrag eller én svak kilde; **[antatt]** = slutning fra research, ikke kildebelagt. Kilder: DR = regelverk-rapporten, TR = teknisk, UV = kundestemme, KR = konkurranse (alle under `.docs/planning-artifacts/research/<mappe>/research.md`).

## 1. Krav og begrensninger fra regelverk

**Droneregler (hva siden kan/ikke kan si)**
- Mini 4 Pro (har kamera) må operatørregistreres [belagt, DR 2 / LT]. A1/A3-kompetansebevis er ikke påkrevd under 250 g, men gyldig i 5 år og kan vises som tillitssignal [belagt, DR 2].
- Ansvarsforsikring er IKKE lovpålagt for droner under 250 g i åpen kategori (BSL A 7-2 § 6, LT) [belagt]. Siden skal ikke påstå at forsikring er «påkrevd»; den kan nevnes som frivillig tillitssignal. Dette retter brief og issue #2, som antok krav. Norsk LT-side ga 404 og Avinor er ikke lest på punktet.
- Åpen kategori: maks 120 m, aldri over folkemengder [belagt, DR 3]. 5 km-sone rundt flyplasser står fortsatt hos Avinor, tillatelse via Avidrone/Ninox Drone [middels, udatert]. Oslo sentrum er restriksjonsområde R102 og krever LT-tillatelse [middels-høy]. Mulig endring av 5 km-regelen er foreslått, ingen vedtak funnet [lav tillit på tidsplan]. Ingen byspesifikke funn for Kjeller, Asker, Drammen [lav].
- Konsekvens for siden: ikke love at alle adresser i Oslo/Asker/Drammen/Lillestrøm kan flys. Legg forbehold: «Enkelte adresser nær flyplasser eller i restriksjonsområder krever tillatelse og kan ta lengre tid» (DR 3, forslag fra research). Luftrom sjekkes per adresse i Avinors dronekart før hvert oppdrag.

**Personvern / samtykke (galleriet)**
- Datatilsynet: når en virksomhet filmer hus som skal selges er samtykke «mest aktuelt» rettslig grunnlag; råd: sladd ansikter og bilnummer, informer de som filmes, slett opptak når huset er solgt [belagt, DR 5; veiledningen gjelder FILMING, sist endret 2023-11-16, uavklart om den gjelder stillbilder].
- Galleriet viser andres boliger. Andreas' «ML kan bruke bildene» er ikke samtykke fra boligeier. Research anbefaler skriftlig samtykke per bilde/oppdrag (som tillater visning i markedsføring) eller anonymiserte bilder; ingen identifiserbare adresser, mennesker, bilnummer i bilder eller bildetekster [belagt som Datatilsynets råd; anvendelsen på galleri er DRs slutning, middels].
- Opphavsrett: fotografen har opphavsrett (åndsverkloven § 2); bilder av personer kan ikke vises uten samtykke (§ 104) med unntak bl.a. reklame for fotografens virksomhet [middels, lovtekst gjengitt via verktøy, ordlyd bør kontrolleres på Lovdata].
- Kontaktskjema samler navn, e-post, adresse: kort personvernerklæring bør finnes; hva den må inneholde (GDPR art. 13) er IKKE undersøkt [åpent].

**Markedsføring / pris**
- Priser mot forbrukere skal vises inkl. mva (prisopplysningsforskriften § 3; e-handelsloven § 9) [middels]. Gjelder kravet B2B (meglere)? Ikke belagt; antakelse at meglerpriser kan vises eks. mva er ikke verifisert [antatt].
- Mva-registrering ved 50 000 kr avgiftspliktig omsetning (ca. 25 oppdrag à 2 000 kr) [høy]. Periode ikke oppgitt på siden.
- E-handelsloven § 8: kontaktinfo/org.nr. på siden der virksomheten er registrert; om ren markedsføringsside med skjema omfattes er ubekreftet [antatt]. Foretak (enkeltpersonforetak) er frivillig å registrere i Enhetsregisteret, men kilder motsier hverandre [uavklart].
- Markedsføringsloven selv er ikke lest. Bytt/Forbrukertilsynet (søkeutdrag): AI-stylede/digitalt redigerte boligbilder må merkes, redigering som skjuler feil kan bryte loven [middels/svak, UV 6]. Siden bør si at bildene ikke styles digitalt på måter som skjuler forhold ved boligen.

**Cookies / analyse**
- Ekomloven § 3-15: samtykke kreves for lagring/tilgang på brukerens utstyr, unntatt strengt nødvendig [høy for loven]. At «ingen banner» holder uten sporingscookies er en tolkning fra søkeutdrag [lav]. Praktisk: ingen Google Analytics, ingen innebygde kart/video som setter cookies, spamvern uten cookies; da trengs trolig ikke banner [antatt/slutning].

## 2. Tekniske funn som begrenser valg

- **Hosting:** Vercel Hobby er etter vilkårene kun for «personal or non-commercial use» (vilkår oppdatert 2026-10-19) [høy for ordlyd, middels for tolkning]; en side som markedsfører betalt tjeneste er trolig kommersiell. Vercel Pro 20 USD/bruker/mnd. Cloudflare Pages Free: ingen forbud funnet, men heller ingen eksplisitt tillatelse [middels]; Netlify uklart; GitHub Pages forbyr «online business» på gratis. Vilkår lest i utdrag via verktøy. **Anbefaling:** bygg ren statisk HTML/CSS/JS, vertsuavhengig; velg produksjonsvert før lansering (Vercel Pro eller Cloudflare Pages etter bekreftelse). Skoleinnleveringen trenger ikke betalt hosting.
- **Kontaktskjema:** Formspree Free = 50 innsendinger/mnd (beskrevet «for testing and development»); alternativ: funksjon + Resend (3 000 e-post/mnd, 100/dag) med Turnstile. Ingen kilde belegger EU/EØS-lagring eller databehandleravtale for noen av dem [uavklart]. Web3Forms ikke lest (403). **Anbefaling:** Formspree eller tilsvarende i v1, hold avsender/mottaker generisk (byttbar), honeypot + tidsjekk i JS i stedet for reCAPTCHA (reCAPTCHA setter cookies [antatt]). Konkurrenter hadde defekte skjema: test hele flyten (Gmail, inkl. spam-mappen) ved lansering.
- **Innholdsredigering (ML + Andreas):** v1-anbefaling: all tekst/priser/bildelister i én `content.json`, ML redigerer; Andreas kan redigere via GitHubs nettleser-editor hvis han får GitHub-konto med skrivetilgang [middels]. Decap CMS krever OAuth-tjener og GitHub-skrivetilgang (fungerer ikke på Vercel uten ekstra oppsett). Pages CMS (invitasjon uten GitHub-konto) er ikke bekreftet å virke på ren HTML: testes senere (ca. 1 time) [lav-middels]. Åpent arkitekturvalg: hente JSON med JS (påvirker første innlasting/SEO) eller bygge HTML ved deploy [antatt, ikke avgjort].
- **Domene:** `.no` kan holdes av privatperson 18+ med norsk fødselsnummer og norsk adresse, eller organisasjon med org.nr. [høy, Norid, side fra 2021]. Domeneshop 99 kr/år (én registrar) [middels]. Anbefaling (slutning): Andreas som innehaver, ML teknisk kontakt; eier er åpent (issue #3). Cloudflare Pages krever Cloudflare-nameservere for apex-domene.
- **Ytelse/bilder:** mål LCP ≤ 2,5 s og CLS ≤ 0,1 [belagt, web.dev]. Hero-bilde i HTML med `fetchpriority="high"`, ikke lazy; alle `<img>` med width/height. Skaler ned 48 MP-originaler før opplasting; forhåndsgenerer størrelser/WebP med sharp, `srcset`/`sizes` [anbefalt; konkrete størrelser/kvalitetsverdier IKKE belagt]. Vercel Image Optimization (Hobby 5 000 transformasjoner/mnd) ikke bekreftet på ren HTML.
- **Lightbox:** native `<dialog>` med `showModal()`, ingen bibliotek [belagt, MDN, Baseline].
- **Animasjon ("lysshow"):** CSS scroll-driven animations (spesifikasjon kladd, støtte oppgitt av én kilde: Chrome/Edge 115, Firefox 159, Safari 26 [ubekreftet]) med `@supports` + IntersectionObserver som reserve; animer kun `transform`/`opacity`; respekter `prefers-reduced-motion` (erstatt bevegelse, f.eks. gli til toning); GSAP kun om nødvendig [belagt via MDN/web.dev/GSAP-doc; støttetabell bør sjekkes].
- **Lokal SEO:** LocalBusiness-markup krever name+address; Andreas har ikke foretak/adresse ennå og vil kanskje ikke vise privatadresse: hopp over markup til foretak finnes, men skriv unike titler/meta og alt-tekst. Sitemap ikke påkrevd. Google Business Profile (tjenesteområde, skjult adresse) kun søkeutdrag [lav].

## 3. Kundebehov og tillitssignaler (meglere/boligselgere)

**Hovedfunn: evidensen er tynn.** Ingen norske meglere/selgere funnet som uttaler seg selv; ingen forumtråder, anmeldelser eller klagesaker om dronefoto. Kilder er mest leverandørmarkedsføring, bransjeråd (hovedsakelig USA/Australia) og avtalevilkår. Ingen verifiseringsrunde. Behandle alt som hypoteser, ikke bevis (UV 8).

Godt belagt (norske vilkår lest / eksplisitt ubekreftet statistikk):
- Ingen pålitelig statistikk på at dronefoto selger raskere; «68 % raskere» har ingen kilde. Ikke bruk effekt-/salgstall på siden [høy tillit til at tallene er ubekreftet].
- Friksjon i norske vilkår (én leverandør, Bolio prisliste 2026-03-20, middels): ingen værgaranti, avbestilling 1 000 kr + mva, «bomtur» 1 500 kr + mva, utvidet bruksrett 4 000 kr + mva. Pris, hva som er inkludert, bruksrett, vær og avbestilling bør derfor være eksplisitte.
- Bruksrett er tvistepunkt: Fotografforbundets avtalemal (søkeutdrag) gir fotografen opphavsrett og krediteringskrav; FinKN 2024-366 (søkeutdrag, utfall ikke lest) gjaldt megler som brukte bilder fra ett oppdrag i andre annonser [middels]. «Fritt» bør defineres (hvem, til hva, hvor lenge).

Svakt belagt (bransjeråd, ikke målt adferd, utenlandsk):
- Valgkriterier: portefølje med nylige annonseoppdrag, leveringstid, pålitelighet/konsistens, kommunikasjon, skriftlig lisens, og for drone: sertifikat/registrering og ansvarsforsikring (NAR, REIQ/CASA, Redfin/DroneXL, Inman/RISMedia) [lav-middels for Norge]. Faste kunder: jevn kvalitet, rask forutsigbar levering, tydelig kommunikasjon, retter opp uten diskusjon [lav, praktikere].
- Utbredelse: 52 % av amerikanske meglere bruker dronefoto/-video (NAR 2025) [utbredelse, ikke effekt].
- Prisinntrykk: FINN-frilansere ca. 500-1 200 kr, meglerpakker omtalt 2 500-20 000 kr [lav, tilbudspriser, søkeutdrag]. 2 000 kr ligger mellom amatørtilbud og etablerte.
- Antatt (ikke belagt): megler bestiller og selger betaler; to målgrupper som siden bør kunne betjene uten å bli lang.

Hva research foreslår for siden: hovedbudskap «fast pris, alt inkludert, bruksrett til markedsføring, levering innen 2-3 dager» (konkret og etterprøvbart; leveringstid «2-3 dager» er forslag, ikke Andreas' bekreftede løfte; «ikke lov mer enn Andreas kan holde»); egen trygghetslinje med A1/A3 og ansvarsforsikring (som dokumentasjon, ikke krav); kort værpolicy (ny dato uten gebyr? må avtales med Andreas) og avbestillingspolicy; erklæring om at bilder ikke styles digitalt for å skjule forhold; galleri som bevis inntil ekte omtaler finnes (ikke finn på omtaler); reell kundestemme-runde senere (2-3 meglerintervjuer à 30 min).

## 4. Konkurrentfunn som bør styre krav

- **Briefens påstand er feil:** de fleste konkurrenter viser pris åpent (Oslo Drone og Foto, Follo, Kvadratfoto, Eiendomsfotografen, Foss, Firmafotografen, Nyebilder). Bare AVIA og Presttun (drone) viser ikke pris. Høy tillit for tre direkte Oslo-konkurrenter (rå HTML), middels for «de fleste». Konsekvens: differensiator er klarhet og tillit, ikke åpen pris; brief §«Hva gjør dette annerledes» bør rettes.
- **Priser (dronefoto):** Eiendomsfotografen 3 000 alene (eks. mva), +2 000 som tillegg til fotopakke; Kvadratfoto 5-7 bilder 1 900 inkl. mva (kun tillegg; pakkepris uklar, 2 100 vs ca. 2 993, ikke testet i nettleser); Oslo Drone og Foto fra 5 000 (5-10 bilder, veiledende, viser både inkl. og eks. mva); Follo 4 500 / 6 500 / 8 900 eks. mva; Foss fra 3 600 (Midt-Norge); Firmafotografen eiendomsfoto fra 3 500; Premani 4 000 («indikasjon»); Nyebilder fra 3 900 (pris fra 2020). Aggregatorer (lav tillit): tillegg 1 800-2 200, 1 900-3 200. Andreas' 2 000 kr er under alle frittstående priser og på nivå med tilleggspriser; kan virke amatørmessig uten tydelig innhold. Innholdet i 2 000 kr er ukjent.
- **Hva som vises:** per tjeneste bør siden vise pris (inkl./eks. mva), hva som er inkludert (antall bilder, redigering, format), leveringstid og bruksrett. Bruksrett oppgis kun av Eiendomsfotografen («full kommersiell bruksrett») og Follo (egen markedsføring); leveringstid kun av Kvadratfoto (to virkedager), Eiendomsfotografen (neste hverdag), Presttun (1 uke). Ingen konkurrent oppfyller alt; Eiendomsfotografen nærmest. Dronefoto selges ofte som tillegg til boligfoto: forklar hvordan det fungerer ved siden av vanlig boligfoto [hypotese, lav].
- **Svartid/bestilling:** tydeligste flyt er Oslo Drone og Foto: skjema med nedtrekk «Hva gjelder det?», forhåndsvalgte lenker (`/kontakt?service=…`), og løfte om svar innen noen timer; Premani: svar normalt innen 24 timer. Anbefaling: skjema med tjenestevalg (Boligfoto, Video, Tomt/næring), adresse, ønsket dato, forhåndsvalgt fra «Be om tilbud»/«Bestill», med svarløfte (svartid må Andreas love selv). Døde knapper (Nyebilder) og reCAPTCHA-feil (Kvadratfoto, ikke verifisert i nettleser) er reell fare.
- **Tillit:** A1/A3/kompetansebevis nevnes av Premani (med bilde), Firmafotografen, Eiendomsfotografen; forsikring bare av Eiendomsfotografen (uten bevis); ingen viser operatørregistreringsnummer eller forsikringsbevis (middels, «ikke funnet»). Org.nr. hos Kvadratfoto, Eiendomsfotografen, Firmafotografen, Premani. Kundelogoer/anmeldelser hos noen (Oslo Drone og Foto «Google 5,0» selvrapportert). Nytt firma uten omtaler: vis A1/A3, utstyr (DJI Mini 4 Pro, 4K; fra brief, ikke research), flyregler i korte trekk. Lokal Oslo-kunnskap (luftrom) kan være fordel (Eiendomsfotografens Oslo-side er laget av Bergen-selskap), hvis Andreas har den.
- **Struktur/design (lest fra kode/tekst, ikke sett visuelt; middels):** meny Tjenester, Priser, Portefølje/Galleri, Om, Kontakt (passer Andreas' fem sider); galleri delt i kategorier (Bolig/Tomt/Næring/Video), rutenett + lightbox; statisk hero-bilde, video lastet først ved behov; rolig palett (mørk base, én lys aksent, høy kontrast), færre enn tre fonter. Oslo Drone og Foto har mest effekter og når grensen mot «for proff» (research-tolkning).

## 5. Åpne punkter og usikkerheter research selv flagget

- Hvilken operatørregistreringstype skal en enkeltperson som tar betalt velge (privat 230 kr/år vs organisasjon 1 500 kr/år vs «pilot» uten avgift), og fornyelse? Skriftlig avklaring med Luftfartstilsynet anbefalt.
- Hva dekker 2 000 kr (antall bilder, redigering, bruksrett, leveringstid) og er prisen inkl. eller eks. mva (issue #1)? Uten dette kan prisposisjonen ikke vurderes. Gjelder inkl.-mva-kravet også mot meglere?
- Skriftlig samtykke fra boligeiere for galleribilder (eller anonymisering); gjelder Datatilsynets filmingsveiledning stillbilder?
- Personvernerklæring for kontaktskjemaet: innhold (GDPR art. 13) ikke undersøkt; EU/EØS-lagring og databehandleravtale for skjematjeneste ikke belagt.
- Produksjonsvert: Cloudflare Pages/Netlify kommersiell bruk uavklart (fulltekst av vilkår må leses eller støtte spørres); Vercel Pro koster 20 USD/mnd.
- Hvem eier domenet (issue #3); foretak/org.nr. og adresse ikke på plass (påvirker org.nr. på siden, LocalBusiness-markup, Enhetsregisteret-motsigelse).
- Redigering: fungerer Pages CMS på ren HTML og uten GitHub-konto? JSON hentet med JS eller bygget til HTML ved deploy?
- Bruksrett-ordlyd, leveringstid i Norge, værpolicy/avbestilling: må avklares med Andreas; FinKN 2024-366 utfall ikke lest; hvem bestiller/betaler (megler eller selger) ikke belagt.
- Kjeller/Asker/Drammen luftrom og eventuell endring av 5 km-regelen uavklart; Avidrone-status usikker.
- Kvadratfotos reelle pakkepris, Premanis JS-gjengitte priser, og nettleserstøtte for CSS scroll-driven animations (én kilde) er ikke verifisert; konkurrentdesign er ikke sett visuelt.
- Utdatering: pris- og tilbudsdata bør sjekkes på nytt senest 2027-02-21; design 2027-05-21. Regelverk (LT, Avinor, Datatilsynet) bør sjekkes på nytt før lansering.
