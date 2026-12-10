/* Kjøres aller først i <body> på hver side. Kommer du hit med dronen, legges sløret på før noe av siden
   er lest inn, så siden ikke glimter fram midt i overgangen. */
(function () {
  "use strict";
  /* Fargetest: ?tema=gra|mose|fjord, ellers det du valgte sist */
  var tema = null;
  try { tema = new URLSearchParams(location.search).get("tema") || localStorage.getItem("forslagB-tema"); } catch (err) { tema = null; }
  if (tema !== "gra" && tema !== "mose" && tema !== "fjord") { tema = "mose"; }
  document.documentElement.setAttribute("data-tema", tema);

  var DRONE =
    '<g class="dl"><circle cx="12" cy="12" r="9"/><circle cx="52" cy="12" r="9"/><circle cx="12" cy="52" r="9"/><circle cx="52" cy="52" r="9"/>' +
    '<path d="M19 19L26 26M45 19L38 26M19 45L26 38M45 45L38 38"/><rect x="24" y="24" width="16" height="16" rx="5"/></g>' +
    '<g><ellipse class="bl" cx="12" cy="12" rx="7.5" ry="1.6"/><ellipse class="bl" cx="52" cy="12" rx="7.5" ry="1.6"/>' +
    '<ellipse class="bl" cx="12" cy="52" rx="7.5" ry="1.6"/><ellipse class="bl" cx="52" cy="52" rx="7.5" ry="1.6"/></g>' +
    '<circle class="dc" cx="32" cy="32" r="4.4"/>';
  function droneSvg(cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 64 64");
    s.setAttribute("class", cls);
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = DRONE;
    return s;
  }
  function veil(kind) {
    var v = document.createElement("div");
    v.className = "trans " + kind;
    v.setAttribute("aria-hidden", "true");
    v.appendChild(droneSvg("pilot"));
    document.body.appendChild(v);
    return v;
  }
  window.DD = { DRONE: DRONE, droneSvg: droneSvg, veil: veil };

  var flown = false;
  try { flown = sessionStorage.getItem("droneflyvning") === "1"; sessionStorage.removeItem("droneflyvning"); } catch (err) { flown = false; }
  /* Tilbake- og frem-pilene i nettleseren: dronen flyr inn her også */
  try {
    var nav = performance.getEntriesByType("navigation")[0];
    if (nav && nav.type === "back_forward") { flown = true; }
  } catch (err) { /* eldre nettleser: ingen animasjon */ }
  if (flown && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var v = veil("arrive wait");
    setTimeout(function () { v.remove(); }, 4000);   /* sikkerhet: sløret skal aldri bli hengende */
  }
})();
