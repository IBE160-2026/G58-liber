/* Felles oppførsel for designforslag B */
(function () {
  "use strict";
  var burger = document.querySelector(".burger"), panel = document.getElementById("panel");
  var burgerLines = burger.querySelector("path");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Lukk meny" : "Meny");
    burgerLines.setAttribute("d", open ? "M5 5l12 12M17 5L5 17" : "M3 7h16M3 15h16");   /* to streker blir til en X */
    panel.hidden = !open;
  }
  burger.addEventListener("click", function () { setMenu(panel.hidden); });
  panel.addEventListener("click", function (e) { if (e.target.closest("a")) { setMenu(false); } });
  document.addEventListener("click", function (e) {      /* trykk utenfor menyen lukker den */
    if (!panel.hidden && !panel.contains(e.target) && !burger.contains(e.target)) { setMenu(false); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) { setMenu(false); burger.focus(); }
  });

  /* Dronen: tegnes inn i logoen og foran den valgte fanen. Selve tegningen ligger i forslag-b-ankomst.js. */
  var DRONE = window.DD.DRONE, droneSvg = window.DD.droneSvg, veil = window.DD.veil;
  var brand = document.querySelector(".brand");
  var logo = brand.querySelector("svg");
  logo.setAttribute("viewBox", "0 0 64 64");
  logo.innerHTML = DRONE;
  Array.prototype.forEach.call(document.querySelectorAll('.menu a[aria-current="page"], .panel a[aria-current="page"]'), function (a) {
    a.insertBefore(droneSvg("ndr"), a.firstChild);
  });
  function flyDrone(from) {                         /* dronen letter fra knappen og flyr av gårde */
    var r = from.getBoundingClientRect(), d = droneSvg("flyer");
    d.style.left = (r.left + r.width / 2 - 38) + "px";
    d.style.top = (r.top - 60) + "px";
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2400);
  }

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  function plainClick(e) { return e.button === 0 && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey); }
  var here = location.pathname.split("/").pop();

  /* Propellene i logoen spinner så lenge museknappen (eller fingeren) holdes nede.
     Et kort trykk følger lenken. Slipper du etter å ha holdt inne, blir du på siden. */
  var pressedAt = 0, held = false;
  brand.setAttribute("draggable", "false");
  brand.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) { return; }
    pressedAt = Date.now(); held = false;
    brand.classList.add("spin");
  });
  function release() {
    if (!pressedAt) { return; }
    held = Date.now() - pressedAt > 350;
    pressedAt = 0;
    brand.classList.remove("spin");
    setTimeout(function () { held = false; }, 50);   /* klikket kommer rett etter slippet */
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  brand.addEventListener("pointerleave", release);
  brand.addEventListener("contextmenu", function (e) { if (pressedAt) { e.preventDefault(); } });
  brand.addEventListener("click", function (e) {
    if (held) { e.preventDefault(); e.stopPropagation(); held = false; }
  });

  /* Overgang mellom sidene (på prøve): skjermen toner over, og dronen flyr deg til neste side */
  var leaving = false;
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="forslag-b-"]');
    if (!a || e.defaultPrevented || calm.matches || !plainClick(e)) { return; }
    if (a.getAttribute("href").split(/[?#]/)[0] === here) { return; }
    e.preventDefault();
    if (leaving) { return; }
    leaving = true;
    veil("leave");
    try { sessionStorage.setItem("droneflyvning", "1"); } catch (err) { /* uten lagring: ingen ankomstanimasjon */ }
    setTimeout(function () { location.href = a.href; }, 400);
  });
  /* Ankomst: sløret ligger der allerede. Dronen flyr videre når bildene øverst er klare (senest etter 0,6 s),
     så animasjonen ikke hakker mens siden fortsatt tegnes. */
  (function arrive() {
    var v = document.querySelector(".trans.arrive.wait");
    if (!v) { return; }
    var first = Array.prototype.filter.call(document.images, function (img) {
      var r = img.getBoundingClientRect();
      return r.width > 0 && r.top < window.innerHeight && r.bottom > 0;
    });
    var ready = Promise.all(first.map(function (img) { return img.decode().catch(function () {}); }));
    var limit = new Promise(function (done) { setTimeout(done, 600); });
    Promise.race([ready, limit]).then(function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          v.classList.remove("wait");
          setTimeout(function () { v.remove(); }, 450);
        });
      });
    });
  })();
  /* Tilbake eller frem i nettleseren, og siden hentes fra nettleserens minne:
     fjern det gamle sløret, og la dronen fly inn som ved et vanlig sidebytte. */
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) { return; }
    leaving = false;
    Array.prototype.forEach.call(document.querySelectorAll(".trans"), function (v) { v.remove(); });
    if (calm.matches) { return; }
    var v = veil("arrive");
    setTimeout(function () { v.remove(); }, 650);
  });

  /* Galleri: trykk på bildet åpner det stort (aldri bestilling). Bla med knappene, piltastene eller ved å sveipe.
     Esc, «Lukk» eller trykk utenfor lukker. */
  var lb = document.querySelector("dialog.lb");
  if (lb) {
    var shots = Array.prototype.slice.call(document.querySelectorAll(".shot > a")), at = 0;
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector(".lb-cap"), lbCount = lb.querySelector(".lb-count");
    var moving = false;
    var fill = function () {
      var a = shots[at];
      lbImg.src = a.getAttribute("href");
      lbImg.alt = a.querySelector("img").alt;
      lbCap.textContent = a.getAttribute("data-cap");
      lbCount.textContent = (at + 1) + " av " + shots.length;
    };
    /* Blar du (dir = "next" eller "prev"), flyr dronen over bildet, og bildet byttes mens den passerer midten */
    var show = function (i, dir) {
      if (moving) { return; }
      at = (i + shots.length) % shots.length;
      if (!dir || calm.matches) { fill(); return; }
      moving = true;
      var d = droneSvg("lb-fly " + dir);
      lb.appendChild(d);                              /* inne i dialogen, ellers havner dronen bak den */
      lbImg.classList.add("swap");
      setTimeout(fill, 300);
      setTimeout(function () { d.remove(); lbImg.classList.remove("swap"); moving = false; }, 760);
    };
    shots.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (!plainClick(e)) { return; }
        e.preventDefault();
        show(i);
        lb.showModal();
      });
    });
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(at - 1, "prev"); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(at + 1, "next"); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(at - 1, "prev"); } else if (e.key === "ArrowRight") { show(at + 1, "next"); }
    });
    lb.addEventListener("click", function (e) { if (e.target === lb) { lb.close(); } });
    var startX = null;                                /* sveip: minst 50 px sidelengs */
    lbImg.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    lbImg.addEventListener("pointerup", function (e) {
      if (startX === null) { return; }
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) { if (dx < 0) { show(at + 1, "next"); } else { show(at - 1, "prev"); } }
    });
    lbImg.addEventListener("pointercancel", function () { startX = null; });
  }

  /* Skjemaene. Skisse: ingenting sendes. Legg til ?feil=1 i adressen for å se hvordan en feilet sending ser ut. */
  var failDemo = /[?&]feil=1\b/.test(location.search);
  function fakeSend(done) { setTimeout(function () { done(!failDemo); }, 900); }
  function emailRule(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Skriv en gyldig e-postadresse, for eksempel navn@eksempel.no."; }
  function nameRule(v) { return v.trim() ? "" : "Skriv inn navnet ditt."; }
  /* Samme feilmeldinger i begge skjemaene: under feltet, og fokus til første feil. */
  function validator(form, rules, prefix) {
    function check(name) {
      var el = form.elements[name], err = document.getElementById(prefix + name), msg = rules[name](el.value);
      err.textContent = msg; err.hidden = !msg;
      if (msg) { el.setAttribute("aria-invalid", "true"); } else { el.removeAttribute("aria-invalid"); }
      return !msg;
    }
    Object.keys(rules).forEach(function (name) {
      form.elements[name].addEventListener("input", function () { if (!document.getElementById(prefix + name).hidden) { check(name); } });
    });
    return function () {
      var bad = Object.keys(rules).filter(function (name) { return !check(name); });
      if (bad.length) { form.elements[bad[0]].focus(); return false; }
      return true;
    };
  }
  function busy(btn, on, text) {
    btn.classList.toggle("is-busy", on);
    if (on) { btn.setAttribute("aria-disabled", "true"); } else { btn.removeAttribute("aria-disabled"); }
    btn.textContent = text;
  }

  /* Meldingsskjemaet nederst */
  var cform = document.querySelector("[data-contactform]");
  if (cform) {
    var cvalid = validator(cform, {
      navn: nameRule,
      epost: emailRule,
      melding: function (v) { return v.trim() ? "" : "Skriv meldingen din."; }
    }, "err-k-");
    var cbtn = cform.querySelector(".send"), cstatus = cform.querySelector(".status"), csending = false;
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      if (csending || !cvalid()) { return; }
      csending = true;
      cstatus.className = "status"; cstatus.textContent = "";
      busy(cbtn, true, "Sender meldingen …");
      fakeSend(function (ok) {
        csending = false;
        busy(cbtn, false, "Send melding");
        if (!ok) {
          cstatus.className = "status bad";
          cstatus.textContent = "Meldingen ble ikke sendt. Det du har skrevet, står her fortsatt. Prøv igjen, eller ring Andreas.";
          return;
        }
        flyDrone(cbtn);
        cstatus.textContent = "Takk! Meldingen er sendt. Andreas svarer på e-post innen 24 timer. (Skisse: ingenting blir sendt.)";
        cform.reset();
      });
    });
  }

  /* Bestillingssiden */
  var order = document.querySelector("[data-orderform]");
  if (order) {
    var wanted = new URLSearchParams(location.search).get("service");
    Array.prototype.forEach.call(order.querySelectorAll('input[name="service"]'), function (i) { if (i.value === wanted) { i.checked = true; } });
    var now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    order.elements.dato.min = today;
    var ovalid = validator(order, {
      adresse: function (v) { return v.trim() ? "" : "Skriv adressen for oppdraget."; },
      dato: function (v) { return !v ? "Velg ønsket dato." : v < today ? "Datoen kan ikke være tilbake i tid." : ""; },
      navn: nameRule,
      epost: emailRule,
      telefon: function (v) { return /^\+?\d{8,}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Skriv et gyldig telefonnummer med minst åtte sifre."; }
    }, "err-");
    /* Oppsummering over knappen: tjeneste og pris, oppdatert når kunden velger */
    var sum = order.querySelector(".sum");
    var summary = function () {
      var c = order.querySelector('input[name="service"]:checked'), b = document.createElement("b");
      b.textContent = c.parentNode.querySelector("span").textContent;
      sum.textContent = "Du bestiller ";
      sum.appendChild(b);
      sum.appendChild(document.createTextNode(" · " + c.getAttribute("data-price").replace(/ /g, " ") + " per oppdrag"));
    };
    order.addEventListener("change", function (e) { if (e.target.name === "service") { summary(); } });
    summary();
    var obtn = order.querySelector(".submit"), ostatus = order.querySelector(".status"), sent = false, sending = false;
    order.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sent || sending || !ovalid()) { return; }
      sending = true;
      ostatus.className = "status"; ostatus.textContent = "";
      busy(obtn, true, "Sender bestillingen …");
      fakeSend(function (ok) {
        sending = false;
        if (!ok) {
          busy(obtn, false, "Send bestilling");
          ostatus.className = "status bad";
          ostatus.textContent = "Bestillingen ble ikke sendt. Det du har skrevet, står her fortsatt. Prøv igjen, eller ring Andreas.";
          return;
        }
        sent = true;
        var t = new Date(), clock = ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
        busy(obtn, false, "✓ Bestilling sendt kl. " + clock);
        obtn.setAttribute("aria-disabled", "true");
        flyDrone(obtn);
        Array.prototype.forEach.call(order.querySelectorAll("input"), function (i) { i.disabled = true; });
        ostatus.textContent = "Takk! Andreas svarer innen 24 timer og bekrefter tidspunktet. Du får en bekreftelse på e-post. (Skisse: ingenting blir sendt.)";
        var again = document.createElement("a");
        again.href = "forslag-b-bestill.html";
        again.textContent = "Ny bestilling";
        ostatus.appendChild(again);
      });
    });
  }

  /* Tjenester: «Bestill tjeneste» velger tjenesten som er midt på skjermen */
  (function followService() {
    var btn = document.querySelector(".order"), parts = document.querySelectorAll("[data-service]");
    if (!btn || !parts.length || !("IntersectionObserver" in window)) { return; }
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { btn.href = "forslag-b-bestill.html?service=" + e.target.getAttribute("data-service"); }
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    Array.prototype.forEach.call(parts, function (p) { watch.observe(p); });
  })();

  /* Telefonnummeret leses fra kontakt.local.js (holdt utenfor Git).
     Uten den fila vises en plassholder. */
  var K = window.KONTAKT;
  if (K) {
    var tel = "tel:" + K.telefon.replace(/\s/g, "");
    Array.prototype.forEach.call(document.querySelectorAll("[data-contact]"), function (a) { a.href = tel; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-phone]"), function (el) { el.textContent = K.telefon; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-mail]"), function (a) { a.href = "mailto:" + K.epost; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-email]"), function (el) { el.textContent = K.epost; });
  }

  /* Videoen finnes bare lokalt. Mangler fila, fjernes den. */
  Array.prototype.forEach.call(document.querySelectorAll("video:not(.hv)"), function (v) {
    function drop() {
      var box = v.parentElement;
      if (box.tagName === "FIGURE") { box.hidden = true; } else { box.classList.remove("has-video"); v.remove(); }
    }
    if (v.error) { drop(); } else { v.addEventListener("error", drop); }
  });

  /* Fargevelger (bare i skissen) */
  (function () {
    var box = document.createElement("div");
    box.className = "tema";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Fargetest");
    box.innerHTML = '<span>Farge</span><button type="button" data-t="gra">Grå</button><button type="button" data-t="mose">Mose</button><button type="button" data-t="fjord">Fjord</button>';
    function mark() {
      var now = document.documentElement.getAttribute("data-tema");
      Array.prototype.forEach.call(box.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-t") === now)); });
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) { return; }
      document.documentElement.setAttribute("data-tema", b.getAttribute("data-t"));
      try { localStorage.setItem("forslagB-tema", b.getAttribute("data-t")); } catch (err) { /* valget huskes ikke */ }
      mark();
    });
    mark();
    document.body.appendChild(box);
  })();

  /* ================= Forsiden: jevn bevegelse ================= */
  var hero = document.querySelector(".hero");
  if (hero) { heroFilm(); heroVideo(); parallax(); reveal(); }

  /* Husfilmen starter når alle bildene er klare. Den kan stoppes, og står stille når den ikke synes. */
  function heroFilm() {
    var film = hero.querySelector(".hero-film"), button = hero.querySelector(".film-btn");
    if (!film || hero.classList.contains("video-on") || calm.matches) { return; }
    var stoppedByUser = false, visible = true;
    function update() { film.classList.toggle("paused", stoppedByUser || !visible || document.hidden); }
    var pictures = Array.prototype.map.call(film.querySelectorAll("img"), function (img) { return img.decode().catch(function () {}); });
    Promise.all(pictures).then(function () {
      film.classList.add("play");
      button.hidden = false;
      update();
    });
    button.addEventListener("click", function () {
      stoppedByUser = !stoppedByUser;
      button.classList.toggle("stopped", stoppedByUser);
      button.setAttribute("aria-label", stoppedByUser ? "Spill film" : "Pause film");
      update();
    });
    document.addEventListener("visibilitychange", update);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; update(); }).observe(hero);
    }
    calm.addEventListener("change", function () { if (calm.matches) { film.classList.remove("play"); button.hidden = true; } });
  }

  /* Videoloop uten hopp: to like videoer. Rett før den ene er slutt, starter den andre og tones inn oppå. */
  function heroVideo() {
    var box = hero.querySelector(".hero-video"), poster = hero.querySelector(".hero-poster");
    if (!box || !hero.classList.contains("video-on")) { return; }
    if (calm.matches) { hero.classList.remove("video-on"); return; }      /* ingen nedlasting, stillbildet vises */

    var RATE = 0.85, FADE = 1;                    /* avspillingsfart, og overtoning i sekunder */
    var videos = [], active, standby, fading = false, visible = true, stopped = false, frame = 0;
    function ignore() {}
    function noPoster() { hero.classList.add("no-poster"); }
    if (poster.complete && !poster.naturalWidth) { noPoster(); } else { poster.addEventListener("error", noPoster); }

    function off() {                              /* ingen videofil, eller brukeren vil ha mindre bevegelse */
      if (stopped) { return; }
      stopped = true;
      cancelAnimationFrame(frame);
      videos.forEach(function (v) { v.pause(); });
      box.textContent = "";
      hero.classList.remove("video-on");
    }
    function make() {
      var v = document.createElement("video");
      v.className = "hv";
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.preload = "auto"; v.tabIndex = -1; v.disablePictureInPicture = true;
      v.defaultPlaybackRate = RATE;               /* lasting nullstiller farten til denne */
      box.getAttribute("data-sources").split(" ").forEach(function (src) {
        var s = document.createElement("source");
        s.src = src;
        v.appendChild(s);
      });
      v.lastElementChild.addEventListener("error", off);   /* først når alle kildene har feilet */
      box.appendChild(v);
      v.playbackRate = RATE;
      return v;
    }
    active = make(); standby = make();
    videos = [active, standby];

    function crossfade(seconds) {
      var next = standby, prev = active;
      fading = true;
      next.play().then(function () {
        next.style.setProperty("--cross", seconds + "s");
        prev.className = "hv back";
        next.className = "hv front fade-in";
        setTimeout(function () {
          prev.className = "hv";
          prev.pause();
          prev.currentTime = 0;                   /* klar til neste runde */
          next.className = "hv front";
          active = next; standby = prev; fading = false;
        }, seconds * 1000);
      }).catch(function () { fading = false; });
    }
    function tick() {                             /* timeupdate kommer for sjelden, derfor sjekkes tiden hvert bilde */
      cancelAnimationFrame(frame);
      if (stopped || !visible || document.hidden) { return; }
      var length = active.duration;
      if (!fading && length) {
        var seconds = Math.min(FADE, length / RATE / 3);
        if ((length - active.currentTime) / RATE <= seconds) { crossfade(seconds); }
      }
      frame = requestAnimationFrame(tick);
    }
    function run() {                              /* spill bare når hero synes og fanen er åpen */
      if (stopped || !box.classList.contains("ready")) { return; }
      if (visible && !document.hidden) {
        active.play().catch(ignore);
        if (fading) { standby.play().catch(ignore); }
        tick();
      } else {
        cancelAnimationFrame(frame);
        videos.forEach(function (v) { v.pause(); });
      }
    }
    active.addEventListener("canplay", function () {
      if (stopped) { return; }
      active.className = "hv front";
      active.play().then(function () {
        box.classList.add("ready");               /* myk innfading, 800 ms */
        run();
      }).catch(ignore);                           /* stoppet automatisk avspilling: posteren blir stående */
    }, { once: true });
    document.addEventListener("visibilitychange", run);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; run(); }).observe(hero);
    }
    calm.addEventListener("change", function () { if (calm.matches) { off(); } });
  }

  /* Parallax: bakgrunnen ruller saktere og zoomer litt, teksten løfter seg og toner ut.
     Rullingen bare bestiller et nytt bilde. Endringene skjer i requestAnimationFrame, kun transform og opacity. */
  function parallax() {
    var layer = hero.querySelector(".hero-layer"), copy = hero.querySelector(".hero-copy");
    var SHIFT = 0.18, ZOOM = 0.06, LIFT = 48, waiting = false;
    function draw() {
      waiting = false;
      if (calm.matches) { layer.style.transform = ""; copy.style.transform = ""; copy.style.opacity = ""; return; }
      var height = hero.offsetHeight;
      var p = Math.min(Math.max(window.scrollY / height, 0), 1);
      var t = Math.min(p / 0.65, 1);              /* teksten er borte når 65 % av hero er rullet forbi */
      layer.style.transform = "translate3d(0," + (p * height * SHIFT).toFixed(1) + "px,0) scale(" + (1 + ZOOM * p).toFixed(4) + ")";
      copy.style.transform = "translate3d(0," + (-LIFT * t).toFixed(1) + "px,0)";
      copy.style.opacity = (1 - t).toFixed(3);
    }
    function ask() { if (!waiting) { waiting = true; requestAnimationFrame(draw); } }
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    calm.addEventListener("change", ask);
    ask();
  }

  /* Seksjonene under glir inn. Det som kommer inn samtidig, får 80 ms mellomrom. */
  function reveal() {
    if (calm.matches || !("IntersectionObserver" in window)) { return; }
    var targets = document.querySelectorAll(".index li, main .head, .facts > div, .tiles > .tile, .mosaic > figure, main .after, .steps > li, .foot-grid > section");
    var watcher = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) {
        var el = e.target, delay = i * 80;
        watcher.unobserve(el);
        el.style.transitionDelay = delay + "ms";
        el.classList.add("in");
        setTimeout(function () { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, delay + 750);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("rv"); watcher.observe(el); });
  }

  /* Landingslys (på prøve): i det du trykker på «Bestill tjeneste», tennes små lys rundt knappen,
     som en landingsplass for dronen. De tennes én gang og blinker ikke. */
  (function landing() {
    var button = document.querySelector(".order");
    if (!button) { return; }
    var ring = document.createElement("span");
    ring.className = "landing";
    ring.setAttribute("aria-hidden", "true");
    button.appendChild(ring);
    function place() {                                 /* jevn avstand langs en pilleform utenfor knappen */
      var gap = 9, w = button.offsetWidth + gap * 2, h = button.offsetHeight + gap * 2;
      var r = h / 2, line = Math.max(0, w - h), arc = Math.PI * r, total = 2 * line + 2 * arc;
      var count = Math.max(12, Math.round(total / 34));
      ring.textContent = "";
      for (var i = 0; i < count; i++) {
        var d = total * i / count, x, y, a;            /* d = 0 er midt på oversiden, med klokka */
        var s = (d + line / 2) % total;
        if (s < line) { x = r + s; y = 0; }
        else if (s < line + arc) { a = (s - line) / r - Math.PI / 2; x = w - r + r * Math.cos(a); y = r + r * Math.sin(a); }
        else if (s < 2 * line + arc) { x = w - r - (s - line - arc); y = h; }
        else { a = (s - 2 * line - arc) / r + Math.PI / 2; x = r + r * Math.cos(a); y = r + r * Math.sin(a); }
        var dot = document.createElement("i");
        dot.style.left = x + "px";
        dot.style.top = y + "px";
        dot.style.setProperty("--wait", Math.round(Math.min(d, total - d) / (total / 2) * 180) + "ms");   /* fra toppen og ned på begge sider, før siden byttes */
        ring.appendChild(dot);
      }
    }
    place();
    window.addEventListener("resize", place);
    var off = 0;
    button.addEventListener("click", function () {
      button.classList.add("landed");
      clearTimeout(off);                               /* slukkes igjen hvis lenken åpnes i en ny fane */
      off = setTimeout(function () { button.classList.remove("landed"); }, 1500);
    });
    window.addEventListener("pageshow", function () { button.classList.remove("landed"); });
  })();
})();
