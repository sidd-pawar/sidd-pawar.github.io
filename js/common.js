// Shared by every page: theme, nav, progress bar, reveal, links, helpers.
(function () {
  const S = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.$ = $; window.$$ = $$;
  window.REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme toggle (remembered per browser)
  const root = document.documentElement;
  $('#theme')?.addEventListener('click', () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  // Links from data.js
  $$('.js-linkedin').forEach(a => a.href = S.linkedin);
  $$('.js-github').forEach(a => a.href = S.github);
  $$('.js-mail').forEach(a => a.href = 'mailto:' + S.email);
  $$('.js-year').forEach(el => el.textContent = new Date().getFullYear());
  $$('.js-copy').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(S.email); b.textContent = 'Copied ✓'; }
    catch (e) { location.href = 'mailto:' + S.email; }
    setTimeout(() => b.textContent = 'Copy email', 1800);
  }));

  // Profile photo: crop settings from data.js + click to expand
  const ph = S.photo || {};
  // Frame the round crop so the face point (x, y) sits in the centre of the circle.
  function framePhoto(img) {
    const nw = img.naturalWidth, nh = img.naturalHeight; if (!nw) return;
    if (ph.fit !== 'face') {                                // whole photo inside the circle
      img.closest('.photo').classList.add('whole');
      img.closest('.photo').style.setProperty('--bgimg', `url("${img.src}")`);
      return;
    }
    const fx = parseFloat(ph.x ?? 50) / 100, fy = parseFloat(ph.y ?? 20) / 100;
    const w = Math.max(ph.zoom || 1, 1, nw / nh);          // image width, in circle-widths
    const h = w * nh / nw;                                  // image height, in circle-heights
    const clamp = (v, lo) => Math.min(0, Math.max(lo, v));  // never leave empty edges
    const left = clamp(0.5 - fx * w, 1 - w), top = clamp(0.5 - fy * h, 1 - h);
    Object.assign(img.style, { width: w * 100 + '%', height: h * 100 + '%', left: left * 100 + '%', top: top * 100 + '%' });
    img.classList.add('framed');
  }
  $$('.photo').forEach(el => {
    const img = $('img', el); if (!img) return;
    const ready = () => { if (img.isConnected && img.naturalWidth) { framePhoto(img); el.classList.add('has-img'); } };
    img.complete ? ready() : img.addEventListener('load', ready);
    el.addEventListener('click', e => {
      if (!el.classList.contains('has-img')) return;
      e.preventDefault(); e.stopPropagation();
      openPhoto(img.src);
    });
  });
  function openPhoto(src) {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = `<button aria-label="Close">×</button><figure><img src="${src}" alt="Photo of ${S.name || ''}"><figcaption>${S.name || ''}</figcaption></figure>`;
    const close = () => { box.classList.remove('open'); setTimeout(() => box.remove(), 300); removeEventListener('keydown', onKey); };
    const onKey = e => e.key === 'Escape' && close();
    box.addEventListener('click', close);
    addEventListener('keydown', onKey);
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add('open'));
  }

  // Nav background + top progress bar
  const nav = $('.nav'), bar = $('.progress');
  const onScroll = () => {
    nav?.classList.toggle('scrolled', scrollY > 20);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Reveal on scroll (fires a custom event so pages can hook animations)
  window.observeReveal = (els) => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.dispatchEvent(new CustomEvent('revealed'));
      io.unobserve(e.target);
    }), { threshold: 0.15 });
    els.forEach(el => io.observe(el));
  };
  observeReveal($$('.reveal'));

  // Cursor spotlight on cards
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.spot'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  });

  // Magnetic primary buttons
  if (!REDUCED) $$('.magnet').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });

  // Blog helpers
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  window.slugify = slug;
  window.fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  window.postCard = p => `
    <a class="card note spot" href="post.html?p=${encodeURIComponent(p.slug)}" data-cat="${slug(p.category)}">
      <div class="nm"><span>${fmtDate(p.date)}</span><span class="cat cat-${slug(p.category)}">${p.category}</span></div>
      <h3>${p.title}</h3>
      <p>${p.summary || ''}</p>
      ${p.tags && p.tags.length ? `<div class="ptags">${p.tags.map(t => `#${t}`).join(' ')}</div>` : ''}
    </a>`;
  window.loadPosts = async () => {
    const res = await fetch('posts/index.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    return res.json();
  };
  window.serverHint = `<div class="empty">Notes load when the site runs on a local server, not by double-clicking the file. In Terminal, run <code>python3 -m http.server 8000</code> in this folder, then open <code>http://localhost:8000</code>.</div>`;
})();
