// Builds directory cards from data/artists.json, with discipline chips and text search.
(function () {
  const cardsEl = document.getElementById('cards');
  const chipsEl = document.getElementById('chips');
  const searchEl = document.getElementById('search');
  const countEl = document.getElementById('count');
  if (!cardsEl) return;

  let artists = [];
  let activeDiscipline = 'All';

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function card(a) {
    const c = el('article', 'card');
    if (a.photo) {
      const ph = el('div', 'card-photo');
      const pic = el('picture');
      const s = el('source'); s.type = 'image/webp'; s.srcset = `${a.photo}-480.webp 480w, ${a.photo}-hi.webp ${a.photoHiWidth || 960}w`;
      s.sizes = '(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw';
      const img = el('img');
      img.src = `${a.photo}-480.jpg`;
      img.srcset = `${a.photo}-480.jpg 480w, ${a.photo}-hi.jpg ${a.photoHiWidth || 960}w`;
      img.sizes = s.sizes;
      img.alt = a.photoAlt || '';
      img.loading = 'lazy'; img.decoding = 'async';
      pic.append(s, img); ph.append(pic); c.append(ph);
    }
    const body = el('div', 'card-body');
    if (a.status && a.status !== 'published') body.append(el('p', 'badge', 'Draft, awaiting artist consent'));
    body.append(el('h3', null, a.name));
    if (a.handle) body.append(el('p', 'handle', a.handle));
    if (a.disciplines && a.disciplines.length) {
      const ul = el('ul', 'disciplines');
      a.disciplines.forEach(d => ul.append(el('li', null, d)));
      body.append(ul);
    }
    const paras = bioParas(a);
    if (paras.length) {
      const bio = el('div', 'bio');
      bio.append(el('p', null, paras[0]));
      if (paras.length > 1) {
        const more = el('div', 'bio-more');
        more.id = 'bio-' + (a.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        more.hidden = true;
        paras.slice(1).forEach(t => more.append(el('p', null, t)));
        bio.append(more);
        const btn = el('button', 'bio-toggle', 'Read more');
        btn.type = 'button';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', more.id);
        btn.addEventListener('click', () => {
          const open = more.hidden;
          more.hidden = !open;
          btn.setAttribute('aria-expanded', String(open));
          btn.textContent = open ? 'Read less' : 'Read more';
        });
        body.append(bio, btn);
      } else {
        body.append(bio);
      }
    }

    const meta = el('dl', 'meta');
    const row = (label, content) => { const w = el('div'); w.append(el('dt', null, label), content); meta.append(w); };
    if (a.location) row('Location', el('dd', null, a.location));
    if (a.links && a.links.length) {
      const dd = el('dd');
      const links = el('span', 'card-links');
      a.links.forEach(l => { const x = el('a', null, l.label); x.href = l.url; x.rel = 'noopener'; links.append(x); });
      dd.append(links); row('Links', dd);
    }
    if (a.contact) row('Contact', el('dd', null, a.contact));
    body.append(meta);
    c.append(body);
    return c;
  }

  // bio can be a list of paragraphs, or one string with blank lines between paragraphs.
  function bioParas(a) {
    if (Array.isArray(a.bio)) return a.bio.filter(Boolean);
    return String(a.bio || '').split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
  }

  function matches(a) {
    const q = (searchEl.value || '').trim().toLowerCase();
    const disc = a.disciplines || [];
    if (activeDiscipline !== 'All' && !disc.includes(activeDiscipline)) return false;
    if (!q) return true;
    const hay = [a.name, a.handle, a.location, ...bioParas(a), ...disc].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(q);
  }

  function renderCards() {
    cardsEl.innerHTML = '';
    const shown = artists.filter(matches);
    shown.forEach(a => cardsEl.append(card(a)));
    if (!shown.length) cardsEl.append(el('p', 'empty', 'No creatives match that search yet.'));
    countEl.textContent = `${shown.length} ${shown.length === 1 ? 'creative' : 'creatives'}`;
  }

  function renderChips() {
    const set = new Set();
    artists.forEach(a => (a.disciplines || []).forEach(d => set.add(d)));
    ['All', ...set].forEach(d => {
      const b = el('button', 'chip', d);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(d === activeDiscipline));
      b.addEventListener('click', () => {
        activeDiscipline = d;
        [...chipsEl.children].forEach(x => x.setAttribute('aria-pressed', String(x.textContent === d)));
        renderCards();
      });
      chipsEl.append(b);
    });
  }

  fetch('data/artists.json?v=20261208e')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => { artists = data.artists || []; renderChips(); renderCards(); })
    .catch(err => { console.error('Could not load data/artists.json', err); cardsEl.append(el('p', 'empty', 'The directory could not be loaded.')); });

  searchEl.addEventListener('input', renderCards);
})();
