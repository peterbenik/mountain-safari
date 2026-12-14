/* ==========================================================================
   assets/trust.js — shared "trust layer" UI for the homepage (main.js) and the
   tour pages (assets/tour.js):
     • Google rating chip           ratingChip()
     • "Čo sa o nás hovorí?" strip    reviewStrip()
     • "4,9" rating headline        ratingSummary()  (next to the video testimonials)
     • review photos                thumbnails on a card → window.MSLightbox (main.js / tour.js)
     • Wistia video testimonials    videoCard() / initWistiaLazyLoad()
     • photo mosaic                 photoMosaic()    (1 lead + 4 thumbs + "Všetky (N)")
   Render helpers return HTML strings; the host page decides where they go and
   then calls MSTrust.enhance(root) once the markup is in the DOM.

   Data: window.MS_REVIEWS (/reviews.js). Copy: MS_CONTENT.reviewsUi.
   Loaded after content.js + reviews.js and before main.js / tour.js.

   SAFETY: placeholder content never renders outside localhost —
     • MS_REVIEWS with `placeholder: true` → every review component returns ''.
     • placehold.co images are dropped from galleries/mosaics.
   (build-site.mjs additionally ships an empty reviews.js while placeholder.)
   ========================================================================== */
(function () {
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let content = window.MS_CONTENT || {};
  let imgUrl = (src) => src || '';
  let seq = 0;

  function esc(str) {
    if (str == null) return '';
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const ui = () => content.reviewsUi || {};
  const lang = () => (content.meta && content.meta.lang) || 'sk';
  const fill = (tpl, vars) => String(tpl || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));

  /* ----- data ----- */
  function data() {
    const r = window.MS_REVIEWS;
    if (!r || !Array.isArray(r.items) || !r.items.length) return null;
    if (r.placeholder && !LOCAL) return null;
    return r;
  }
  const hasReviews = () => !!data();

  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const byNewest = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));

  function newest() {
    const r = data();
    return r ? r.items.slice().sort(byNewest) : [];
  }

  // Reviews that mention this peak (or are tagged with it) first, newest first,
  // then everything else — so each tour page opens with its own stories.
  function forTour(tourId) {
    const r = data();
    if (!r) return [];
    const keys = ((r.tourMatch || {})[tourId] || []).map(norm);
    const hit = (rv) => (Array.isArray(rv.tours) && rv.tours.includes(tourId)) || keys.some((k) => norm(rv.text).includes(k));
    const all = r.items.slice().sort(byNewest);
    return all.filter(hit).concat(all.filter((rv) => !hit(rv)));
  }

  /* ----- formatting ----- */
  function fmtRating(n) {
    try { return new Intl.NumberFormat(lang(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n); }
    catch (e) { return String(n); }
  }
  function fmtDate(iso) {
    const d = new Date(`${iso}T12:00:00`);
    if (Number.isNaN(d.getTime())) return '';
    try { return new Intl.DateTimeFormat(lang(), { day: 'numeric', month: 'numeric', year: 'numeric' }).format(d); }
    catch (e) { return iso; }
  }
  // "80 recenzií" / "2 recenzie" / "1 recenzia" — PL: opinia / opinie / opinii.
  function countLabel(n) {
    const forms = ui().countForms || {};
    let cat = 'other';
    try { cat = new Intl.PluralRules(lang()).select(n); } catch (e) { /* keep "other" */ }
    return `${n} ${forms[cat] || forms.other || ''}`.trim();
  }

  /* ----- stars ----- */
  const STAR_ROW = '<svg aria-hidden="true"><use href="#icon-star"/></svg>'.repeat(5);
  function ratingStars(value, className) {
    const pct = Math.max(0, Math.min(100, (Number(value) / 5) * 100));
    const shown = Number.isInteger(Number(value)) ? String(value) : fmtRating(value);
    const label = fill(ui().ratingAria, { rating: shown });
    return `<span class="rstars${className ? ` ${className}` : ''}" role="img" aria-label="${esc(label)}">` +
      `<span class="rstars__base">${STAR_ROW}</span><span class="rstars__fill" style="width:${pct}%">${STAR_ROW}</span></span>`;
  }

  /* ----- rating chip (hero) ----- */
  function ratingChip(opts = {}) {
    const r = data();
    if (!r) return '';
    const u = ui();
    return `
      <a class="rating-chip" href="${esc(opts.href || '#')}">
        ${ratingStars(r.rating, 'rstars--on-dark')}
        <span class="rating-chip__score">${esc(fmtRating(r.rating))}</span>
        <span class="rating-chip__dot" aria-hidden="true">·</span>
        <span class="rating-chip__count">${esc(countLabel(r.count))} ${esc(u.sourceSuffix)}</span>
      </a>`;
  }

  /* ----- review card ----- */
  function initialOf(name) {
    const t = String(name || '').trim();
    return t ? t.charAt(0).toLocaleUpperCase(lang()) : '•';
  }
  // Photos the reviewer attached on Google: up to 3 thumbnails, the third
  // showing "+N" when there are more; a tap opens them all in the page's
  // lightbox. Items are { src, thumb } (thumb = small file for the card) or a
  // plain src string. The JSON on the row holds the raw srcs — the lightbox
  // applies imgUrl() itself.
  function reviewPhotos(rv) {
    const u = ui();
    const list = visibleImages((rv.photos || []).map((p) => (typeof p === 'string' ? { src: p } : p)));
    if (!list.length) return '';
    const alt = fill(u.reviewPhotoAlt, { name: rv.name });
    const full = list.map((p) => ({ src: p.src, alt }));
    const shown = list.slice(0, 3);
    return `
        <div class="review-card__photos" data-review-photos="${esc(JSON.stringify(full))}">
          ${shown.map((p, i) => {
            const more = i === shown.length - 1 && list.length > shown.length ? list.length - shown.length + 1 : 0;
            return `<button type="button" class="review-card__photo" data-review-photo="${i}" aria-label="${esc(fill(u.reviewPhotoAria, { i: i + 1, n: list.length, name: rv.name }))}">
            <img src="${esc(imgUrl(p.thumb || p.src))}" alt="" width="112" height="112" loading="lazy" decoding="async" />
            ${more ? `<span class="review-card__photo-more" aria-hidden="true">+${more}</span>` : ''}
          </button>`;
          }).join('')}
        </div>`;
  }

  function reviewCard(rv) {
    const u = ui();
    const date = rv.date ? fmtDate(rv.date) : '';
    const avatar = rv.photo
      ? `<img class="review-card__avatar review-card__avatar--photo" src="${esc(imgUrl(rv.photo))}" alt="" width="40" height="40" loading="lazy" decoding="async" />`
      : `<span class="review-card__avatar" aria-hidden="true">${esc(initialOf(rv.name))}</span>`;
    return `
      <article class="review-card">
        <svg class="review-card__quote" aria-hidden="true"><use href="#icon-quote"/></svg>
        ${ratingStars(rv.rating || 5, 'rstars--card')}
        <p class="review-card__text">${esc(rv.text)}</p>
        <button type="button" class="review-card__more" data-review-more aria-expanded="false" hidden>${esc(u.readMoreLabel)}</button>
        ${reviewPhotos(rv)}
        <footer class="review-card__foot">
          ${avatar}
          <span class="review-card__who">
            <span class="review-card__name">${esc(rv.name)}</span>
            <span class="review-card__source">${esc(u.sourceLabel)}${date ? ` · <time datetime="${esc(rv.date)}">${esc(date)}</time>` : ''}</span>
          </span>
        </footer>
      </article>`;
  }

  /* ----- "Čo sa o nás hovorí?" strip ----- */
  function reviewStrip(opts = {}) {
    const r = data();
    const items = (opts.items || newest()).slice(0, opts.limit || 10);
    if (!r || !items.length) return '';
    const u = ui();
    const id = `rs-track-${++seq}`;
    const Tag = opts.headingTag || 'h2';
    // All ~80 reviews live on Google; until the profile URL is known the link
    // falls back to `seeAllHref`, and is left out when there is neither.
    const allHref = r.profileUrl || opts.seeAllHref || '';
    const ext = r.profileUrl ? ' target="_blank" rel="noopener"' : '';
    // `lead` (e.g. the "4,9" headline) replaces the strip's own title.
    const lead = opts.lead || `<${Tag} class="rs-title">${esc(u.stripHeading)}</${Tag}>`;
    return `
      <div class="rs" data-rs>
        <div class="rs-head${opts.lead ? ' rs-head--lead' : ''}">
          ${lead}
          <div class="rs-tools">
            ${allHref ? `<a class="rs-all" href="${esc(allHref)}"${ext}>${esc(u.seeAllLabel)} (${r.count})</a>` : ''}
            <div class="rs-nav">
              <button type="button" class="rs-arrow" data-rs-prev aria-controls="${id}" aria-label="${esc(u.prevLabel)}" disabled><svg aria-hidden="true"><use href="#icon-arrow-left"/></svg></button>
              <button type="button" class="rs-arrow" data-rs-next aria-controls="${id}" aria-label="${esc(u.nextLabel)}"><svg aria-hidden="true"><use href="#icon-arrow-right"/></svg></button>
            </div>
          </div>
        </div>
        <div class="rs-track" id="${id}" data-rs-track role="region" aria-label="${esc(u.stripHeading)}" tabindex="0">
          ${items.map(reviewCard).join('')}
        </div>
        ${u.disclosure ? `<p class="rs-note">${esc(fill(u.disclosure, { rating: fmtRating(r.rating), count: r.count }))}</p>` : ''}
      </div>`;
  }

  /* ----- "4,9" rating headline (beside / above the video testimonials) ----- */
  function ratingSummary(opts = {}) {
    const r = data();
    if (!r) return '';
    const u = ui();
    return `
      <div class="rating-hero${opts.compact ? ' rating-hero--compact' : ''}">
        <span class="rating-hero__score">${esc(fmtRating(r.rating))}</span>
        <span class="rating-hero__meta">
          ${ratingStars(r.rating, 'rstars--hero')}
          <span class="rating-hero__count">${esc(countLabel(r.count))} ${esc(u.sourceSuffix)}</span>
          ${r.profileUrl && opts.link !== false ? `<a class="rating-hero__link" href="${esc(r.profileUrl)}" target="_blank" rel="noopener">${esc(u.googleProfileLabel)}</a>` : ''}
        </span>
      </div>`;
  }

  /* ----- Wistia video testimonials ----- */
  function videoCard(t) {
    if (t.wistiaId) {
      return `
        <div class="testimonial-card surface-elevated rounded-card overflow-hidden" style="background:var(--navy-800);">
          <wistia-player media-id="${esc(t.wistiaId)}" aspect="0.5625" style="--wistia-swatch:url('https://fast.wistia.com/embed/medias/${esc(t.wistiaId)}/swatch')"></wistia-player>
        </div>`;
    }
    return `
      <div class="testimonial-card surface-elevated rounded-card overflow-hidden" style="background:var(--navy-800);">
        <div class="flex items-center gap-3 px-6 pt-6">
          <img src="${esc(imgUrl(t.avatarImage))}" alt="" loading="lazy" width="44" height="44" class="w-11 h-11 rounded-full object-cover shrink-0" />
          <span class="text-cream/90 text-sm font-medium">${esc(t.name)}</span>
        </div>
        <div class="p-6 flex flex-col gap-3">
          <svg class="w-6 h-6 text-periwinkle/50 shrink-0" style="fill:currentColor" aria-hidden="true"><use href="#icon-quote"/></svg>
          <p class="font-serif italic text-cream text-base leading-snug">${esc(t.quote)}</p>
        </div>
      </div>`;
  }

  /* The player bundle is heavy (~340 KB across ~26 requests, plus Sentry), so
     it loads only when a testimonials block nears the viewport. rootMargin
     gives it a head start so the video is usually ready on arrival. One shared
     loader: the homepage and a tour page each call this once per block. */
  const wistiaRequested = new Set();
  let wistiaPlayerAdded = false;
  function initWistiaLazyLoad(el, items) {
    if (!el) return;
    const ids = (items || []).map((t) => t.wistiaId).filter(Boolean);
    if (!ids.length) return;
    const load = () => {
      const add = (src, module) => {
        const s = document.createElement('script');
        s.src = src; s.async = true;
        if (module) s.type = 'module';
        document.body.appendChild(s);
      };
      if (!wistiaPlayerAdded) { wistiaPlayerAdded = true; add('https://fast.wistia.com/player.js', false); }
      ids.forEach((id) => { if (!wistiaRequested.has(id)) { wistiaRequested.add(id); add(`https://fast.wistia.com/embed/${id}.js`, true); } });
    };
    if (!('IntersectionObserver' in window)) { load(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); }
    }, { rootMargin: '600px 0px' });
    io.observe(el);
  }

  /* ----- photos ----- */
  // Placeholder slots (placehold.co) show on localhost only, so a gallery that
  // is still waiting for the client's photos simply doesn't render live.
  function visibleImages(list) {
    return (list || []).filter((img) => img && img.src && (LOCAL || !/placehold\.co/i.test(img.src)));
  }
  const PHOTOS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h11a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2v6.6l2.8-3.1a1 1 0 0 1 1.5 0l1.6 1.8.9-1a1 1 0 0 1 1.5 0L14 12.1V7H5Zm13 1h1a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H7a1 1 0 0 1-1-1v-1h12V8Zm-6.5.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>';

  function allPhotosOverlay(n, label) {
    return `<span class="photo-mosaic__more">${PHOTOS_ICON}<span>${esc(label || ui().photosAllLabel)} (${n})</span></span>`;
  }

  // Tiles show `thumb` when an entry has one (small copy for the 80–190px tiles);
  // the lightbox always opens the full `src`.
  function photoMosaic(images) {
    const list = visibleImages(images);
    if (!list.length) return '';
    const u = ui();
    const n = list.length;
    const tiles = list.slice(0, 5);
    return `
      <div class="photo-mosaic${tiles.length < 5 ? ' photo-mosaic--few' : ''}" style="--tiles:${tiles.length}">
        ${tiles.map((img, i) => {
          const more = i === tiles.length - 1 && n > tiles.length;
          const lead = i === 0;
          return `
          <button type="button" class="photo-mosaic__tile${lead ? ' photo-mosaic__tile--lead' : ''}" data-gallery-index="${i}"${more ? ` aria-label="${esc(fill(u.photosAllAria, { n }))}"` : ''}>
            <img src="${esc(imgUrl(img.thumb || img.src))}" alt="${more ? '' : esc(img.alt || '')}" loading="lazy" decoding="async" width="${lead ? 1200 : 600}" height="${lead ? 800 : 600}" />
            ${more ? allPhotosOverlay(n) : ''}
          </button>`;
        }).join('')}
      </div>`;
  }

  /* ----- behaviour ----- */
  function checkClamp(card) {
    if (card.classList.contains('is-expanded')) return;
    const text = card.querySelector('.review-card__text');
    const btn = card.querySelector('[data-review-more]');
    if (text && btn) btn.hidden = !(text.scrollHeight > text.clientHeight + 2);
  }

  function updateStrip(track) {
    const rs = track.closest('[data-rs]');
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= max - 4;
    track.toggleAttribute('data-at-end', atEnd);
    const prev = rs.querySelector('[data-rs-prev]');
    const next = rs.querySelector('[data-rs-next]');
    if (prev) prev.disabled = atStart;
    if (next) next.disabled = atEnd;
  }

  function enhance(root) {
    root = root || document;
    root.querySelectorAll('.review-card').forEach(checkClamp);
    root.querySelectorAll('[data-rs-track]').forEach((track) => {
      if (track.dataset.bound) return;
      track.dataset.bound = '1';
      let raf = 0;
      track.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => updateStrip(track));
      }, { passive: true });
      updateStrip(track);
    });
  }

  // Line wrapping changes when the web font swaps in or the width changes, so
  // the "Čítať ďalej" decision and the arrow states are re-measured then.
  function remeasure() {
    document.querySelectorAll('.review-card').forEach(checkClamp);
    document.querySelectorAll('[data-rs-track]').forEach(updateStrip);
  }
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(remeasure, 150);
  }, { passive: true });
  window.addEventListener('load', remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);

  document.addEventListener('click', (e) => {
    const more = e.target.closest('[data-review-more]');
    if (more) {
      const card = more.closest('.review-card');
      const open = !card.classList.contains('is-expanded');
      card.classList.toggle('is-expanded', open);
      more.setAttribute('aria-expanded', String(open));
      more.textContent = open ? ui().readLessLabel : ui().readMoreLabel;
      return;
    }

    const photo = e.target.closest('[data-review-photo]');
    if (photo && window.MSLightbox) {
      let set = [];
      try { set = JSON.parse(photo.closest('[data-review-photos]').getAttribute('data-review-photos')); } catch (err) { return; }
      window.MSLightbox.open(set, Number(photo.getAttribute('data-review-photo')));
      return;
    }

    const arrow = e.target.closest('[data-rs-prev], [data-rs-next]');
    if (arrow) {
      const track = document.getElementById(arrow.getAttribute('aria-controls'));
      if (!track) return;
      const dir = arrow.hasAttribute('data-rs-next') ? 1 : -1;
      track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: REDUCED ? 'auto' : 'smooth' });
    }
  });

  window.MSTrust = {
    init(opts = {}) {
      if (opts.content) content = opts.content;
      if (opts.imgUrl) imgUrl = opts.imgUrl;
    },
    hasReviews,
    newest,
    forTour,
    ratingChip,
    reviewStrip,
    ratingSummary,
    reviewCard,
    videoCard,
    initWistiaLazyLoad,
    visibleImages,
    photoMosaic,
    allPhotosOverlay,
    enhance,
  };
})();
