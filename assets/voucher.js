/* ==========================================================================
   assets/voucher.js — Christmas voucher promo (homepage + tour pages).

   Placements (all open the same Christmas voucher form, except the hero
   ticket, which only scrolls down to the band — the form opens from there):
     • hero ticket          #voucher-hero-slot           (homepage → the gift-voucher page)
     • tour hero ticket     [data-voucher-hero]          (tour pages, below lg → form, peak preselected)
     • inline band          #vianocne-poukazy            (homepage, after reviews)
     • tour callout         [data-voucher-callout]       (tour pages, under Cenník)
     • booking-card ticket  [data-voucher-sidebar]       (tour pages, desktop card)
     • exit-intent popup    desktop only (mouse leaves through the top edge)
     • slide-in card        touch devices, at ~20 % scroll depth
   Interrupting placements (popup / card) show at most once per visit and once
   per `snoozeDays`, never after a voucher was ordered, never over another
   overlay. Everything is off outside voucherPromo.startsAt…endsAt.

   Look: "Alpine Christmas" — the Mountain Safari peak (logo mark) dressed as a
   Christmas tree: gold star on the summit, the logo's trail lit like a garland.
   Vouchers are drawn as tickets (perforation + notches) and as a gift card
   tied with a ribbon; red surfaces carry a faint line-art Christmas pattern.

   Vouchers are for a specific peak and group size at the published price —
   there is deliberately no free-amount option.

   Submissions go to the same Apps Script as bookings, tagged `typ: "poukaz"`,
   which the script routes to its own tab ("Poukazy - M.Safari", same columns as
   the leads tab) in the leads spreadsheet. On success the visitor goes to the
   existing thank-you page (client's call, 3 Dec) as
   thank-you.html?name=…&typ=poukaz — GTM-W7JLM2W4 fires the Google Ads lead
   conversion on that URL, so vouchers are tracked in Ads with no conversion
   code here (never add one: it would double-count). No `tour` param on
   purpose: the page would then say "your booking for … was received".
   `typ=poukaz` lets GTM split vouchers into their own conversion later.
   GA4 events: voucher_promo_view / _click / _dismiss, voucher_lead.

   Loaded AFTER main.js / tour.js (needs window.MSOverlay); its DOMContentLoaded
   handler therefore runs after the page has rendered its slots.
   QA: ?promoNow=2026-12-30 simulates another date; devMode or
   backendReady:false simulates submits (?mockSubmit=error forces a failure).
   ========================================================================== */
(function () {
  const content = window.MS_CONTENT || {};
  const cfg = content.voucherPromo;
  if (!cfg || !cfg.enabled) return;

  const params = new URLSearchParams(window.location.search);
  const now = params.get('promoNow') ? Date.parse(params.get('promoNow')) : Date.now();
  const startsAt = cfg.startsAt ? Date.parse(cfg.startsAt) : -Infinity;
  const endsAt = cfg.endsAt ? Date.parse(cfg.endsAt) : Infinity;
  // Christmas season = the promo window. Homepage / tour placements exist only
  // inside it; the dedicated gift page (/darcekovy-poukaz.html, MS_PAGE
  // 'poukaz') sells vouchers all year and only drops the Christmas look.
  const seasonal = now >= startsAt && now <= endsAt;
  const onGiftPage = window.MS_PAGE === 'poukaz';
  if (!seasonal && !onGiftPage) return;
  const page = content.voucherPage || {};
  const yearRound = (!seasonal && page.yearRound) || {};
  const eyebrow = yearRound.eyebrow || cfg.eyebrow;

  const DAY = 86400000;
  const STORE_KEY = 'ms_voucher_promo_v1';
  const SESSION_KEY = 'ms_voucher_promo_interrupted';
  const f = cfg.form;
  const art = cfg.art || {};

  /* ----- helpers ----- */
  function esc(str) {
    if (str == null) return '';
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function readStore() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; } }
  function writeStore(patch) { try { localStorage.setItem(STORE_KEY, JSON.stringify(Object.assign(readStore(), patch))); } catch (e) { /* private mode */ } }
  function interruptedThisVisit() { try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) { return false; } }
  function markInterrupted() {
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) { /* ignore */ }
    writeStore({ lastInterrupt: Date.now() });
  }
  function overlayOpen() {
    if (window.MSOverlay && window.MSOverlay.isOpen()) return true;
    const menu = document.getElementById('mobile-menu');
    return !!(menu && !menu.hidden);
  }
  function canInterrupt() {
    const st = readStore();
    if (st.done) return false;
    if (st.lastInterrupt && Date.now() - st.lastInterrupt < (cfg.snoozeDays || 3) * DAY) return false;
    return !interruptedThisVisit() && !overlayOpen();
  }
  function track(name, extra) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, extra || {}); } catch (e) { /* ignore */ }
  }

  /* ======================================================================
     ARTWORK — inline SVG, generated once per placement (ids stay unique).
     ====================================================================== */
  let uid = 0;
  const n1 = (v) => (Math.round(v * 10) / 10).toString();

  // Logo mark, redrawn from brand_assets/logo.webp in a 120×100 box:
  // two peaks + the S-shaped trail cut through the right face.
  const MOUNTAIN = 'M6 95.6L42.4 41.6L48.3 53L66.2 24L114 95.6Z';
  const TRAIL = 'M78.9 43.2C70.4 47.7 67.2 57.2 72.4 64.7C76.9 71.2 83.4 77.7 82.8 95.6';
  const TRAIL_BEZ = [[[78.9, 43.2], [70.4, 47.7], [67.2, 57.2], [72.4, 64.7]], [[72.4, 64.7], [76.9, 71.2], [83.4, 77.7], [82.8, 95.6]]];
  const SHADE = 'M66.2 24L114 95.6L86 95.6L79 66L73 50Z';

  function starPath(cx, cy, R, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r : R;
      d += `${i ? 'L' : 'M'}${n1(cx + rad * Math.cos(a))} ${n1(cy + rad * Math.sin(a))}`;
    }
    return `${d}Z`;
  }
  const SUMMIT_STAR = starPath(66.2, 11.5, 9, 3.8);
  const ICON_STAR = starPath(66.2, 11, 11.5, 4.9); // chunkier star for ~24px icons

  function bez(p, t) {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  }
  // Points spaced along the trail — the "garland" lights.
  function trailLights() {
    const out = [];
    TRAIL_BEZ.forEach((seg, si) => {
      for (let i = 0; i < 5; i++) out.push(bez(seg, (si === 0 ? 0.12 : 0.1) + i * 0.2));
    });
    return out.filter(([, y]) => y < 92);
  }

  function trailMask(id) {
    return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="100"><rect width="120" height="100" fill="#fff"/><path d="${TRAIL}" fill="none" stroke="#000" stroke-width="7.4" stroke-linecap="round"/></mask>`;
  }

  // Small gold mark (ticket stubs, callout, card). Colour = currentColor.
  function markIcon(cls) {
    const id = `xmk${++uid}`;
    return `<svg class="${cls || ''}" viewBox="4 -1 112 98" aria-hidden="true" focusable="false"><defs>${trailMask(id)}</defs><path d="${MOUNTAIN}" fill="currentColor" mask="url(#${id})"/><path d="${ICON_STAR}" fill="currentColor"/></svg>`;
  }

  // Modal head: the peak as a Christmas tree under a glowing summit star,
  // lit trail, ridges behind, a few snowy firs at its foot.
  function fir(x, base, h, fill) {
    const w = h * 0.42;
    return `<path d="M${n1(x)} ${n1(base - h)}L${n1(x + w * 0.62)} ${n1(base - h * 0.48)}L${n1(x + w * 0.32)} ${n1(base - h * 0.48)}L${n1(x + w)} ${n1(base)}L${n1(x - w)} ${n1(base)}L${n1(x - w * 0.32)} ${n1(base - h * 0.48)}L${n1(x - w * 0.62)} ${n1(base - h * 0.48)}Z" fill="${fill}"/>`;
  }
  function sceneSvg() {
    const id = `xsc${++uid}`;
    const s = 1.18;
    const tx = 200 - 60 * s;
    const ty = 152 - 95.6 * s;
    const lights = trailLights().map(([x, y], i) => `
        <circle cx="${n1(x)}" cy="${n1(y)}" r="4.6" fill="url(#${id}l)" class="xmas-twinkle" style="--i:${i}"/>
        <circle cx="${n1(x)}" cy="${n1(y)}" r="1.35" fill="${i % 3 === 1 ? '#FFFFFF' : '#FFE7A8'}"/>`).join('');
    return `
    <svg class="xmas-scene" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="${id}g"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".85"/><stop offset=".32" stop-color="#F2C462" stop-opacity=".32"/><stop offset="1" stop-color="#F2C462" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}l"><stop offset="0" stop-color="#FFF1C9" stop-opacity=".95"/><stop offset="1" stop-color="#FFD877" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE6B0"/><stop offset=".5" stop-color="#E2B357"/><stop offset="1" stop-color="#C38F3A"/></linearGradient>
        ${trailMask(`${id}m`)}
      </defs>
      <path d="M0 132L34 104L58 116L96 82L128 108L150 96L170 112L230 110L262 88L292 106L330 78L366 104L400 92V170H0Z" fill="#4A0B11" opacity=".38"/>
      <path d="M0 146L46 126L84 138L120 122L160 140L248 138L292 124L336 138L372 126L400 134V170H0Z" fill="#3F0A0F" opacity=".42"/>
      <circle cx="200" cy="${n1(ty + 11.5 * s)}" r="34" fill="url(#${id}g)" class="xmas-star-glow"/>
      <g transform="translate(${n1(tx)} ${n1(ty)}) scale(${s})">
        <path d="${MOUNTAIN}" fill="#FBF6EC" mask="url(#${id}m)"/>
        <path d="${SHADE}" fill="#E4D5BA" opacity=".55" mask="url(#${id}m)"/>
        ${lights}
        <path d="${SUMMIT_STAR}" fill="url(#${id}s)" stroke="#B9862F" stroke-width=".6" stroke-linejoin="round"/>
      </g>
      ${fir(62, 150, 30, '#17402C')}${fir(84, 152, 22, '#1D4A35')}${fir(44, 153, 18, '#1D4A35')}
      ${fir(330, 151, 26, '#17402C')}${fir(352, 153, 18, '#1D4A35')}
    </svg>`;
  }

  // Satin bow for the gift card.
  const BOW = `
    <svg class="xmas-gift__bow" viewBox="-40 -22 80 70" aria-hidden="true" focusable="false">
      <path d="M-3 3C-8 15 -12 27 -17 40L-10 36.5L-6 44C-2.5 30 -0.8 17 1 4Z" fill="#8C1820"/>
      <path d="M3 3C7 15 10.5 28 13.5 41L7.8 37L3 44C1.6 30 0.8 17 -1 4Z" fill="#7A141C"/>
      <path d="M-2 -1C-10 -16 -35 -20 -36 -5C-37 8 -16 9 -2 2Z" fill="#B3202A"/>
      <path d="M2 -1C10 -16 35 -20 36 -5C37 8 16 9 2 2Z" fill="#A51E27"/>
      <path d="M-3 0C-13 -6 -25 -6 -31 -2C-23 0 -13 2 -3 2Z" fill="#6E1018" opacity=".55"/>
      <path d="M3 0C13 -6 25 -6 31 -2C23 0 13 2 3 2Z" fill="#6E1018" opacity=".5"/>
      <path d="M-8 -9C-15 -14 -26 -15 -30 -9" fill="none" stroke="#E05A62" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
      <path d="M8 -9C15 -14 26 -15 30 -9" fill="none" stroke="#D84A52" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
      <rect x="-5.5" y="-6" width="11" height="11" rx="3.2" fill="#C42F38"/>
      <rect x="-3.5" y="-4.4" width="4" height="2.4" rx="1.2" fill="#E8727A" opacity=".7"/>
    </svg>`;

  // Fir sprig with berries, tucked under the gift card.
  function sprigSvg() {
    const stem = (p, t) => {
      const u = 1 - t;
      return [
        u * u * p[0][0] + 2 * u * t * p[1][0] + t * t * p[2][0],
        u * u * p[0][1] + 2 * u * t * p[1][1] + t * t * p[2][1],
        Math.atan2(2 * u * (p[1][1] - p[0][1]) + 2 * t * (p[2][1] - p[1][1]), 2 * u * (p[1][0] - p[0][0]) + 2 * t * (p[2][0] - p[1][0])),
      ];
    };
    const branch = (p, count, len0, len1) => {
      let dark = '';
      let light = '';
      for (let i = 0; i < count; i++) {
        const t = 0.05 + (i / count) * 0.95;
        const [x, y, a] = stem(p, t);
        const len = len0 + (len1 - len0) * t;
        [-1, 1].forEach((side, k) => {
          const ang = a + side * 0.92;
          const seg = `M${n1(x)} ${n1(y)}l${n1(Math.cos(ang) * len)} ${n1(Math.sin(ang) * len)}`;
          if ((i + k) % 2) dark += seg; else light += seg;
        });
      }
      return `<path d="M${p[0][0]} ${p[0][1]}Q${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]}" fill="none" stroke="#5B3A22" stroke-width="1.6" stroke-linecap="round"/>` +
        `<path d="${dark}" fill="none" stroke="#17402C" stroke-width="2.1" stroke-linecap="round"/>` +
        `<path d="${light}" fill="none" stroke="#2F6B4B" stroke-width="2.1" stroke-linecap="round"/>`;
    };
    return `
    <svg class="xmas-gift__sprig" viewBox="0 0 140 80" aria-hidden="true" focusable="false">
      ${branch([[10, 64], [62, 56], [128, 18]], 22, 13, 8)}
      ${branch([[44, 58], [70, 66], [104, 70]], 11, 10, 7)}
      <g>
        <circle cx="40" cy="58" r="4.4" fill="#B3202A"/><circle cx="48.5" cy="62" r="4" fill="#C42F38"/><circle cx="43" cy="66" r="3.8" fill="#A51E27"/>
        <circle cx="38.8" cy="56.6" r="1.2" fill="#fff" opacity=".7"/><circle cx="47.3" cy="60.7" r="1.1" fill="#fff" opacity=".6"/><circle cx="41.9" cy="64.8" r="1" fill="#fff" opacity=".55"/>
      </g>
    </svg>`;
  }

  // The gift itself: a voucher card tied with a satin ribbon, on a pine
  // envelope, a fir sprig tucked underneath. Labels come from voucherPromo.art.
  function giftHtml() {
    const id = `xgf${++uid}`;
    return `
      <div class="xmas-gift" aria-hidden="true">
        <div class="xmas-gift__envelope"></div>
        <div class="xmas-gift__card">
          <div class="xmas-gift__frame">
            <p class="xmas-gift__brand">${markIcon('xmas-gift__mark')}<span>${esc(art.brand)}</span></p>
            <p class="xmas-gift__title">${esc(art.title)}</p>
            <p class="xmas-gift__line">${esc(art.line)}</p>
            <p class="xmas-gift__for"><span>${esc(art.forLabel)}</span><i></i></p>
          </div>
          <svg class="xmas-gift__peak" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
            <defs>${trailMask(`${id}m`)}<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DA9A"/><stop offset=".45" stop-color="#D3A04B"/><stop offset=".7" stop-color="#EFCF86"/><stop offset="1" stop-color="#B98532"/></linearGradient></defs>
            <path d="${MOUNTAIN}" fill="url(#${id}f)" mask="url(#${id}m)" opacity=".9"/>
            <path d="${SUMMIT_STAR}" fill="url(#${id}f)"/>
          </svg>
          <span class="xmas-gift__ribbon"></span>
          ${BOW}
        </div>
        ${sprigSvg()}
      </div>`;
  }

  const GIFT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="8" width="17" height="4.2" rx="1"/><path d="M5 12.2v7.3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.3"/><path d="M12 8v12.5"/><path d="M12 8c-1.6-3.6-5.6-4.1-5.6-1.6C6.4 7.9 9.9 8 12 8Zm0 0c1.6-3.6 5.6-4.1 5.6-1.6C17.6 7.9 14.1 8 12 8Z"/></svg>';
  const ARROW = '<svg aria-hidden="true"><use href="#icon-arrow-right"/></svg>';
  const CLOSE = '<svg aria-hidden="true"><use href="#icon-close"/></svg>';
  const SPARK = '<svg class="xmas-spark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C8.6 4.6 11.4 7.4 16 8C11.4 8.6 8.6 11.4 8 16C7.4 11.4 4.6 8.6 0 8C4.6 7.4 7.4 4.6 8 0Z" fill="currentColor"/></svg>';

  function snowHtml(count) {
    let html = '<div class="xmas-snow" aria-hidden="true">';
    for (let i = 0; i < count; i++) {
      const left = (i * 37 + 11) % 100;
      const size = 2 + (i % 4);
      const dur = 7 + (i % 5) * 1.6;
      const delay = -((i * 1.7) % dur);
      const drift = ((i % 3) - 1) * 16;
      html += `<i style="left:${left}%;--s:${size}px;--d:${dur.toFixed(1)}s;--delay:${delay.toFixed(1)}s;--drift:${drift}px"></i>`;
    }
    return `${html}</div>`;
  }

  // "Ako to funguje →" — from the homepage band / tour callouts to the gift page.
  function pageLink(where) {
    if (!cfg.pageUrl || !cfg.pageLinkLabel) return '';
    return `<a class="xmas-pagelink" href="${esc(cfg.pageUrl)}" data-xmas-page="${esc(where)}"><span>${esc(cfg.pageLinkLabel)}</span>${ARROW}</a>`;
  }

  /* ----- inline placements ----- */
  // Homepage hero (#voucher-hero-slot) + tour-page heroes ([data-voucher-hero],
  // phones/tablets only — see voucher.css).
  function renderHeroTicket() {
    document.querySelectorAll('#voucher-hero-slot, [data-voucher-hero]').forEach((slot) => {
      const tourId = slot.getAttribute('data-tour-id');
      const inner = (down) => `
        <span class="xmas-ticket__paper">
          <span class="xmas-ticket__stub">${markIcon('xmas-ticket__mark')}</span>
          <span class="xmas-ticket__text">
            <span class="xmas-ticket__kicker">${esc(eyebrow)}</span>
            <span class="xmas-ticket__label">${esc(cfg.heroPill.label)}</span>
          </span>
          <span class="xmas-ticket__arrow${down ? ' xmas-ticket__arrow--down' : ''}">${ARROW}</span>
        </span>`;
      // Tour pages: opens the voucher form with this peak already picked (client, 14 Dec).
      if (tourId) {
        slot.innerHTML = `<button type="button" class="xmas-ticket" data-xmas-open="${esc(slot.getAttribute('data-voucher-hero') || 'tour_hero')}" data-tour-id="${esc(tourId)}">${inner(false)}</button>`;
        return;
      }
      // Homepage: a link, not a form opener — straight to the gift-voucher page
      // (client, 13 Dec); without a page URL it falls back to the band further down.
      const toPage = !!cfg.pageUrl;
      slot.innerHTML = `<a class="xmas-ticket" href="${esc(toPage ? cfg.pageUrl : '#vianocne-poukazy')}" ${toPage ? 'data-xmas-page="hero"' : 'data-xmas-scroll="hero"'}>${inner(!toPage)}</a>`;
    });
  }

  function renderBand() {
    const band = document.getElementById('vianocne-poukazy');
    if (!band) return;
    const b = cfg.band;
    band.classList.add('xmas-surface');
    band.setAttribute('aria-labelledby', 'xmas-band-heading');
    band.innerHTML = `
      ${snowHtml(22)}
      <div class="xmas-band__inner max-w-6xl mx-auto px-6 lg:px-10 reveal">
        <div class="xmas-band__copy">
          <p class="xmas-kicker">${SPARK}<span>${esc(eyebrow)}</span></p>
          <h2 id="xmas-band-heading" class="xmas-band__heading">${esc(b.heading)}</h2>
          <p class="xmas-band__body">${esc(b.body)}</p>
          ${b.points && b.points.length ? `<ul class="xmas-points">${b.points.map((p) => `<li>${SPARK}<span>${esc(p)}</span></li>`).join('')}</ul>` : ''}
          <div class="xmas-band__cta">
            <button type="button" class="xmas-btn xmas-btn--paper" data-xmas-open="band">
              ${GIFT_ICON}<span>${esc(b.ctaLabel)}</span>
            </button>
            ${pageLink('band')}
          </div>
        </div>
        <div class="xmas-band__art">${giftHtml()}</div>
      </div>`;
    band.hidden = false;
    // The band was rendered after main.js wired the reveal observer.
    const inner = band.querySelector('.reveal');
    if (inner) requestAnimationFrame(() => observeOnce(band, () => inner.classList.add('is-visible')));
    observeOnce(band, () => track('voucher_promo_view', { placement: 'band' }));
  }

  function renderCallouts() {
    document.querySelectorAll('[data-voucher-callout]').forEach((slot) => {
      const tourId = slot.getAttribute('data-tour-id') || '';
      const tour = (content.tours || []).find((t) => t.id === tourId);
      const c = cfg.tourCallout;
      slot.innerHTML = `
        <div class="xmas-callout">
          <div class="xmas-callout__paper xmas-surface">
            <span class="xmas-callout__stub">${markIcon('xmas-callout__mark')}</span>
            <div class="xmas-callout__text">
              <p class="xmas-kicker xmas-kicker--sm">${esc(eyebrow)}</p>
              <p class="xmas-callout__heading">${esc(c.heading)}</p>
              <p class="xmas-callout__body">${esc(String(c.body || '').replace('{tour}', tour ? tour.name : ''))}</p>
            </div>
            <div class="xmas-callout__actions">
              <button type="button" class="xmas-btn xmas-btn--paper xmas-btn--sm" data-xmas-open="tour_callout" data-tour-id="${esc(tourId)}">${GIFT_ICON}<span>${esc(c.ctaLabel)}</span></button>
              ${pageLink('tour_callout')}
            </div>
          </div>
        </div>`;
      observeOnce(slot, () => track('voucher_promo_view', { placement: 'tour_callout' }));
    });
  }

  // Desktop booking card: a full-width gift ticket under "Rezervovať výstup",
  // preselecting this tour in the voucher form.
  function renderSidebarTickets() {
    const label = cfg.sidebarCta && cfg.sidebarCta.label;
    if (!label) return;
    document.querySelectorAll('[data-voucher-sidebar]').forEach((slot) => {
      const tourId = slot.getAttribute('data-tour-id') || '';
      slot.innerHTML = `
        <button type="button" class="xmas-ticket xmas-ticket--block" data-xmas-open="sidebar" data-tour-id="${esc(tourId)}">
          <span class="xmas-ticket__paper xmas-surface">
            <span class="xmas-ticket__stub">${markIcon('xmas-ticket__mark')}</span>
            <span class="xmas-ticket__text">
              <span class="xmas-ticket__kicker">${esc(eyebrow)}</span>
              <span class="xmas-ticket__label">${esc(label)}</span>
            </span>
            <span class="xmas-ticket__arrow">${ARROW}</span>
          </span>
        </button>`;
      observeOnce(slot, () => track('voucher_promo_view', { placement: 'sidebar' }));
    });
  }

  function observeOnce(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); fn(); }
    }, { threshold: 0.25 });
    io.observe(el);
  }

  /* ----- modal ----- */
  let backdrop = null;
  let panel = null;
  let placement = '';
  let leaving = false; // set once a submit succeeded and the page is redirecting

  function voucherOptions() {
    const tours = (content.tours || []).filter((t) => t.showOnLp);
    return `<option value="" disabled selected>${esc(f.fields.voucher.placeholderOption)}</option>` +
      tours.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
  }
  function maxGroupFor(tourId) {
    const tour = (content.tours || []).find((t) => t.id === tourId);
    if (!tour) return 3;
    const n = parseInt(String(tour.guideRatio || '').split(':')[0], 10);
    return (n >= 1 && n <= 6) ? n : 3;
  }
  const tourById = (id) => (content.tours || []).find((t) => t.id === id);
  // Each option carries the voucher price for that group ("2 osoby · 450 €"),
  // so nobody has to leave the form to look it up on the tour page.
  function peopleOptions(tourId) {
    const labels = (content.modal && content.modal.fields.people.optionLabels) || { one: '1', few: '{n}' };
    const tour = tourById(tourId);
    let html = `<option value="" disabled selected>${esc(f.fields.people.placeholderOption)}</option>`;
    for (let n = 1; n <= maxGroupFor(tourId); n++) {
      const price = priceFor(tour, n);
      const label = n === 1 ? labels.one : labels.few.replace('{n}', String(n));
      html += `<option value="${n}">${esc(price ? `${label} · ${price} €` : label)}</option>`;
    }
    return html;
  }
  // Price box under the two selects: a range once a tour is picked, the exact
  // voucher price once the group size is too.
  function updatePrice() {
    const box = backdrop.querySelector('[data-xmas-price]');
    const T = f.price;
    if (!box || !T) return;
    const tour = tourById(backdrop.querySelector('[name="voucher"]').value);
    const n = Number(backdrop.querySelector('[name="people"]').value) || 0;
    const who = (k) => (k === 1 ? T.people.one : T.people.few.replace('{n}', String(k)));
    if (!tour) { box.hidden = true; return; }
    const priced = [];
    for (let k = 1; k <= maxGroupFor(tour.id); k++) { const p = priceFor(tour, k); if (p) priced.push([k, p]); }
    let main = '', note = '';
    if (n) {
      const p = priceFor(tour, n);
      if (p) { main = T.total.replace('{price}', p); note = T.totalNote.replace('{people}', who(n)); }
      else note = T.onRequest.replace('{people}', who(n));
    } else if (priced.length === 1) {
      main = T.only.replace('{price}', priced[0][1]); note = T.onlyNote.replace('{people}', who(priced[0][0]));
    } else if (priced.length > 1) {
      const all = priced.map(([, p]) => p);
      const lo = Math.min(...all), hi = Math.max(...all);
      // Same total whatever the group size (Ortler: 1000 € for 1 or 2) — no "1000 – 1000 €".
      if (lo === hi && T.sameNote) { main = T.only.replace('{price}', lo); note = T.sameNote.replace('{people}', who(priced[priced.length - 1][0])); }
      else { main = T.range.replace('{min}', lo).replace('{max}', hi); note = T.rangeNote; }
    }
    if (!main && !note) { box.hidden = true; return; }
    box.classList.toggle('is-exact', Boolean(n && main));
    box.innerHTML = `<span class="xmas-price__label">${esc(T.label)}</span>` +
      (main ? `<span class="xmas-price__value">${esc(main)}</span>` : '') +
      (note ? `<span class="xmas-price__note">${esc(note)}</span>` : '');
    box.hidden = false;
  }

  function field(name, type, extra = '') {
    const fl = f.fields[name];
    const id = `xmas-field-${name}`;
    const control = type === 'textarea'
      ? `<textarea id="${id}" name="${name}" rows="3" class="xmas-input field-input" placeholder="${esc(fl.placeholder || '')}" data-clarity-mask="true"></textarea>`
      : `<input id="${id}" name="${name}" type="${type}" class="xmas-input field-input" placeholder="${esc(fl.placeholder || '')}" data-clarity-mask="true" ${extra} />`;
    return `
      <div class="xmas-field" data-field="${name}">
        <label for="${id}">${esc(fl.label)}${extra.includes('required') ? ' <span class="required-mark">*</span>' : ''}</label>
        ${control}
        <p class="field-error" data-error-for="${name}" hidden></p>
      </div>`;
  }

  function buildModal() {
    if (backdrop) return;
    const p = cfg.popup;
    backdrop = document.createElement('div');
    backdrop.className = 'xmas-backdrop';
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="xmas-modal" role="dialog" aria-modal="true" aria-labelledby="xmas-title-pitch">
        <div class="xmas-modal__head xmas-surface${seasonal ? '' : ' xmas-surface--evergreen'}">
          ${seasonal ? snowHtml(16) : ''}
          ${sceneSvg()}
          <svg class="xmas-ground" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 22Q60 10 130 17T260 14T400 18V40H0Z" fill="#E9DFCB" opacity=".7"/><path d="M0 26Q100 14 200 23T400 20V40H0Z" fill="#FBF6EC"/></svg>
          <button type="button" class="xmas-close" data-xmas-close aria-label="${esc(cfg.closeLabel)}">${CLOSE}</button>
        </div>

        <div class="xmas-modal__body" data-view="pitch">
          <p class="xmas-kicker xmas-kicker--ink">${SPARK}<span>${esc(eyebrow)}</span></p>
          <h2 id="xmas-title-pitch" class="xmas-modal__title">${esc(p.heading)}</h2>
          <p class="xmas-modal__text">${esc(p.body)}</p>
          <div class="xmas-modal__actions">
            <button type="button" class="xmas-btn xmas-btn--red xmas-btn--block" data-xmas-to-form>${GIFT_ICON}<span>${esc(p.ctaLabel)}</span></button>
            <button type="button" class="xmas-link" data-xmas-close>${esc(p.dismissLabel)}</button>
          </div>
        </div>

        <div class="xmas-modal__body" data-view="form" hidden>
          <p class="xmas-kicker xmas-kicker--ink">${SPARK}<span>${esc(eyebrow)}</span></p>
          <h2 id="xmas-title-form" class="xmas-modal__title">${esc(yearRound.formTitle || f.title)}</h2>
          <p class="xmas-modal__text">${esc(f.intro)}</p>
          <form class="xmas-form" novalidate>
            ${field('name', 'text', 'required autocomplete="name"')}
            <div class="xmas-form__row xmas-form__row--2">
              ${field('email', 'email', 'required autocomplete="email"')}
              ${field('phone', 'tel', 'required autocomplete="tel"')}
            </div>
            <div class="xmas-form__row xmas-form__row--2">
              <div class="xmas-field" data-field="voucher">
                <label for="xmas-field-voucher">${esc(f.fields.voucher.label)} <span class="required-mark">*</span></label>
                <select id="xmas-field-voucher" name="voucher" class="xmas-input field-input" required>${voucherOptions()}</select>
                <p class="field-error" data-error-for="voucher" hidden></p>
              </div>
              <div class="xmas-field" data-field="people">
                <label for="xmas-field-people">${esc(f.fields.people.label)} <span class="required-mark">*</span></label>
                <select id="xmas-field-people" name="people" class="xmas-input field-input" required>${peopleOptions('')}</select>
                <p class="field-error" data-error-for="people" hidden></p>
              </div>
            </div>
            <p class="xmas-price" data-xmas-price aria-live="polite" hidden></p>
            ${field('recipient', 'text')}
            ${field('message', 'textarea')}
            <p class="xmas-form__banner" data-xmas-banner role="alert" aria-live="polite" hidden></p>
            <div class="xmas-form__foot">
              <button type="submit" class="xmas-btn xmas-btn--red xmas-btn--block" data-xmas-submit>
                <span data-xmas-submit-label>${esc(f.submitLabel)}</span>
                <span class="spinner" data-xmas-spinner hidden></span>
              </button>
            </div>
          </form>
        </div>
      </div>`;
    document.body.appendChild(backdrop);
    panel = backdrop.querySelector('.xmas-modal');

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('[data-xmas-close]')) { window.MSOverlay.closeTop(); return; }
      if (e.target.closest('[data-xmas-to-form]')) {
        track('voucher_promo_click', { placement });
        showView('form');
        backdrop.querySelector('#xmas-field-name').focus();
      }
    });
    const form = backdrop.querySelector('form');
    const voucherSel = form.querySelector('[name="voucher"]');
    voucherSel.addEventListener('change', () => { syncPeople(voucherSel.value, true); updatePrice(); });
    form.querySelector('[name="people"]').addEventListener('change', updatePrice);
    form.addEventListener('submit', onSubmit);
  }

  // Group size is capped by the chosen tour's guide ratio (Gerlach 1:3, …).
  function syncPeople(voucher, keep) {
    const sel = backdrop.querySelector('[name="people"]');
    const prev = sel.value;
    sel.innerHTML = peopleOptions(voucher);
    if (keep && prev && Number(prev) <= maxGroupFor(voucher)) sel.value = prev;
  }

  function showView(view) {
    backdrop.querySelectorAll('[data-view]').forEach((el) => { el.hidden = el.getAttribute('data-view') !== view; });
    panel.classList.toggle('is-form', view !== 'pitch');
    panel.setAttribute('aria-labelledby', `xmas-title-${view}`);
    panel.scrollTop = 0;
  }

  function resetForm(tourId) {
    const form = backdrop.querySelector('form');
    form.reset();
    form.querySelectorAll('.field-error').forEach((el) => { el.hidden = true; el.textContent = ''; });
    form.querySelectorAll('.field-input').forEach((el) => el.classList.remove('is-invalid'));
    backdrop.querySelector('[data-xmas-banner]').hidden = true;
    const sel = form.querySelector('[name="voucher"]');
    sel.selectedIndex = 0;
    if (tourId && sel.querySelector(`option[value="${CSS.escape(tourId)}"]`)) sel.value = tourId;
    syncPeople(sel.value);
    updatePrice();
    setLoading(false);
  }

  function openModal(view, opts = {}) {
    buildModal();
    placement = opts.placement || '';
    resetForm(opts.tourId);
    showView(view);
    if (!interruptedThisVisit()) { try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) { /* ignore */ } }
    const focus = view === 'form' ? backdrop.querySelector('#xmas-field-name') : backdrop.querySelector('[data-view]:not([hidden]) .xmas-btn');
    window.MSOverlay.open({
      backdrop,
      panel,
      initialFocus: focus,
      onClose: () => { if (!leaving) track('voucher_promo_dismiss', { placement }); },
    });
  }

  /* ----- submit ----- */
  // Where the order came from, readable in the owner e-mail and the sheet.
  const SOURCE_LABELS = {
    band: 'Homepage — vianočný pás', hero: 'Homepage — hero', tour_callout: 'Stránka túry — pod cenníkom',
    sidebar: 'Stránka túry — rezervačný panel', tour_hero: 'Stránka túry — hero (mobil)', exit_intent: 'Vyskakovacie okno (počítač)', slide_in: 'Vysúvacia karta (mobil)',
  };
  function sourceLabel(where) {
    if (/^landing/.test(where || '')) return 'Stránka Darčekový poukaz';
    return SOURCE_LABELS[where] || where || '';
  }
  // Published price for a group size: the tour's price row whose label names
  // that many people ("2 osoby", "Dvojdňový výstup, 2 osoby"). Per-day rows → none.
  function priceFor(tour, people) {
    if (!tour || !people) return null;
    const row = (tour.pricingDetail || []).find((r) => {
      const m = /(\d+)\s*os[oóô]b/i.exec(r.label || '');
      return m && Number(m[1]) === people;
    });
    if (!row || typeof row.price !== 'number') return null;
    // Alpine rows quote a per-person price ("€/os. (spolu 1900 €)"); the
    // conversion value must be the whole voucher, so scale it by the group.
    return /^€\s*\/\s*os\./.test(row.unit || '') ? row.price * people : row.price;
  }

  function setError(name, msg) {
    const form = backdrop.querySelector('form');
    const input = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-error-for="${name}"]`);
    if (!input || !err) return;
    input.classList.toggle('is-invalid', !!msg);
    err.textContent = msg || '';
    err.hidden = !msg;
  }

  function setLoading(on) {
    const btn = backdrop.querySelector('[data-xmas-submit]');
    btn.disabled = on;
    backdrop.querySelector('[data-xmas-submit-label]').textContent = on ? f.submitLoadingLabel : f.submitLabel;
    backdrop.querySelector('[data-xmas-spinner]').hidden = !on;
  }

  async function send(payload) {
    if (content.devMode || !cfg.backendReady) {
      console.log('[MS voucher] simulated submit (devMode / backendReady:false)', payload);
      await new Promise((r) => setTimeout(r, 700));
      if (params.get('mockSubmit') === 'error') throw new Error('mock error');
      return { result: 'success' };
    }
    const res = await fetch(content.appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (json.result !== 'success') throw new Error(json.error || 'unknown error');
    return json;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const d = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      voucher: String(fd.get('voucher') || ''),
      people: String(fd.get('people') || ''),
      recipient: String(fd.get('recipient') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };
    const errors = (content.modal && content.modal.errors) || {};
    const checks = {
      name: d.name ? '' : errors.required,
      email: !d.email ? errors.required : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ? errors.invalidEmail : ''),
      phone: !d.phone ? errors.required : (!/^[+\d][\d\s()-]{6,}$/.test(d.phone) ? errors.invalidPhone : ''),
      voucher: d.voucher ? '' : errors.required,
      people: d.people ? '' : errors.required,
    };
    let first = null;
    Object.entries(checks).forEach(([k, msg]) => { setError(k, msg); if (msg && !first) first = k; });
    if (first) { form.querySelector(`[name="${first}"]`).focus(); return; }

    const tour = (content.tours || []).find((t) => t.id === d.voucher);
    const voucherLabel = tour ? tour.name : d.voucher;
    const payload = {
      typ: 'poukaz',
      meno: d.name,
      telefon: d.phone,
      email: d.email,
      poukaz: voucherLabel,
      pocetOsob: d.people,
      preKoho: d.recipient,
      sprava: d.message,
      jazyk: (content.meta && content.meta.lang) || 'sk',
      zdroj: sourceLabel(placement),
    };

    const banner = backdrop.querySelector('[data-xmas-banner]');
    banner.hidden = true;
    setLoading(true);
    try {
      await send(payload);
      leaving = true;
      writeStore({ done: true });
      track('voucher_lead', { placement, voucher: voucherLabel, transport_type: 'beacon' });
      // Same thank-you page as bookings: GTM counts the Ads conversion there.
      const prefix = (content.meta && content.meta.lang) === 'pl' ? '/pl' : '';
      // vystup / osoby feed the thank-you wording; hodnota (EUR, the published
      // price for that group size) is read by GTM as the conversion value.
      const qs = new URLSearchParams({ name: d.name, typ: 'poukaz', vystup: voucherLabel, osoby: d.people });
      const value = priceFor(tour, Number(d.people));
      if (value) qs.set('hodnota', String(value));
      window.location.href = `${prefix}/thank-you.html?${qs.toString()}`;
      return; // keep the button in its loading state while the page changes
    } catch (err) {
      banner.textContent = f.errorMessage;
      banner.hidden = false;
    }
    setLoading(false);
  }

  /* ----- slide-in card (touch devices) ----- */
  let card = null;
  function showCard() {
    if (card) return;
    const s = cfg.slideIn;
    card = document.createElement('div');
    card.className = 'xmas-card';
    card.setAttribute('role', 'complementary');
    card.setAttribute('aria-label', s.heading);
    card.innerHTML = `
      <div class="xmas-card__paper xmas-surface">
        <button type="button" class="xmas-card__main" data-xmas-open="slide_in">
          <span class="xmas-card__stub">${markIcon('xmas-card__mark')}</span>
          <span class="xmas-card__text">
            <span class="xmas-card__heading">${esc(s.heading)}</span>
            <span class="xmas-card__body">${esc(s.body)}</span>
          </span>
          <span class="xmas-card__cta">${esc(s.ctaLabel)}</span>
        </button>
        <button type="button" class="xmas-close" data-xmas-card-close aria-label="${esc(cfg.closeLabel)}">${CLOSE}</button>
      </div>`;
    document.body.appendChild(card);
    card.querySelector('[data-xmas-card-close]').addEventListener('click', () => {
      track('voucher_promo_dismiss', { placement: 'slide_in' });
      hideCard();
    });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      card.classList.add('is-visible');
      document.body.classList.add('has-xmas-card');
    }));
    track('voucher_promo_view', { placement: 'slide_in' });
  }
  function hideCard() {
    if (!card) return;
    const el = card;
    el.classList.remove('is-visible');
    document.body.classList.remove('has-xmas-card');
    setTimeout(() => el.remove(), 500);
    card = null;
  }

  /* ----- triggers ----- */
  function initInterrupts() {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer) {
      // Exit intent: the pointer leaves the document through the top edge
      // (towards the tab bar / address bar), after a minimum dwell time.
      const armedAt = Date.now() + (cfg.exitMinDwellMs || 8000);
      const onOut = (e) => {
        if (e.relatedTarget || e.clientY > 8) return;
        if (Date.now() < armedAt || !canInterrupt()) return;
        document.removeEventListener('mouseout', onOut);
        markInterrupted();
        openModal('pitch', { placement: 'exit_intent' });
        track('voucher_promo_view', { placement: 'exit_intent' });
      };
      document.addEventListener('mouseout', onOut);
    } else {
      // Touch: no exit intent exists, so a small dismissible card slides up
      // once the visitor has scrolled `slideInScrollPct` % of the page.
      const pct = cfg.slideInScrollPct || 20;
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0 || (window.scrollY / max) * 100 < pct) return;
        if (!canInterrupt()) return;
        window.removeEventListener('scroll', onScroll);
        markInterrupted();
        showCard();
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-xmas-scroll]');
    if (jump) {
      track('voucher_promo_click', { placement: jump.getAttribute('data-xmas-scroll') });
      // They're already on their way to the offer: no slide-in card landing on
      // top of the band (the jump passes the scroll trigger) and no exit popup
      // this visit. Session only, so it doesn't start the multi-day snooze.
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (err) { /* ignore */ }
      return;
    }
    const toPage = e.target.closest('[data-xmas-page]');
    if (toPage) { track('voucher_promo_click', { placement: `${toPage.getAttribute('data-xmas-page')}_page_link` }); return; }
    const opener = e.target.closest('[data-xmas-open]');
    if (!opener) return;
    const where = opener.getAttribute('data-xmas-open');
    track('voucher_promo_click', { placement: where });
    if (where === 'slide_in') hideCard();
    openModal('form', { placement: where, tourId: opener.getAttribute('data-tour-id') || '' });
  });

  // Seasonal type pairing (Besley italic + Libre Franklin, see --xmas-* tokens in
  // voucher.css). Requested only while the promo renders, so pages outside the
  // campaign — and the PL site, where it is off — never download it.
  const XMAS_FONTS = 'https://fonts.googleapis.com/css2?family=Besley:ital,wght@1,500..700&family=Libre+Franklin:wght@400;600;700&display=swap';
  function loadFonts() {
    if (document.querySelector('link[data-xmas-fonts]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = XMAS_FONTS;
    link.setAttribute('data-xmas-fonts', '');
    document.head.appendChild(link);
  }

  // Used by assets/gift-page.js (same artwork, same form).
  window.MSVoucher = {
    seasonal, eyebrow, giftHtml, markIcon, snowHtml, SPARK, GIFT_ICON, ARROW,
    open: (where, tourId) => { track('voucher_promo_click', { placement: where }); openModal('form', { placement: where, tourId: tourId || '' }); },
  };

  function init() {
    if (!window.MSOverlay) { console.warn('[MS voucher] MSOverlay missing — load voucher.js after main.js / tour.js'); return; }
    loadFonts();
    if (onGiftPage) return; // the page is the offer: no ticket / band / popup / slide-in there
    renderHeroTicket();
    renderBand();
    renderCallouts();
    renderSidebarTickets();
    initInterrupts();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
