// Palett for utprøving: ?palett=fjord|grafitt|kobber|natt, følger med på interne lenker
document.documentElement.classList.add("js");
(() => {
  const p = new URLSearchParams(location.search).get('palett');
  if (!p) return;
  document.documentElement.dataset.palett = p;
  document.querySelectorAll('a[href$=".html"], a[href*=".html?"], a[href*=".html#"]').forEach(a => {
    const u = new URL(a.href); u.searchParams.set('palett', p); a.href = u.href;
  });
})();
// DESIGN 1 – felles skript. Skisse: ingenting sendes eller lagres.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobilmeny
  const burger = document.querySelector('.burger');
  const panel = document.getElementById('panel');
  if (burger && panel) {
    const set = open => { burger.setAttribute('aria-expanded', open); panel.hidden = !open; burger.setAttribute('aria-label', open ? 'Lukk meny' : 'Meny'); };
    set(false); // uten JavaScript står menyen åpen
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); burger.focus(); } });
  }

  // Diskré innglidning
  // Innholdet er synlig som standard. Det skjules bare når .js-anim står på <html>, og den legges
  // bare på når IntersectionObserver finnes og brukeren ikke har bedt om mindre bevegelse.
  const items = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    // Det som allerede er på skjermen, vises med en gang, så ingenting blinker bort og tilbake.
    items.forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 0.9) el.classList.add('in'); else io.observe(el); });
    document.documentElement.classList.add('js-anim');
  } else items.forEach(el => el.classList.add('in'));

  // Utviklingsmodus: plassholdere får gul ramme (se lista øverst i forside.html)
  if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || new URLSearchParams(location.search).has('dev'))
    document.documentElement.classList.add('dev');

  // Husfilm: overtoning mellom stillbilder, kan pauses (FR-32)
  const imgs = [...document.querySelectorAll('.hero-media img')];
  const filmBtn = document.querySelector('.film-btn');
  if (imgs.length > 1 && !reduce) {
    let i = 0, timer;
    const next = () => { imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); };
    const play = () => { timer = setInterval(next, 6000); };
    play();
    if (filmBtn) {
      filmBtn.hidden = false;
      filmBtn.addEventListener('click', () => {
        const paused = filmBtn.getAttribute('aria-pressed') === 'true';
        filmBtn.setAttribute('aria-pressed', !paused);
        filmBtn.setAttribute('aria-label', paused ? 'Pause bildeserien' : 'Spill av bildeserien');
        imgs.forEach(im => im.style.animationPlayState = paused ? 'running' : 'paused');
        paused ? play() : clearInterval(timer);
      });
    }
  }

  // Galleri: filtre + lysboks
  const grid = document.querySelector('.grid');
  if (grid) {
    const lis = [...grid.children];
    const count = document.querySelector('.count');
    const btns = document.querySelectorAll('.filters button');
    const apply = cat => {
      btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === cat));
      let n = 0;
      lis.forEach(li => { const show = cat === 'alle' || li.dataset.cat === cat; li.hidden = !show; if (show) n++; });
      if (count) count.textContent = `Viser ${n} bilder`;
    };
    btns.forEach(b => b.addEventListener('click', () => apply(b.dataset.filter)));
    apply(new URLSearchParams(location.search).get('kategori') || 'alle');

    const lb = document.querySelector('.lb');
    const lbImg = lb.querySelector('img'), lbCap = lb.querySelector('.lb-cap'), lbNo = lb.querySelector('.lb-count');
    let cur = 0, visible = [];
    const show = k => {
      cur = (k + visible.length) % visible.length;
      const im = visible[cur].querySelector('img');
      lbImg.src = im.src; lbImg.alt = im.alt;
      lbCap.textContent = visible[cur].querySelector('.cap').firstChild.textContent.trim() + '. Foto: Dimmen Dronefoto';
      lbNo.textContent = `${cur + 1} av ${visible.length}`;
    };
    grid.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      visible = lis.filter(li => !li.hidden);
      show(visible.indexOf(b.closest('li')));
      lb.showModal();
    });
    lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
    lb.querySelector('.lb-next').onclick = () => show(cur + 1);
    lb.querySelector('.lb-close').onclick = () => lb.close();
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  // Skjema: validering, oppsummering, kvittering på samme sted
  const msgs = {
    adresse: 'Skriv adressen for oppdraget.', dato: 'Velg ønsket dato.', navn: 'Skriv navnet ditt.',
    epost: 'Skriv en gyldig e-postadresse, for eksempel navn@firma.no.', telefon: 'Skriv telefonnummeret ditt.', melding: 'Skriv en melding.'
  };
  document.querySelectorAll('form[data-form]').forEach(form => {
    const status = form.querySelector('.status');
    const radios = form.querySelectorAll('input[name="service"]');
    const sumName = document.querySelector('[data-sum-name]'), sumPrice = document.querySelector('[data-sum-price]');
    const syncSum = () => {
      const r = form.querySelector('input[name="service"]:checked'); if (!r || !sumName) return;
      sumName.textContent = r.dataset.name; sumPrice.textContent = r.dataset.price;
      const n2 = document.querySelector("[data-sum-name2]"), p2 = document.querySelector("[data-sum-price2]"); if (n2) { n2.textContent = r.dataset.name; p2.textContent = r.dataset.price; }
    };
    if (radios.length) {
      const pre = new URLSearchParams(location.search).get('service');
      radios.forEach(r => { if (r.value === pre) r.checked = true; r.addEventListener('change', syncSum); });
      syncSum();
      const d = form.querySelector('input[type="date"]'); if (d) d.min = new Date().toISOString().slice(0, 10);
    }
    const check = el => {
      const err = document.getElementById('err-' + el.id);
      const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.setAttribute('aria-invalid', bad); if (err) { err.hidden = !bad; err.textContent = bad ? msgs[el.name] : ''; }
      return !bad;
    };
    form.querySelectorAll('input[required]:not([type=radio]), textarea[required]').forEach(el => el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid')) check(el); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (form.querySelector('button[type=submit]').getAttribute('aria-disabled') === 'true') return;
      const fields = [...form.querySelectorAll('input[required]:not([type=radio]), textarea[required]')];
      const bad = fields.filter(el => !check(el));
      if (bad.length) { status.className = 'status bad'; status.textContent = `Sjekk ${bad.length === 1 ? 'feltet' : bad.length + ' felt'} som er markert.`; bad[0].focus(); return; }
      const btn = form.querySelector('button[type=submit]');
      if (new URLSearchParams(location.search).get('feil')) { status.className = 'status bad'; status.textContent = 'Vi fikk ikke sendt. Det du har skrevet er tatt vare på. Prøv igjen, eller ring Andreas.'; return; }
      const n = new Date(), t = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
      btn.textContent = (radios.length ? 'Bestilling sendt kl. ' : 'Melding sendt kl. ') + t; btn.setAttribute('aria-disabled', 'true'); form.querySelectorAll('input, textarea').forEach(el => el.readOnly = true);
      status.className = 'status ok'; status.textContent = radios.length ? 'Takk! Du får en bekreftelse på e-post, og Andreas svarer innen 24 timer.' : 'Takk! Andreas svarer på e-post.';
      if (radios.length) { status.tabIndex = -1; status.focus(); }
    });
  });
})();

// Droneovergang (FR-33), del 2: skjermen toner over og dronen flyr deg til neste side (ca. 0,4 s).
(() => {
  if (!window.DD) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const here = location.pathname.split('/').pop();
  let leaving = false;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || calm.matches || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$/.test(u.pathname)) return; // lenker ut av nettstedet virker som vanlig
    if (u.pathname.split('/').pop() === here) return;                     // samme side / anker: ingen overgang
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    DD.veil('leave');
    try { sessionStorage.setItem('droneflyvning', '1'); } catch (err) {}
    setTimeout(() => { location.href = u.href; }, 400);
  });
  // Ankomst: dronen flyr videre når bildene øverst er klare, senest etter 0,6 s
  const v = document.querySelector('.trans.arrive.wait');
  if (v) {
    const first = [...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; });
    Promise.race([Promise.all(first.map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 600))])
      .then(() => requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.remove('wait'); setTimeout(() => v.remove(), 450); })));
  }
  // Tilbake/frem fra nettleserens minne: fjern gammelt slør og fly inn
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    leaving = false;
    document.querySelectorAll('.trans').forEach(x => x.remove());
    if (calm.matches) return;
    const w = DD.veil('arrive'); setTimeout(() => w.remove(), 650);
  });
})();
