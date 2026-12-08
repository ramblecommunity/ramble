// Builds the homepage collage from data/home.json.
(function () {
  const root = document.getElementById('collage');
  if (!root) return;

  const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

  function picture(item, eager) {
    const pic = el('picture');
    const widths = item.widths || [600, 1200];
    const webp = el('source');
    webp.type = 'image/webp';
    webp.srcset = widths.map(w => `${item.src}-${w}.webp ${w}w`).join(', ');
    const wideImage = item.size === 'wide';
    webp.sizes = wideImage ? '(min-width: 601px) 1140px, 100vw' : '(min-width: 601px) 50vw, 100vw';
    const img = el('img');
    img.src = `${item.src}-${widths[0]}.jpg`;
    img.srcset = widths.map(w => `${item.src}-${w}.jpg ${w}w`).join(', ');
    img.sizes = webp.sizes;
    img.alt = item.alt || '';
    img.width = item.width || 2160;
    img.height = item.height || 2700;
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


  function syncSoundButton(btn, muted) {
    btn.setAttribute('aria-pressed', String(!muted));
    btn.textContent = muted ? 'Unmute' : 'Mute';
    btn.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
  }

  function render(item, i) {
    const tile = el('div', 'tile' + (item.type === 'note' ? ' note' : '') + (item.size === 'wide' ? ' wide' : '') + (item._pin === 'about' ? ' about' : ''));
    const fig = el('figure');
    const media = el('div', 'media');

    if (item.type === 'video') {
      const v = el('video');
      v.muted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.preload = 'metadata';
      if (item.poster) v.poster = item.poster;
      v.setAttribute('aria-label', item.alt || 'Video');
      if (item.width) v.width = item.width;
      if (item.height) v.height = item.height;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      v.autoplay = !reduce;
      if (!reduce) v.setAttribute('autoplay', '');
      const src = el('source'); src.src = item.src; src.type = 'video/mp4';
      v.append(src);
      media.append(v);
      if (item.audio) {
        const btn = el('button', 'video-sound');
        btn.type = 'button';
        syncSoundButton(btn, true);
        media.append(btn);
      }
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

  // The collage is written into index.html, so it is on screen before any script runs
  // and stays there if scripts fail. Here we only wire up the video sound buttons.
  // If the page has no tiles at all (older copy of index.html), build them from data/home.json.
  function wireSoundButtons() {
    root.querySelectorAll('.video-sound').forEach(btn => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      const video = btn.parentElement && btn.parentElement.querySelector('video');
      if (!video) return;
      btn.addEventListener('click', () => {
        const turnOn = video.muted;
        if (turnOn) {
          root.querySelectorAll('video').forEach(other => {
            if (other === video) return;
            other.muted = true;
            const otherBtn = other.parentElement && other.parentElement.querySelector('.video-sound');
            if (otherBtn) syncSoundButton(otherBtn, true);
          });
          video.muted = false;
          video.play().catch(() => {});
        } else {
          video.muted = true;
        }
        syncSoundButton(btn, video.muted);
      });
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.autoplay = false; v.pause(); });
    }
  }

  if (root.querySelector('.tile')) {
    wireSoundButtons();
  } else {
    fetch('data/home.json?v=20261208g')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        const list = [];
        if (data.about) list.push(Object.assign({}, data.about, { _pin: 'about' }));
        if (data.opening) list.push(data.opening);
        (data.items || []).forEach(item => list.push(item));
        list.forEach((item, i) => root.append(render(item, i)));
        wireSoundButtons();
      })
      .catch(err => console.error('Could not load data/home.json', err));
  }
})();
