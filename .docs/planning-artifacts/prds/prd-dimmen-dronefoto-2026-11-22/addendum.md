---
title: "Addendum: Dimmen Dronefoto – nettside"
status: final
created: 2026-11-22
updated: 2026-11-29
---

# Addendum til PRD: Dimmen Dronefoto

Dybde som hører hjemme i arkitektur, UX og design, og ikke i selve PRD-en. Statusen står i tittelen eller i første ledd i hvert punkt: **forslag** (ikke godkjent av Andreas), **anbefaling** (fra research, ikke vedtatt), **ubekreftet** (ikke verifisert) eller **vedtatt** (avgjort av ML eller Andreas), **forkastet** (vurdert og valgt bort). ML er utvikleren (Mikolaj). Punkter uten status gjengir research eller briefen.

**Kilder:** brief og tillegg til brief, research-rapportene i `.docs/planning-artifacts/research/`, `brainstorm-intent.md`, og prototypen `farger-og-logo-v2.html`. Brainstorming-filene og prototypen ligger under `.docs/brainstorming/brainstorm-dimmen-dronefoto-nettside-2026-11-21/`.

**Sjekk på nytt:** priser og tilbud innen 2027-02-21, design innen 2027-05-21, regelverk (Luftfartstilsynet, Avinor, Datatilsynet) før lansering.

## 1. Visuell identitet (forslag, ikke godkjent av Andreas)

**Palett**

| Rolle | Hex | Bruk |
|---|---|---|
| Bakgrunn (off-white) | `#F7F5F0` | hele siden over bunnseksjonen |
| Tekst | `#1A1A1A` | overskrifter, brødtekst, tekst på gull og på dus blå |
| Grå tekst | `#5C5C5C` | undertekster; brukes ikke på dus blå |
| Dus blå | `#A9BCD0` | lyse flater, tjenestebånd, hover |
| Lys dus blå | `#C9D5E3` | toppgradient |
| Gull | `#E8A33D` | kun som fyllfarge på bestillingsknappen og send-knappen (mørk tekst, kontrast ca. 8:1) og i logosymbolet |
| Natta | `#1C1F26` | mørk bunnseksjon |
| Dempet tekst på natta | `#B9BEC8` | undertekst i bunnseksjonen |
| Småtekst på natta | `#9AA0AB` | plassholder og småtekst i bunnseksjonen |
| Strek på natta | `#3A404B` | streker i bunnseksjonen |
| Strek på lys | `#DAD6CB` | tynne streker på lys bakgrunn |

**Logo**
- Ordmerket er DIMMEN i store bokstaver med bred bokstavavstand, med «Dronefoto» mindre og grå under.
- Symbol: drone sett ovenfra, tegnet med tynne linjer, med gylden kameralinse i midten.
- Alternativ: gylden sol som synker bak en horisontlinje (tidligere forslag).
- Utgaver: i farger på lys og mørk bakgrunn, og uten gull som sort på hvit og hvit på sort (varebil, stempel).
- Prototypen bruker systemfonten. Endelig logo bør tegnes om til kurver (outlines).
- Krediteringen under bilder er teksten «Foto: Dimmen Dronefoto», grå, 12 px.

**Tema.** Lysshowet er en rolig overgang fra lys topp (gyllen time, dus blå himmel) til mørk bunn. Metaforen fra brainstormingen: bestillingsknappen er «sola». Alt vender seg mot den, den følger med og «synker» mot bunnen. Navnet «Dimmen» spiller på «dimme». Lyden er rolig og luftig, men av som standard og spilles aldri automatisk. Gjennomføringen står i §2 under «Lysshow».

**Prototype.** `farger-og-logo-v2.html` viser palett, logo, forside (mobil og skrivebord), Tjenester, Bestilling og Galleri. Prototypen er et visuelt utkast, ikke en spesifikasjon for implementeringen.

## 2. Teknisk retning (anbefalinger fra research, ikke vedtatt arkitektur)

**Plattform.** Ren statisk HTML, CSS og JavaScript uten rammeverk, vertsuavhengig.

**Hosting.** Vercel Hobby er etter vilkårene (oppdatert 2026-10-19) kun for personlig eller ikke-kommersiell bruk. En side som markedsfører en betalt tjeneste regnes trolig som kommersiell.
- Vercel Pro koster 20 USD per bruker per måned.
- Cloudflare Pages: ingen forbud funnet, men heller ingen eksplisitt tillatelse. Apex-domene krever Cloudflare-nameservere.
- GitHub Pages forbyr «online business» på gratisnivå.
- For selve skoleinnleveringen trengs ikke betalt hosting.

**Skjema.** To alternativer: Formspree (gratis: 50 innsendinger per måned, beskrevet som «for testing and development»), eller en liten funksjon med Resend (3 000 e-poster per måned, 100 per dag) og eventuelt Turnstile som captcha (cookiebruk er ikke undersøkt, se Q-10 i PRD-en).
- EU/EØS-lagring og databehandleravtale er ikke belagt for noen av tjenestene.
- Gjør avsender- og mottakeradresse konfigurerbare og enkle å bytte.
- Spamvern: honeypot-felt og tidsjekk i JavaScript, ikke reCAPTCHA (setter cookies; Turnstile er uavklart, se over).
- Test hele flyten, også søppelpost, ved lansering. Flere konkurrenter hadde defekte skjemaer.

**Innholdsfil og kontaktopplysninger.** `content.json` med tekst, priser og bildelister. ML redigerer i v1.
- Andreas kan redigere via GitHubs nettleserredigering hvis han får GitHub-konto med skrivetilgang.
- Decap CMS krever OAuth-tjener og fungerer ikke på Vercel uten ekstra oppsett. Pages CMS er ikke bekreftet på ren HTML (test: ca. 1 time).
- Åpent: hente JSON med JavaScript (påvirker første innlasting og søkemotorindeksering) eller bygge HTML ved deploy.
- E-post og telefon til Andreas er oppgitt i tillegget til briefen og tas inn i innholdsfilen ved bygging. De står ikke i PRD-en fordi repoet er offentlig.

**Bilder.**
- Skaler ned 48 MP-originaler før opplasting, forhåndsgenerer størrelser og WebP (for eksempel med sharp), og bruk `srcset`/`sizes`. Alle `<img>` har `width` og `height`. Hovedbildet ligger i HTML med `fetchpriority="high"` og uten `loading="lazy"`. Konkrete størrelser og kvalitetsverdier er ikke belagt.
- Alle 24 originalbilder fra Andreas har GPS-data. GPS/EXIF fjernes, og originalene skal ikke legges i det offentlige repoet. Åtte av dem er skalert til nettversjoner uten GPS og ligger i prototypens `bilder/`-mappe.

**Lightbox og lysshow.**
- Lightbox: native `<dialog>` med `showModal()`, uten bibliotek.
- Lysshow: CSS scroll-driven animations (støtte ifølge én kilde, ubekreftet: Chrome og Edge 115, Firefox 159, Safari 26) med `@supports` og IntersectionObserver som reserve. Animer bare `transform` og `opacity`. Ved `prefers-reduced-motion` erstattes bevegelse med toning. GSAP bare ved behov.

**Domene.** `dimmendronefoto.no`. `.no` kan holdes av privatperson 18+ med norsk fødselsnummer og adresse, eller av organisasjon med organisasjonsnummer. Anbefaling (slutning): Andreas som innehaver og ML som teknisk kontakt. Hvem som skal være innehaver, er åpent. Registrar kan for eksempel være Domeneshop (ca. 99 kr per år).

**Lokal SEO.** `LocalBusiness`-markering krever navn og adresse og utsettes til foretak finnes. Skriv unike titler, beskrivelser og alternativtekster. Sitemap er ikke påkrevd.

## 3. Regelverk som styrer innholdet (ikke juridisk rådgivning, hentet 2026-11-21)

**Forsikring og luftrom**
- Ansvarsforsikring er ikke lovpålagt for droner under 250 g i åpen kategori. Briefen og et tidligere issue antok at forsikring er et krav. Siden skal nevne forsikring bare som frivillig tillitssignal.
- Åpen kategori har maks 120 m og aldri over folkemengder. Innenfor 5 km fra flyplasser kreves tillatelse via Avinor (Avidrone/Ninox Drone). Oslo sentrum er restriksjonsområde R102 og krever tillatelse fra Luftfartstilsynet.
- Forslag til tekst: «Enkelte adresser nær flyplasser eller i restriksjonsområder krever tillatelse og kan ta lengre tid.» Luftrom sjekkes per adresse i Avinors dronekart før hvert oppdrag.

**Bilder av boliger**
- Datatilsynet sier at samtykke er mest aktuelt rettslig grunnlag når en virksomhet filmer hus som skal selges, og anbefaler å sladde ansikter og bilnummer og å slette opptak når huset er solgt. Veiledningen gjelder filming (endret 2023-11-16). Om den gjelder stillbilder, er uavklart. Anbefaling: skriftlig samtykke per bilde eller anonymisering.
- Opphavsrett ligger hos fotografen (åndsverkloven § 2). Bilder av personer krever samtykke (§ 104) med unntak blant annet for markedsføring av fotografens egen virksomhet (kontroller ordlyden på Lovdata).
- Ifølge et søkeutdrag om Forbrukertilsynet må AI-stylede eller digitalt redigerte boligbilder merkes og ikke skjule feil. Siden bør si at bildene ikke styles digitalt for å skjule forhold ved boligen.

**Pris og foretaksinfo**
- Priser mot forbrukere skal vises inkl. mva (prisopplysningsforskriften § 3, e-handelsloven § 9). Om det samme gjelder mot meglere (B2B) er ikke belagt.
- Plikt til mva-registrering oppstår ved 50 000 kr avgiftspliktig omsetning (ca. 25 oppdrag à 2 000 kr).
- E-handelsloven § 8 (kontaktinfo og organisasjonsnummer): om en ren markedsføringsside med skjema omfattes er ubekreftet. Registrering i Foretaksregisteret er frivillig for enkeltpersonforetak, men kildene motsier hverandre.

**Personvern**
- Ekomloven § 3-15 krever samtykke til annen lagring enn den som er strengt nødvendig. Praktisk: ingen Google Analytics, og ingen kart eller video som setter cookies. Da trengs trolig ikke banner (tolkning fra søkeutdrag, lav sikkerhet).
- En kort personvernerklæring bør finnes. Innholdskrav (GDPR art. 13) er ikke undersøkt.

## 4. Kundestemme og konkurranse (kun det som styrer krav)

- Evidensen om hva meglere og boligselgere vil ha er tynn: ingen norske meglere uttaler seg direkte, og kildene er leverandørmarkedsføring og utenlandske bransjeråd. Behandle alt som hypoteser. «68 % raskere salg» har ingen kilde og skal ikke brukes.
- Mulige valgkriterier (svakt belagt): portefølje med nylige annonseoppdrag, leveringstid, pålitelighet, kommunikasjon, skriftlig lisens, sertifikat og ansvarsforsikring.
- Friksjonspunkter i norske vilkår (én leverandør): ingen værgaranti, avbestillingsvilkår, «bomtur»-gebyr og betalt utvidet bruksrett. Pris, hva som er inkludert, bruksrett, vær og avbestilling bør derfor være eksplisitte.
- Konkurrenter viser oftest pris åpent. Frittstående dronepriser starter på ca. 3 000 kr og går til 5 000 kr eller mer. 1 900–2 000 kr er bare tilleggspriser til en fotopakke. Andreas' 2 000 kr for foto (video: 3 000 kr, oppgitt 2026-11-29) ligger dermed under alle frittstående priser og på nivå med tilleggspriser, og kan virke amatørmessig hvis siden ikke forklarer tydelig hva prisen dekker.
- Ingen konkurrent oppgir alt: pris, hva som er inkludert, leveringstid og bruksrett. Det er en posisjon siden kan ta.

## 5. Avveininger og forkastede alternativer

- **Egen Priser-side:** forkastet; pris står under Tjenester.
- **«Be om tilbud» for Video og Tomt/næringsbygg:** forkastet 2026-11-22; alle tjenester bestilles direkte i bestillingsskjemaet. Priser per tjeneste står i FR-4 (oppdatert 2026-11-29).
- **Automatisk levering av bilder:** forkastet for v1. Andreas velger og redigerer bildene selv og sender lenke; nettsiden sender bare bestilling til Andreas og en automatisk bekreftelse til kunden.
- **Leveringsløfte 72 timer:** erstattet av «innen 2–3 dager», og 2026-11-29 endret av Andreas til «1–3 dager» (startpunktet er uavklart, Q-2).
- **Egen Prosess-side:** forkastet 2026-11-29 (Q-5).
- **Pris på forsiden:** forkastet; forsiden viser selskapet og bildeeksempler.
- **Andreas på forsiden:** forkastet; han vises bare på Om oss.
- **Kontaktskjema på Kontakt-siden:** flyttet til bunnseksjonen på alle sider; Kontakt viser e-post og telefon.
- **Hero-video, lydsignal, gatebilde til naboer:** satt til prioritet Could (MoSCoW). Hero-video kan stride mot ytelsesmålet. Lydsignalet må være av som standard.

**Inspirasjon fra oslodroneogfoto.no** (Andreas' favoritt, men «litt for proff»; lest som tekst, ikke vurdert visuelt). Andre sider Andreas liker: follodronefoto.no, kvadratfoto.no/dronefoto, aviaprod.no/tjenester/dronefilm og fossdronefoto.no.
- *Lånt:* tillitslinje under hovedbildet; pris med og uten mva.; bestilling med tjenesten forhåndsvalgt (`?service=` i URL); portefølje delt etter tjeneste med kategori under bildet; rolig, redaksjonell tekststil.
- *Gjort annerledes:* tillit bygges på Om oss med Andreas i stedet for kundelogoer; egen Tjenester-side; fem definerte felt i stedet for ett fritekstfelt; fire tjenester i stedet for seks.
