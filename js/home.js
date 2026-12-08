// Builds the homepage collage from data/home.json.
(function () {
  const root = document.getElementById('collage');
  if (!root) return;

  const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

  function picture(item, eager) {
    const pic = el('picture');
    const webp = el('source');
    webp.type = 'image/webp';
    webp.srcset = `${item.src}-600.webp 600w, ${item.src}-1200.webp 1200w`;
    webp.sizes = item.size === 'wide' ? '(min-width: 601px) 860px, 100vw' : '(min-width: 601px) 50vw, 100vw';
    const img = el('img');
    img.src = `${item.src}-600.jpg`;
    img.srcset = `${item.src}-600.jpg 600w, ${item.src}-1200.jpg 1200w`;
    img.sizes = webp.sizes;
    img.alt = item.alt || '';
    img.width = 2160; img.height = 2700;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    pic.append(webp, img);
    return pic;
  }

  function caption(item) {
    if (!item.caption && !item.link) return null;
    const cap = el('figcaption');
    if (item.caption) cap.append(document.createTextNode(item.caption));
    if (item.link) {
      if (item.caption) cap.append(document.createTextNode(' · '));
      const a = el('a');
      a.href = item.link; a.rel = 'noopener';
      a.textContent = item.linkText || 'View on Instagram';
      cap.append(a);
    }
    return cap;
  }

  function render(item, i) {
    const tile = el('div', 'tile' + (item.type === 'note' ? ' note' : '') + (item.size === 'wide' ? ' wide' : ''));
    const fig = el('figure');
    const media = el('div', 'media');

    if (item.type === 'video') {
      const v = el('video');
      v.muted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.preload = 'none';
      v.poster = item.poster;
      v.setAttribute('aria-label', item.alt || 'Video');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      v.autoplay = !reduce;
      if (!reduce) v.setAttribute('autoplay', '');
      const src = el('source'); src.src = item.src; src.type = 'video/mp4';
      v.append(src);
      media.append(v);
    } else {
      const pic = picture(item, i < 2);
      if (item.link && item.type === 'image') {
        const a = el('a', 'tile-link'); a.href = item.link; a.rel = 'noopener';
        a.append(pic); media.append(a);
      } else {
        media.append(pic);
      }
    }
    fig.append(media);
    const cap = item.type === 'note' ? null : caption(item);
    if (cap) fig.append(cap);
    tile.append(fig);
    return tile;
  }

  fetch('data/home.json')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      root.innerHTML = '';
      const list = [];
      if (data.about) list.push(data.about);
      if (data.opening) list.push(data.opening);
      (data.items || []).forEach(item => list.push(item));
      list.forEach((item, i) => root.append(render(item, i)));
    })
    .catch(err => console.error('Could not load data/home.json', err));
})();
