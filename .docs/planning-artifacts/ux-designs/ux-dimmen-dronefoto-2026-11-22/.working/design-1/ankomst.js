/* Droneovergang (FR-33), del 1. Kjøres først i <body>. Kom du hit med dronen, legges sløret på
   før siden tegnes, så den ikke glimter fram midt i overgangen. Hentet fra Forslag B.
   Merk: skissen bruker sessionStorage. Ved bygging bør det løses uten lagring (addendum, ekomloven § 3-15). */
(function () {
  var DRONE = '<g class="dl"><circle cx="12" cy="12" r="9"/><circle cx="52" cy="12" r="9"/><circle cx="12" cy="52" r="9"/><circle cx="52" cy="52" r="9"/>' +
    '<path d="M19 19L26 26M45 19L38 26M19 45L26 38M45 45L38 38"/><rect x="24" y="24" width="16" height="16" rx="5"/></g>' +
    '<g><ellipse class="bl" cx="12" cy="12" rx="7.5" ry="1.6"/><ellipse class="bl" cx="52" cy="12" rx="7.5" ry="1.6"/>' +
    '<ellipse class="bl" cx="12" cy="52" rx="7.5" ry="1.6"/><ellipse class="bl" cx="52" cy="52" rx="7.5" ry="1.6"/></g>' +
    '<circle class="dc" cx="32" cy="32" r="4.4"/>';
  function veil(kind) {
    var v = document.createElement("div");
    v.className = "trans " + kind;
    v.setAttribute("aria-hidden", "true");
    v.innerHTML = '<svg viewBox="0 0 64 64">' + DRONE + "</svg>";
    document.body.appendChild(v);
    return v;
  }
  window.DD = { veil: veil };
  var flown = false;
  try { flown = sessionStorage.getItem("droneflyvning") === "1"; sessionStorage.removeItem("droneflyvning"); } catch (e) {}
  try { var n = performance.getEntriesByType("navigation")[0]; if (n && n.type === "back_forward") flown = true; } catch (e) {}
  if (flown && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var v = veil("arrive wait");
    setTimeout(function () { v.remove(); }, 4000); /* sløret blir aldri hengende */
  }
})();
