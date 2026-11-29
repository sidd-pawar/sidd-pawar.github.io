// Home page: hero route, scroll-drawn journey road, metrics, projects, latest notes.
(function () {
  const S = window.SITE;
  const pad = n => String(n).padStart(2, '0');

  /* ── 1. Render content from data.js ───────────────────────── */
  const road = $('#road');
  road.insertAdjacentHTML('beforeend', S.journey.map((j, i) => `
    <article class="stop ${i % 2 ? 'flip' : ''} ${j.current ? 'is-now' : ''}" id="stop-${i}">
      <div class="side">
        <span class="when">${j.when}</span>
        <h3>${j.headline}</h3>
        <p class="place">📍 ${j.place}</p>
      </div>
      <div class="node"><span>${j.node}</span></div>
      <div class="card spot">
        <p class="type">${j.type}</p>
        <h4>${j.role}</h4>
        <p class="org">${j.org}${j.note ? ` · ${j.note}` : ''}</p>
        <ul>${j.points.map(p => `<li>${p}</li>`).join('')}</ul>
        <div class="tags">${j.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="outcome"><div><div class="inner"><b>${j.current ? 'Approach' : 'Outcome'}</b><p>${j.outcome}</p></div></div></div>
      </div>
    </article>`).join(''));

  $('#metrics').innerHTML = S.metrics.map(m => `
    <div class="card metric reveal spot">
      <span class="num" data-to="${m.to}" data-dec="${m.dec || 0}" data-prefix="${m.prefix || ''}" data-suffix="${m.suffix || ''}">${m.prefix || ''}0${m.suffix || ''}</span>
      <b>${m.label}</b><small>${m.sub}</small>
    </div>`).join('');

  $('#projectList').innerHTML = S.projects.map(p => `
    <${p.link ? `a href="${p.link}" target="_blank" rel="noopener"` : 'article'} class="card proj reveal spot">
      <div class="meta"><span>${p.area}</span><span class="status">${p.status}</span></div>
      <h3>${p.title}${p.link ? ' ↗' : ''}</h3>
      <p>${p.text}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </${p.link ? 'a' : 'article'}>`).join('');

  observeReveal($$('#metrics .reveal, #projectList .reveal'));

  /* ── 2. Hero route: animated road with stations + traveller ─ */
  const hero = $('#heroRoute'), hsvg = $('svg', hero);
  const hLine = $('.r-line', hsvg), hGlow = $('.r-glow', hsvg), trav = $('.r-traveller', hsvg);
  let heroRAF, heroBuilt = false;

  function buildHero() {
    const W = hero.clientWidth, H = hero.clientHeight, n = S.journey.length;
    hsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const ys = [0.64, 0.36];
    const padX = W < 760 ? 28 : W * 0.08;
    const pts = S.journey.map((j, i) => ({ x: padX + (W - 2 * padX) * i / (n - 1), y: H * ys[i % 2] }));
    const all = [{ x: -20, y: H * 0.9 }, ...pts, { x: W + 20, y: H * 0.1 }];
    let d = `M${all[0].x},${all[0].y}`;
    for (let i = 0; i < all.length - 1; i++) {
      const a = all[i], b = all[i + 1], k = (b.x - a.x) * 0.5;
      d += ` C${a.x + k},${a.y} ${b.x - k},${b.y} ${b.x},${b.y}`;
    }
    hLine.setAttribute('d', d); hGlow.setAttribute('d', d);
    const L = hLine.getTotalLength();
    const DRAW = 2.4;

    // draw-in only the first time
    if (!heroBuilt && !REDUCED) {
      hLine.style.strokeDasharray = L; hLine.style.strokeDashoffset = L;
      hLine.getBoundingClientRect();
      hLine.style.transition = `stroke-dashoffset ${DRAW}s cubic-bezier(.65,0,.35,1)`;
      hLine.style.strokeDashoffset = 0;
    }

    $('.r-stations', hsvg).innerHTML = pts.map((p, i) => `
      <g transform="translate(${p.x},${p.y})"><g class="st-in ${S.journey[i].current ? 'st-now' : ''}" style="--d:${heroBuilt ? 0 : (0.25 + DRAW * (i + 1) / (n + 1)).toFixed(2)}s">
        <circle class="st-halo" r="15"/><circle class="st-dot" r="6"/></g></g>`).join('');

    const box = $('.r-labels', hero);
    box.innerHTML = pts.map((p, i) => {
      const j = S.journey[i], up = p.y < H * 0.5;   // high stop → label above, low stop → label below
      return `<button class="r-label ${up ? 'up' : 'down'} ${j.current ? 'now' : ''}" data-i="${i}"
        style="top:${p.y}px;--d:${heroBuilt ? 0 : (0.45 + DRAW * (i + 1) / (n + 1)).toFixed(2)}s">
        <span class="d">${j.current ? '● ' : ''}${j.when}</span><b>${j.role}</b><small>${j.org}</small>${j.also ? `<small class="also">+ ${j.also}</small>` : ''}</button>`;
    }).join('');
    // centre each label on its stop, but keep it inside the screen
    $$('.r-label', box).forEach((el, i) => {
      const w = el.offsetWidth;
      el.style.left = Math.max(12, Math.min(W - w - 12, pts[i].x - w / 2)) + 'px';
    });
    $$('.r-label', hero).forEach(b => b.addEventListener('click', () =>
      $('#stop-' + b.dataset.i).scrollIntoView({ behavior: 'smooth', block: 'center' })));

    // traveller loops along the road
    cancelAnimationFrame(heroRAF);
    if (REDUCED) return;
    const t0 = performance.now() + (heroBuilt ? 0 : DRAW * 1000);
    const loop = now => {
      if (scrollY < innerHeight * 1.2) {
        const t = Math.max(0, (now - t0) / 12000) % 1;
        const p = hLine.getPointAtLength(L * t);
        trav.setAttribute('cx', p.x); trav.setAttribute('cy', p.y);
      }
      heroRAF = requestAnimationFrame(loop);
    };
    heroRAF = requestAnimationFrame(loop);
    heroBuilt = true;
  }

  hero.closest('.hero').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--gx', (e.clientX - r.left) + 'px');
    e.currentTarget.style.setProperty('--gy', (e.clientY - r.top) + 'px');
  });

  /* ── 3. Journey road: drawn by scroll, traveller rides the tip ── */
  const rsvg = $('.road-svg', road), rBg = $('.road-bg', rsvg), rFg = $('.road-fg', rsvg), rDot = $('.traveller', road);
  const stops = $$('.stop', road);
  let lut = [], RL = 0, nodeY = [];

  function layoutRoad() {
    const rr = road.getBoundingClientRect(), W = road.clientWidth, H = road.clientHeight;
    rsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const pts = $$('.node', road).map(n => {
      const b = n.getBoundingClientRect();
      return { x: b.left + b.width / 2 - rr.left, y: b.top + b.height / 2 - rr.top };
    });
    nodeY = pts.map(p => p.y);
    const amp = W < 760 ? 10 : 46;
    const all = [{ x: pts[0].x, y: 0 }, ...pts];
    let d = `M${all[0].x},${all[0].y}`;
    for (let i = 0; i < all.length - 1; i++) {
      const a = all[i], b = all[i + 1], h = b.y - a.y, s = i % 2 ? -1 : 1;
      d += ` C${a.x + amp * s},${a.y + h * 0.35} ${b.x + amp * s},${b.y - h * 0.35} ${b.x},${b.y}`;
    }
    rBg.setAttribute('d', d); rFg.setAttribute('d', d);
    RL = rFg.getTotalLength();
    rFg.style.strokeDasharray = RL;
    lut = [];
    for (let i = 0; i <= 400; i++) { const l = RL * i / 400; lut.push({ l, y: rFg.getPointAtLength(l).y }); }
    updateRoad();
  }

  function lengthAtY(y) {
    if (y <= lut[0].y) return 0;
    if (y >= lut[lut.length - 1].y) return RL;
    let lo = 0, hi = lut.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; (lut[m].y < y ? lo = m : hi = m); }
    const a = lut[lo], b = lut[hi];
    return a.l + (b.l - a.l) * ((y - a.y) / ((b.y - a.y) || 1));
  }

  function updateRoad() {
    if (!lut.length) return;
    const rr = road.getBoundingClientRect();
    const tip = innerHeight * 0.58 - rr.top;
    const l = REDUCED ? RL : lengthAtY(tip);
    rFg.style.strokeDashoffset = RL - l;
    const p = rFg.getPointAtLength(l);
    rDot.style.transform = `translate(${p.x}px, ${p.y}px)`;
    rDot.classList.toggle('hidden', l <= 0);
    let cur = -1;
    stops.forEach((s, i) => { const on = REDUCED || nodeY[i] <= tip + 1; s.classList.toggle('reached', on); if (on) cur = i; });
    stops.forEach((s, i) => s.classList.toggle('current', i === cur && !REDUCED));
  }

  /* ── 4. Pill nav: slide indicator to the section in view ───── */
  const links = $$('.pill a'), ind = $('.pill-ind');
  function setActive(id) {
    let hit = false;
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on) { hit = true; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`; }
    });
    ind.style.opacity = hit ? 1 : 0;
  }
  const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => so.observe(s));

  /* ── 5. Counters + turnaround bar ──────────────────────────── */
  function countUp(el) {
    const to = +el.dataset.to, dec = +el.dataset.dec, pre = el.dataset.prefix, suf = el.dataset.suffix;
    const fmt = v => pre + v.toLocaleString('en-AU', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (REDUCED) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => { const k = Math.min((t - t0) / dur, 1); el.textContent = fmt(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  $$('.metric').forEach(m => m.addEventListener('revealed', () => countUp($('.num', m))));

  /* ── 6. Latest notes ───────────────────────────────────────── */
  (async () => {
    const box = $('#latestNotes');
    try {
      const posts = await loadPosts();
      box.innerHTML = posts.length ? posts.slice(0, 3).map(postCard).join('') : '<div class="empty">First note coming soon.</div>';
    } catch (e) { box.innerHTML = serverHint; }
  })();

  /* ── wire up ───────────────────────────────────────────────── */
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { updateRoad(); ticking = false; });
  }, { passive: true });

  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { buildHero(); layoutRoad(); }, 150); });

  buildHero(); layoutRoad();
  document.fonts?.ready.then(layoutRoad);
  addEventListener('load', layoutRoad);
  // cards change height when outcomes open - keep the road aligned
  if ('ResizeObserver' in window) new ResizeObserver(() => layoutRoad()).observe(road);
})();
