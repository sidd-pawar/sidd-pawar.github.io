// Blog list (blog.html) and single post (post.html).
(async function () {
  const list = $('#postList'), art = $('#post');
  let posts;
  try { posts = await loadPosts(); }
  catch (e) { (list || art).insertAdjacentHTML('beforeend', serverHint); return; }

  // ── List page with category filters ──
  if (list) {
    const cats = ['All', ...new Set(posts.map(p => p.category))];
    $('#filters').innerHTML = cats.map((c, i) => `<button class="${i ? '' : 'on'}" data-c="${slugify(c)}">${c}</button>`).join('');
    list.innerHTML = posts.length ? posts.map(postCard).join('') : '<div class="empty">First note coming soon.</div>';
    $$('#filters button').forEach(b => b.addEventListener('click', () => {
      $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
      $$('.note', list).forEach(n => n.style.display = (b.dataset.c === 'all' || n.dataset.cat === b.dataset.c) ? '' : 'none');
    }));
  }

  // ── Single post page ──
  if (art) {
    const slug = new URLSearchParams(location.search).get('p');
    const i = posts.findIndex(p => p.slug === slug);
    if (i < 0) { art.insertAdjacentHTML('beforeend', '<div class="empty" style="margin-top:30px">Post not found.</div>'); return; }
    const p = posts[i];
    const md = await (await fetch(`posts/${p.slug}.md`, { cache: 'no-store' })).text();
    const body = md.replace(/^---[\s\S]*?\n---\s*/, '');
    document.title = `${p.title} | Siddhesh Pawar`;
    const newer = posts[i - 1], older = posts[i + 1];
    art.insertAdjacentHTML('beforeend', `
      <div class="nm" style="margin-top:36px"><span>${fmtDate(p.date)}</span><span class="cat cat-${slugify(p.category)}">${p.category}</span></div>
      <h1 class="title">${p.title}</h1>
      ${p.tags?.length ? `<div class="ptags">${p.tags.map(t => '#' + t).join('  ')}</div>` : ''}
      <div class="prose">${window.marked ? marked.parse(body) : `<pre>${body}</pre>`}</div>
      <nav class="post-nav">
        ${older ? `<a class="link" href="post.html?p=${older.slug}">← ${older.title}</a>` : '<span></span>'}
        ${newer ? `<a class="link" href="post.html?p=${newer.slug}">${newer.title} →</a>` : ''}
      </nav>`);
  }
})();
