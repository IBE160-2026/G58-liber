# Designforslag B: matt mørk forside

## 2026-11-30 kl. 10:51 — Mikolaj

### Oppgave
Jeg ville ha et nytt designforslag og beholde det gamle. Det skulle være inspirert av en referanseside, ha våre tjenester og bruke matt svart og grått, fordi den gamle fargen virket klisjépreget.

### Plan
- Se referansesiden visuelt med skjermbilder i headless Edge. Tidligere var den bare lest som tekst og kode.
- Tegne forsiden på nytt i en egen fil, innenfor PRD-kravene til forsiden. Forrige økt: [toppbilder-i-skissene](984-2026-11-30-10-28-00-toppbilder-i-skissene.md).

### Resultat
- **Ny fil:** `ux-designs/ux-dimmen-dronefoto-2026-11-22/.working/forslag-b-forside.html`. De gamle skissene er beholdt. Fila er ikke committet.
- **Hentet fra referansen (oppbygning):** helskjermsbilde, overskrift i to linjer med kursiv andrelinje, nummerert tjenesterad, tre fakta med tynne skiller, store bildefliser og bildemosaikk. Tekster, bilder og logo er våre egne.
- **Nytt uttrykk:** matt svart og grafitt, uten dus blå og gull. Bestillingsknappen er lys. Overskriftene bruker Georgia, brødteksten systemskriften. Ingen eksterne ressurser lastes.
- **Tjenester:** Boligfoto, Video, Tomt og næringsbygg og Annet dronefoto. Video-flisen har en nøytral flate uten foto.
- **PRD på forsiden:** ingen priser, ingen Andreas-seksjon, ingen stjerner og ikke «uforpliktende».
- **Testet** i headless Edge med bredde 1440 og 390 px (gjennom siden) og 360 px (toppen): ingen brutte bilder eller vannrett rulling. Firmanavn, forklaring og bestillingsknapp vises uten rulling på 390 og 360 px. Kontrasten for de faste fargeparene oppfyller kravene. Kontrasten for tekst oppå bilder er ikke regnet ut.
- **Ikke testet:** mobilmenyen, tastaturbruk, andre nettlesere og ekte telefon. Bare forsiden er tegnet, og bestillingsskjemaet er ikke med.
- `DESIGN.md`, `EXPERIENCE.md` og PRD er ikke endret.
- **Etter tilbakemelding:** jeg likte retningen. Forslag B er gjort lysere gråsvart, og felles stil og skript er flyttet til `forslag-b.css` og `forslag-b.js`.
- **«Bestill foto» er byttet med «Ta kontakt»** og telefonnummeret. Nummeret leses fra `kontakt.local.js`, som er holdt utenfor Git. Uten fila går knappen til kontaktdelen. Tekstene om å bestille på forsiden er skrevet om til å ta kontakt. FAQ og tjenestenavn er uendret.
- **Ny fil:** `forslag-b-tjenester.html` med de fire tjenestene i samme stil og pris merket som utkast, siden mva ikke er avklart (Q-1). Ansvarsforsikring er utelatt (Q-13). Tjenestelenkene på forsiden går til riktig tjeneste. Claude tolket ønsket om «slikk på alle tjenestene» som lik stil og klikkbare tjenester; tolkningen er ikke bekreftet.
- Video-flisen viser den lokale prøvevideoen.
- **Testet** begge sidene i headless Edge på 1440 og 390 px: ingen brutte bilder eller vannrett rulling, og lenkede filer og tjenestemål finnes. Kontrasten for de nye faste fargeparene oppfyller kravene. Klikk, mobilmeny, telefonlenke på ekte telefon og Opera er ikke testet.
- **Omgjort:** «Bestill foto» og bestillingen beholdes. Telefonnummeret står fortsatt i kontaktdelen, lest fra den lokale fila.
- **Nye sider:** en side per tjeneste, Om oss i samme stil (uten toppbilde og ingress) og en bestillingsside med fem felt, forhåndsvalgt tjeneste, validering og bekreftelse med klokkeslett. Ingenting sendes eller lagres. Oppbygningen med oversikt på forsiden og egne tjenestesider var Claudes anbefaling. FR-6 sier at trykk på en tjeneste åpner bestillingen; med egne tjenestesider kommer bestillingen ett trykk senere.
- **Interaktiv drone:** propellene spinner ved hover eller fokus på logoen og kort ved innlasting, droneikon foran valgt fane, og dronen flyr av gårde når bestillingen eller meldingen sendes. Slås av ved «reduser bevegelse».
- **Testet** i headless Edge: åtte sider på 1440 og 390 px (ingen brutte bilder, vannrett rulling eller skriptfeil), klikk fra flis til tjenesteside, forhåndsvalg, feilmeldinger, dato tilbake i tid, bekreftelse, drone og mobilmeny (31 av 31 kontroller). Etterpå ble droneikonet gjort tydeligere og lagt i mobilmenyen; det er ikke testet på nytt. Opera, ekte telefon, tastaturbruk utover Esc og «reduser bevegelse» er ikke testet.
- Galleri har ikke fått egen side i forslag B.
- **Endret etter ny tilbakemelding:** propellene spinner bare når logoen trykkes, ikke ved hover eller innlasting. Går logoen til forsiden, vises spinnet først (0,9 s). Droneikonet ved valgt fane er beholdt.
- **På prøve:** overgang til Kontakt, der skjermen toner over og en drone flyr til siden. Den legger inn omtrent 0,9 s ventetid før sidebytte og en kort innflyging etterpå. Effekten er ikke knyttet til faktisk lastetid. Slås av ved «reduser bevegelse».
- **Ny fil:** `forslag-b-kontakt.html` med kort for telefon, e-post og bestilling over bunnseksjonen. Kontakt i menyen går dit. Opplysningene leses fra den lokale fila.
- **Testet** i headless Edge: 51 av 51 kontroller, blant annet logo, overgang på 1440 og 390 px, «Tilbake» og «reduser bevegelse». E-postadressen brøt over to linjer; etter retting står den på én linje ved 1440, 1000, 900, 390 og 360 px. Opera og ekte telefon er ikke testet.
- **Logoen igjen:** propellene spinner så lenge museknappen holdes nede på logoen. Kort trykk går til forsiden; hold og slipp blir på siden. Det erstatter spinn ved kort trykk.
- **Overgangen:** Claude begynte på en ny variant (drone med navneskilt) etter ønsket om mer interaktiv overgang. ML stoppet og sa at overgangen laget for Kontakt var god. Endringen hadde dessuten stoppet halvveis på en feil; filene ble satt tilbake fra sikkerhetskopi. Animasjonen er uendret og gjelder nå alle sidebytter. At den skal gjelde alle, er Claudes tolkning av ønsket om dronen ved klikk.
- **Galleri** har fått egen side (`forslag-b-galleri.html`) med åtte bilder, forstørring og video på prøve. Bildeutvalget står fortsatt på forsiden. Ingen lenker går lenger til den lyse galleriskissen. Bildetekstene er utkast.
- **Testet** i headless Edge: 62 av 62 kontroller. En grå boks i stedet for tjenestelenken under hvert galleribilde ble ikke fanget av testene; den ble sett på skjermbilde, rettet og kontrollert på nytt. Opera, ekte telefon og hold-inne med finger er ikke testet.
- **Jevnere bevegelse på forsiden** (limt inn bestilling). Bestillingen forutsatte en dronevideo i hero, men der var det et stillbilde. Claude satte inn det korte kystklippet på prøve; husbildet er reserve, og klassen `video-on` slår videoen av. Valget er Claudes.
- Endret `forslag-b-forside.html`, `forslag-b.css` og `forslag-b.js`; ny poster i den ignorerte videomappa (hentet ut med nettleseren). To videoer med 1 s overtoning og fart 0,85, innfading 800 ms etter `canplay`, parallax (18 %, zoom 1,06), uttoning av hero-teksten, myk gradient mot tjenesteraden og innglidning (700 ms, 80 ms forskjøvet). Tekster og layout er ikke endret.
- Klippet er stående (1080×1920), 2,67 s og 60 bilder/s. På skjerm i PC-format vises bare en del av høyden, forstørret, og dronen flytter seg så mye at overtoningen gir et kort dobbeltbilde.
- **Testet** i headless Edge: bevegelsestestene på 1440 og 390 px, «reduser bevegelse» og side uten videofil uten feil, og de 62 tidligere kontrollene besto. Skjermbilder sett over. Hvor jevnt det oppleves på ekte skjerm, Opera og telefon er ikke testet.
- ffmpeg-kommandoer for H.264, WebM og poster ble gitt i svaret. De er ikke kjørt; ffmpeg er ikke installert.
- **Glimt midt i overgangen rettet.** Opptak i headless Edge viste at den nye siden kunne vises i ett bilde før sløret kom på (Tjenester til forsiden, 1 av 8 ruter som ble målt, både med og uten prosessorbrems). Sløret lages nå av ny fil `forslag-b-ankomst.js`, lastet først i `<body>` på alle ti sidene, og dronen flyr videre når bildene øverst er klare (senest etter 0,6 s). Animasjon og tider er ellers som før.
- **Etter retting:** et fullført opptak med fire ganger prosessorbrems viste ingen glimt på ti ruter; 62 klikktester og 41 bevegelsestester uten feil (kontrollen uten videofil ble ikke kjørt på nytt). Sidebytter fra forsiden hadde fortsatt et opphold på rundt 0,25 s mellom to bilder. ML avbrøt en lengre testrunde underveis. Opera er ikke testet.
- Fargeforslaget ML limte inn, er ikke lagt inn; bestillingen i meldingen gjaldt overgangene.
- **Husfilm i hero** i stedet for kystklippet, som ML mente ikke passet fordi motivet må være et hus. Fire stillbilder (03, 16, 04, 02) som ser ut til å vise samme hus, med sakte kamerabevegelser og overtoninger i en runde på 20 s. Bare CSS med `transform` og `opacity`. Pauseknapp, pause utenfor bildet og stillbilde ved «reduser bevegelse». Det er en animasjon av bilder, ikke et videoopptak. Koden for ekte video ligger klar bak klassen `video-on`, men har ingen pauseknapp.
- **Fargetest:** mosegrønn `#8F9E74` og fjordblå `#7FA3B5` som aksent, hver med tonet bakgrunn (Claudes valg, fordi ML ikke likte den mørke fargen helt). Midlertidig velger på sidene; mose er forvalgt. Seks kontrastpar per tema besto kravene.
- **Testet** i headless Edge: 33 kontroller av film og farger (blant annet ingen synlig bildekant eller hull gjennom to runder ved 1440, 390 og 1920 px) og de 62 klikktestene uten feil. Etter skjermbilder: fargevelgeren flyttet på mobil, liten overskrift i hero gjort lys og klipp 2 skjøvet mot høyre. Opptaket for glimt i overgangene og bevegelsestestene for videoloopen ble ikke kjørt på nytt. Opera, ekte telefon og hvor jevn filmen oppleves er ikke testet.
- **Committet** på ny gren `design/forslag-b`, ikke pushet: `f0323db` (designforslag B), `b5f67c9` (endringer i de lyse skissene) og `a90e0bd` (påbegynt arkitektur, status og fargeark). Holdt utenfor: `andreas-fpv.jpg` og skjermbildene av konkurrentenes nettsider. Fargeoppsettet er beholdt uendret med velgeren og mose som forvalg.

### Prompter og styring
Ordrett fra samtalen. Prompten var på polsk.

| Prompten min | Styring og resultat |
|---|---|
| «jeg ser ikke forsiden» | Claude laget en midlertidig visning med bare den gamle forsiden. |
| «napisze po polsu ale odpowiedz po norwesku tak bedzie latwiej, https://oslodroneogfoto.no mozemy zrobic nowy designforslag ale zatrzymac stary tez, chce sie inspirwac ta strona internetowa ale zatzymac nasze tjenester. Zmienmy kolor na ciemniejszy matowa czern/szaro troche ciemniejsze nasz obecny wydaje sie byc cliche» | **Bestemte** retningen: nytt forslag ved siden av det gamle, referansesiden som inspirasjon, våre tjenester og mørkere matte farger. Se neste rad. |
| «Ja!!!!, kan ha slikk på alle tjenestene og bytt bestil foto med ta kontakt og skriv adreas sitt telefonnr, lurer også på om du kan bytte farge til grått/lyse svart» | **Godtok** retningen i forslag B. **Endret:** knappen, fargen og tjenestene. |
| «Okey da tror jeg vi heller beholder bestill foto/tjeneste, jeg vil fortsatt at dronen skal være interaktiv på siden Jeg lurer på om vi skal ha alt på forsiden og itilleg faner altså du trkker på tjenesten så åpnes det en side Om oss må være i samme stillen» | **Omgjorde** knappen til bestilling. **Krevde** interaktiv drone og Om oss i samme stil. Spurte om oppbygningen. |
| «[sitat av Claudes spørsmål om dronen] tenker at den kan bare spinne når du trykker på logo ellers skal drone være med på den valgte tjenesten altså helt øverst som vi har det nå En kul ting vi kan teste er en switch option altså fade når du trykker på kontakt så er det en drone som fader og flyr deg til en ny side emens den laster hvis du skjønner» | **Endret** når dronen spinner. ****Beholdt** droneikonet øverst. **Ba om** å prøve en overgang til Kontakt. |
| «smigla w dronie w logo dimmen foto maja sie krecic jak nacisniemy przytrzymamy myszke na nim Przejscie ma wygladac bardziej interaktywnie to znaczy ze jak klikasz na cos to mpodczas krotkiego ladoweania ma sie pojawic dron ktory przeniesie nas na nowa strone Galleri musi tak jak cala rezszra byc wlasna strona ale moze pozsdotac na stronie glownej» | **Endret** logoen til spinn mens den holdes. **Ba om** drone ved sidebytter og egen galleriside, med utvalg på forsiden. |
| «stop, przejscie jakie zrobiles w kontakt mi sie podoba!!!!!!» | **Stoppet** den nye overgangen og **godtok** den fra Kontakt. |

**Limt inn bestilling om bevegelse (ordrett):**

```text
Jeg vil at dronevideoen i hero-seksjonen og overgangene ved scrolling skal bli mye jevnere. Gjør det slik:

1. Videoloop: skjul «hoppet» på slutten av loopen. Bruk to <video>-elementer med samme fil
   og lag en crossfade (opacity, ca. 1 s) rett før slutten, i stedet for vanlig loop-attributt.
   Sett playbackRate til ca. 0.85, så dronebevegelsen blir roligere.
2. Oppstart: legg til en poster (første bilde som .jpg) og en myk fade-in av videoen
   (opacity 0→1, 800 ms) først etter «canplay»-eventet, så det ikke blinker.
3. Scroll: legg til en subtil parallax i hero – videoen beveger seg saktere enn siden
   (translate3d, maks ca. 15–20 % av høyden) og zoomer litt inn (scale 1 → 1.06).
   Hero-teksten toner ut og løfter seg litt ved scrolling. Alt via requestAnimationFrame
   eller CSS scroll-driven animations, kun transform og opacity, will-change: transform.
   Ikke bruk scroll-lyttere som endrer top/height (det gir hakking).
4. Overgang hero → neste seksjon: myk gradient nederst i hero (transparent → bakgrunnsfargen
   til neste seksjon), så det ikke blir en hard kant.
5. Seksjonene under: fade-up når de kommer inn i bildet (IntersectionObserver, opacity 0→1,
   translateY 24px→0, 700 ms, easing cubic-bezier(0.22, 1, 0.36, 1)), kortene med en liten
   forsinkelse etter hverandre (stagger 80 ms).
6. Respekter prefers-reduced-motion – slå da av parallax og animasjoner.
7. Gi meg en ffmpeg-kommando for å kode om hero-videoen for web: H.264, 1920 px bredde,
   uten lyd, keyframe hvert sekund (-g 30), -movflags +faststart, pluss en WebM-versjon.
   Da starter og looper videoen jevnere.

Ikke endre tekster eller layout, bare bevegelse og flyt. Vis hvilke filer du endrer.
```

ML har ikke vurdert resultatet ennå.

**Om overgangene (ordrett), med et innlimt fargeforslag:**

```text
mozesz zrobic przejscia tak jak w kontakt? wszystkie inne maja dziwne zatrzymanie w srodku przejscia gdzie chwilowo widac strone kontakt oss ma najplynniejsze przejscie
```

```text
Kolor

Polecam ciepły piaskowy / mosiężny: #C9A97A. Dobrze kontrastuje z zielenią i szarymi dachami na zdjęciach, wygląda „premium” i nie gryzie się z ciemnym tłem. Użyj go oszczędnie:

tło przycisku „Bestill foto” (z ciemnym tekstem #141414),
małe nagłówki nad sekcjami („SLIK ER DET”, „TJENESTER”),
numery kroków (01, 02, 03), kreska pod aktywnym linkiem w menu, hover na kartach.

Dwie inne opcje:

Mchowa zieleń #8F9E74: spokojniejsza, nawiązuje do natury na zdjęciach.
Chłodny fiord #7FA3B5: bardziej „norweska”, ale chłodniejsza.

Do tła sekcji, zamiast czystej czerni, możesz dać naprzemiennie #141414 i #1B1B1A. Sekcje będą się od siebie lekko oddzielać.
```

**Om farger og husfilm (ordrett):**

```text
Mchowa zieleń #8F9E74: spokojniejsza, nawiązuje do natury na zdjęciach.
Chłodny fiord #7FA3B5: bardziej „norweska”, ale chłodniejsza.

sprobuj te nie czuje do konmca tej czerni

da sie przerobic jedno ze zdjec w domow na video? fajne jest wideo na glownej ale nie idzie z zamyslem projektu to musi byc dom wiec fajnie by bylo z filmikiem jakiegos domu albo zrobic efekt ze kamera przesuwa sie do gory na zdjeciu pokombinowac tak aby to wygladalo jakbysmy robili film dronem domu
```

ML ba om å prøve to farger i stedet for sandfargen, og avviste kystmotivet i hero fordi det må være et hus. Resultatet er ikke vurdert ennå.

**Avslutning av designrunden (ordrett):** «la oss gå me de fargene enn så lenge commit og la oss gå til aritektur»

ML godtok fargene foreløpig og ba om commit. Claude tolket «de fargene» som dagens oppsett med velger, og valgte selv gren og oppdeling i commits.

### Åpne punkter
- Se på tjenestesidene og bekrefte oppbygningen; beholdes den, må FR-6, sidelisten i PRD og UX oppdateres.
- ML liker overgangen. Bekrefte at den skal gjelde alle sidebytter. Beholdes den, må den inn i UX, og ventetiden vurderes mot ytelseskravet (SM-C2).
- Bekrefte forslag B som endelig retning.
- Velges forslag B: oppdatere `DESIGN.md`, `EXPERIENCE.md` og PRD (blant annet FR-25 om gull og beskrivelsen av lys topp til mørk bunn, FR-26), tilpasse logoen og tegne de andre sidene.
- Skaffe et liggende klipp til hero (16:9, helst 10–20 s) og avklare samtykke; eller beholde stillbildet.
- Avklare om video i hero skal beholdes: den går imot UX (ingen automatisk avspilling) og PRD 6.2.
- Automatisk videoloop mangler pauseknapp (WCAG 2.2.2); må løses før publisering hvis videoen beholdes.
- Installere ffmpeg og prøve kodekommandoene for hero-videoen.
- Avgjøre om aksentfargen #C9A97A (eller et av alternativene) og mørkere bakgrunn skal prøves.
- Velge fargetema (grå, mose eller fjord) og fjerne fargevelgeren.
- Vurdere husfilmen; få bekreftet av Andreas at bildene viser samme hus, og at eieren samtykker til bruk på forsiden (FR-18).
- Skaffe originalfiler i full oppløsning til hero; bildene på 1600×900 blir litt uskarpe når de forstørres.
