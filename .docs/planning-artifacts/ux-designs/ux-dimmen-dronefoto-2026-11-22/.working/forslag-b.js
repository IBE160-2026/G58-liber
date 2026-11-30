/* Felles oppførsel for designforslag B */
(function () {
  "use strict";
  var burger = document.querySelector(".burger"), panel = document.getElementById("panel");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Lukk meny" : "Meny");
    panel.hidden = !open;
  }
  burger.addEventListener("click", function () { setMenu(panel.hidden); });
  panel.addEventListener("click", function (e) { if (e.target.closest("a")) { setMenu(false); } });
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
  window.addEventListener("pageshow", function (e) {   /* «Tilbake» i nettleseren: fjern sløret */
    if (!e.persisted) { return; }
    leaving = false;
    Array.prototype.forEach.call(document.querySelectorAll(".trans"), function (v) { v.remove(); });
  });

  /* Galleri: trykk på bildet åpner det stort (aldri bestilling). Esc, «Lukk» eller trykk utenfor lukker. */
  var lb = document.querySelector("dialog.lb");
  if (lb) {
    Array.prototype.forEach.call(document.querySelectorAll(".shot > a"), function (a) {
      a.addEventListener("click", function (e) {
        if (!plainClick(e)) { return; }
        e.preventDefault();
        lb.querySelector("img").src = a.getAttribute("href");
        lb.querySelector("img").alt = a.querySelector("img").alt;
        lb.querySelector("p").textContent = a.getAttribute("data-cap");
        lb.showModal();
      });
    });
    lb.querySelector("button").addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) { lb.close(); } });
  }

  /* Meldingsskjemaet nederst (skisse: ingenting sendes) */
  var cform = document.querySelector("[data-contactform]");
  if (cform) {
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      flyDrone(cform.querySelector(".send"));
      cform.querySelector(".status").textContent = "Skisse: ingenting blir sendt.";
      cform.reset();
    });
  }

  /* Bestillingssiden (skisse: ingenting sendes) */
  var order = document.querySelector("[data-orderform]");
  if (order) {
    var wanted = new URLSearchParams(location.search).get("service");
    Array.prototype.forEach.call(order.querySelectorAll('input[name="service"]'), function (i) { if (i.value === wanted) { i.checked = true; } });
    var now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    order.elements.dato.min = today;
    var rules = {
      adresse: function (v) { return v.trim() ? "" : "Skriv adressen bildene skal tas på."; },
      dato: function (v) { return !v ? "Velg ønsket dato." : v < today ? "Datoen kan ikke være tilbake i tid." : ""; },
      navn: function (v) { return v.trim() ? "" : "Skriv inn navnet ditt."; },
      epost: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Skriv en gyldig e-postadresse, for eksempel navn@eksempel.no."; },
      telefon: function (v) { return /^\+?[\d ]{8,}$/.test(v.trim()) ? "" : "Skriv et gyldig telefonnummer."; }
    };
    var check = function (name) {
      var el = order.elements[name], err = document.getElementById("err-" + name), msg = rules[name](el.value);
      err.textContent = msg; err.hidden = !msg;
      if (msg) { el.setAttribute("aria-invalid", "true"); } else { el.removeAttribute("aria-invalid"); }
      return !msg;
    };
    Object.keys(rules).forEach(function (name) {
      order.elements[name].addEventListener("input", function () { if (!document.getElementById("err-" + name).hidden) { check(name); } });
    });
    var sent = false;
    order.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sent) { return; }
      var bad = Object.keys(rules).filter(function (name) { return !check(name); });
      if (bad.length) { order.elements[bad[0]].focus(); return; }
      sent = true;
      var btn = order.querySelector(".submit"), t = new Date();
      var clock = ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
      flyDrone(btn);
      btn.textContent = "✓ Bestilling sendt kl. " + clock;
      btn.setAttribute("aria-disabled", "true");
      Array.prototype.forEach.call(order.querySelectorAll("input"), function (i) { i.disabled = true; });
      order.querySelector(".status").textContent = "Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet. (Skisse: ingenting blir sendt.)";
    });
  }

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
