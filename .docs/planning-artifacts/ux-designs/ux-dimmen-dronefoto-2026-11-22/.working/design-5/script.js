// DESIGN 5 – felles skript. Skisse: ingenting sendes eller lagres.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobilmeny
  const burger = document.querySelector('.burger');
  const panel = document.getElementById('panel');
  if (burger && panel) {
    const set = open => { burger.setAttribute('aria-expanded', open); panel.hidden = !open; burger.setAttribute('aria-label', open ? 'Lukk meny' : 'Meny'); };
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); burger.focus(); } });
  }

  // Diskré innglidning
  const items = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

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
      const fields = [...form.querySelectorAll('input[required]:not([type=radio]), textarea[required]')];
      const bad = fields.filter(el => !check(el));
      if (bad.length) { status.className = 'status bad'; status.textContent = `Sjekk ${bad.length === 1 ? 'feltet' : bad.length + ' felt'} som er markert.`; bad[0].focus(); return; }
      const btn = form.querySelector('button[type=submit]');
      if (new URLSearchParams(location.search).get('feil')) { status.className = 'status bad'; status.textContent = 'Vi fikk ikke sendt. Det du har skrevet er tatt vare på. Prøv igjen, eller ring Andreas.'; return; }
      const t = new Date().toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' });
      btn.textContent = (radios.length ? 'Bestilling sendt kl. ' : 'Melding sendt kl. ') + t; btn.disabled = true;
      status.className = 'status ok'; status.textContent = radios.length ? 'Takk! Du får en bekreftelse på e-post, og Andreas svarer innen 24 timer.' : 'Takk! Andreas svarer på e-post.';
    });
  });
})();
