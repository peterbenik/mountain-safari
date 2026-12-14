/* ==========================================================================
   assets/gift-page.js — the dedicated gift-voucher page (/darcekovy-poukaz.html).

   The page is stamped from the tour shell (scripts/build-tour-pages.mjs), so
   assets/tour.js provides the header, footer, overlays, lightbox, WhatsApp
   FAB and scroll reveal, then calls window.MS_RENDER_PAGE (below) instead of
   rendering a tour. Copy lives in content.js `voucherPage`.

   Every CTA is a [data-xmas-open] button: assets/voucher.js opens the same
   voucher form as on the homepage, tracks the placement (landing_*) in GA4 and
   redirects to thank-you.html?typ=poukaz — the Ads conversion lives in GTM.

   Seasons: inside the Christmas window (voucherPromo.startsAt…endsAt) the page
   is red/pine/gold with snow; afterwards the same page in brand navy/cream
   with the `yearRound` texts (window.MSVoucher.seasonal).
   ========================================================================== */
(function () {
  window.MS_RENDER_PAGE = function render({ content, imgUrl, escapeHtml: esc }) {
    const P = content.voucherPage;
    const root = document.getElementById('gift-root');
    if (!P || !root) return;
    const V = window.MSVoucher || null;
    const T = window.MSTrust;
    const seasonal = V ? V.seasonal : false;
    const params = new URLSearchParams(window.location.search);
    const now = params.get('promoNow') ? Date.parse(params.get('promoNow')) : Date.now();
    const yr = seasonal ? {} : (P.yearRound || {});
    const SPARK = V ? V.SPARK : '';
    const GIFT = V ? V.GIFT_ICON : '';
    const tours = (content.tours || []).filter((t) => t.showOnLp);
    const lp = (content.meta && content.meta.lang) === 'pl' ? '/pl' : '';
    const minPrice = Math.min(...tours.map((t) => t.priceFrom).filter((n) => typeof n === 'number'));

    document.body.classList.add('gp-body', seasonal ? 'gp-is-xmas' : 'gp-is-evergreen');

    const cta = (where, tone = 'red', label = P.ctaLabel) =>
      `<button type="button" class="xmas-btn xmas-btn--${tone} gp-cta" data-xmas-open="landing_${where}">${GIFT}<span>${esc(label)}</span></button>`;
    const rule = '<span class="gp-rule" aria-hidden="true"><i></i>' + SPARK + '<i></i></span>';
    const surface = seasonal ? 'xmas-surface' : 'xmas-surface xmas-surface--evergreen';
    const snow = (n) => (seasonal && V ? V.snowHtml(n) : '');
    const r1 = (n) => Math.round(n * 10) / 10;

    /* Gold garland across the top of the guides section: a scalloped swag with
       ornaments (baubles, stars, snowflakes) hanging from it, line-art only. */
    function garlandSvg() {
      const W = 1440, step = 120, dip = 30;
      let swag = 'M0 6';
      for (let x = 0; x < W; x += step) swag += `Q${x + step / 2} ${6 + dip * 2} ${x + step} 6`;
      const shapes = {
        bauble: (y) => `<path d="M-3 ${y}h6v5h-6z"/><circle cx="0" cy="${y + 17}" r="12"/><path d="M-7 ${y + 12}q4-4 9-3" stroke-opacity=".7"/><path d="M-12 ${y + 17}q12 6 24 0" stroke-opacity=".55"/>`,
        star: (y) => { let d = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 6 : 14; d += (k ? 'L' : 'M') + r1(Math.cos(a) * r) + ' ' + r1(y + 14 + Math.sin(a) * r); } return `<path d="${d}Z"/>`; },
        flake: (y) => { const c = y + 13; let d = ''; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3, dx = r1(Math.cos(a) * 12), dy = r1(Math.sin(a) * 12); d += `M${-dx} ${r1(c - dy)}L${dx} ${r1(c + dy)}`; } return `<path d="${d}"/><circle cx="0" cy="${c}" r="2.5"/>`; },
        drop: (y) => `<path d="M-3 ${y}h6v4h-6z"/><path d="M0 ${y + 4}C9 ${y + 13} 9 ${y + 24} 0 ${y + 30}C-9 ${y + 24} -9 ${y + 13} 0 ${y + 4}Z"/>`,
      };
      const order = ['bauble', 'star', 'flake', 'drop', 'bauble', 'star', 'drop', 'flake', 'bauble', 'star', 'flake', 'drop', 'bauble'];
      const lens = [26, 52, 18, 40, 60, 24, 46, 30, 56, 20, 42, 28, 50];
      const hang = order.map((kind, i) => {
        const x = i * step, len = lens[i];
        return `<g transform="translate(${x} 6)"><g class="gp-orn" style="--sw:${(i % 3) - 1 || 1};--dl:${-(i * 0.7).toFixed(1)}s"><path d="M0 0V${len}" stroke-opacity=".6"/>${shapes[kind](len)}</g></g>`;
      }).join('');
      const beads = Array.from({ length: W / step }, (_, i) => [0.25, 0.5, 0.75].map((t) => {
        const x0 = i * step, cx = x0 + step / 2, x1 = x0 + step;
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1, y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * (6 + dip * 2) + t ** 2 * 6;
        return `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.2"/>`;
      }).join('')).join('');
      return `<svg class="gp-garland" viewBox="0 0 ${W} 110" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="${swag}" stroke-opacity=".75"/>${hang}</g><g fill="currentColor" fill-opacity=".8">${beads}</g></svg>`;
    }

    /* String of lights for the pine section: a sagging wire with glowing bulbs. */
    function lightsSvg() {
      const W = 1440, step = 160, sag = 34, colors = ['#F2C76B', '#E0474F', '#FFF1CF', '#E0474F', '#F2C76B', '#FFF1CF'];
      let wire = 'M0 4';
      for (let x = 0; x < W; x += step) wire += `Q${x + step / 2} ${4 + sag * 2} ${x + step} 4`;
      let bulbs = '', n = 0;
      for (let x0 = 0; x0 < W; x0 += step) {
        for (const t of [0.2, 0.5, 0.8]) {
          const cx = x0 + step / 2, x1 = x0 + step;
          const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1, y = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * (4 + sag * 2) + t ** 2 * 4;
          const tilt = r1((t - 0.5) * -40), c = colors[n % colors.length];
          bulbs += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${tilt})"><circle class="gp-bulb-glow" cx="0" cy="12" r="16" fill="${c}" style="--dl:${-((n * 0.53) % 3).toFixed(2)}s"/><rect x="-3" y="0" width="6" height="5" rx="1" fill="#1C2A22"/><ellipse cx="0" cy="12" rx="5" ry="8" fill="${c}"/><ellipse cx="-1.6" cy="9.5" rx="1.4" ry="2.6" fill="#fff" fill-opacity=".55"/></g>`;
          n++;
        }
      }
      return `<svg class="gp-lights" viewBox="0 0 ${W} 100" aria-hidden="true" focusable="false"><path d="${wire}" fill="none" stroke="#0B1F16" stroke-width="2.2" stroke-opacity=".85"/>${bulbs}</svg>`;
    }

    /* Process watermark at Christmas: the brand peak stacked into a fir. */
    function treeSvg(cls) {
      let star = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 15 : 36; star += (k ? 'L' : 'M') + r1(300 + Math.cos(a) * r) + ' ' + r1(48 + Math.sin(a) * r); }
      return `<svg class="${cls}" viewBox="0 0 600 700" aria-hidden="true" focusable="false" fill="currentColor">
        <path d="${star}Z"/>
        <path d="M300 92L352 160L336 156L398 236Q300 214 202 236L264 156L248 160Z"/>
        <path d="M300 200L382 300L360 294L462 418Q300 384 138 418L240 294L218 300Z"/>
        <path d="M300 330L414 466L386 458L536 610Q300 566 64 610L214 458L186 466Z"/>
        <rect x="268" y="596" width="64" height="88" rx="8"/>
      </svg>`;
    }

    /* ----- 1. hero ----- */
    // Framed photo: 720/960 copies sit next to the original (same names as the
    // preload in the page head, written by scripts/build-tour-pages.mjs).
    // Spaces must be escaped inside srcset (a bare space ends the URL).
    const sq = (src) => imgUrl(src).replace(/ /g, '%20');
    const heroSrcset = (src) => [720, 960].map((w) => `${sq(src.replace(/\.webp$/i, `-${w}.webp`))} ${w}w`).concat(`${sq(src)} 1360w`).join(', ');
    const HERO_SIZES = '(min-width: 1024px) min(38vw, 30rem), min(calc(100vw - 75px), 450px)';
    // Background photo: { src, mobile } (a bare string = one file for all screens).
    const BG = typeof P.hero.background === 'string' ? { src: P.hero.background } : P.hero.background;
    // Christmas delivery deadline: gold banner, the date set bold, a day countdown.
    const DL = P.deadline;
    let deadline = '';
    if (DL && seasonal && now <= Date.parse(DL.until)) {
      const day = (t) => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
      const left = Math.round((day(Date.parse(DL.until)) - day(now)) / 864e5);
      const C = DL.countdown || {};
      const count = left <= 0 ? C.last : left === 1 ? C.one : left <= 4 ? C.few : C.many;
      const m = /^(.*?\d{1,2}\.\s?\d{1,2}\.)(.*)$/.exec(DL.label);
      deadline = `
        <p class="gp-deadline">
          <span class="gp-deadline__icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></span>
          <span class="gp-deadline__text">${m ? `<strong>${esc(m[1])}</strong>${esc(m[2])}` : esc(DL.label)}</span>
          ${count ? `<span class="gp-deadline__count">${esc(String(count).replace('{n}', left))}</span>` : ''}
        </p>`;
    }
    const hero = `
      <section class="gp-hero ${surface}${BG ? ' gp-hero--photo' : ''}" aria-labelledby="gp-hero-title">
        ${BG ? `<div class="gp-hero__bg" aria-hidden="true"><picture>${BG.mobile ? `<source media="(max-width: 767px)" srcset="${esc(imgUrl(BG.mobile).replace(/ /g, '%20'))}" width="1080" height="1800" />` : ''}<img src="${esc(imgUrl(BG.src))}" alt="" width="1920" height="1440" fetchpriority="high" decoding="async" /></picture></div>` : ''}
        ${snow(26)}
        <div class="gp-wrap gp-hero__grid">
          <div class="gp-hero__copy">
            <p class="xmas-kicker">${SPARK}<span>${esc(yr.eyebrow || (V ? V.eyebrow : P.hero.eyebrow))}</span></p>
            <h1 id="gp-hero-title" class="gp-hero__title">${esc(yr.heading || P.hero.heading)}</h1>
            <p class="gp-hero__sub">${esc(yr.subheading || P.hero.subheading)}</p>
            ${deadline}
            <div class="gp-hero__actions">
              ${cta('hero', 'paper')}
              ${T.ratingChip({ href: '#recenzie' })}
            </div>
          </div>
          <div class="gp-hero__art" aria-hidden="true">
            <figure class="gp-print">
              <img src="${esc(imgUrl(P.hero.photo.src))}" srcset="${esc(heroSrcset(P.hero.photo.src))}" sizes="${HERO_SIZES}" alt="" width="1360" height="907" fetchpriority="high" decoding="async" />
            </figure>
            <div class="gp-hero__gift">${V ? V.giftHtml() : ''}</div>
          </div>
        </div>
        <svg class="gp-hero__ground" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 52Q180 20 380 40T760 34T1130 44T1440 30V90H0Z" fill="#FBF6EC" opacity=".55"/>
          <path d="M0 64Q240 36 520 56T1040 50T1440 48V90H0Z" fill="#FBF6EC"/>
        </svg>
      </section>`;

    /* ----- 2. reviews ----- */
    const strip = T.reviewStrip({ lead: `<h2 class="gp-h2">${esc(P.reviews.heading)}</h2>` });
    const reviews = strip ? `
      <section class="gp-section gp-reviews" id="recenzie">
        <div class="gp-wrap reveal">${strip}</div>
      </section>` : '';

    /* ----- 3. guides ----- */
    const G = P.guides;
    const polaroids = G.people.map((g, i) => `
      <figure class="gp-polaroid gp-polaroid--${i + 1}">
        <span class="gp-polaroid__pin" aria-hidden="true">${SPARK}</span>
        <img src="${esc(imgUrl(g.photo))}" alt="${esc(g.alt)}" width="600" height="600" loading="lazy" decoding="async" />
        <figcaption>${esc(g.name)}</figcaption>
      </figure>`).join('');
    const guides = `
      <section class="gp-section gp-guides" aria-labelledby="gp-guides-title">
        ${seasonal ? garlandSvg() : ''}
        <div class="gp-wrap gp-guides__grid">
          <div class="gp-guides__photos reveal">
            ${polaroids}
            <img class="gp-guides__badge" src="${esc(imgUrl(content.hero.badgeImage))}" alt="${esc(G.badgeLabel)}" width="147" height="147" loading="lazy" />
          </div>
          <div class="gp-guides__copy reveal">
            <h2 id="gp-guides-title" class="gp-h2">${esc(G.heading)}</h2>
            ${rule}
            ${G.paragraphs.map((p, i) => `<p class="${i === 0 ? 'gp-guides__lead' : 'gp-p'}">${esc(p)}</p>`).join('')}
            <blockquote class="gp-quote"><p>${esc(G.quote)}</p></blockquote>
            ${cta('guides')}
          </div>
        </div>
      </section>`;

    /* ----- 4. video testimonials ----- */
    const vids = (content.testimonialsSection.items || []);
    // Same block as the homepage: heading + the 5,0 Google score beside three
    // compact videos; CTA under the score (desktop) / under the videos (phones).
    const videos = vids.length ? `
      <section class="gp-section gp-videos" aria-labelledby="gp-videos-title">
        <div class="gp-wrap gp-vids">
          <div class="gp-vids__intro reveal">
            <h2 id="gp-videos-title" class="gp-h2">${esc(content.testimonialsSection.heading)}</h2>
            ${T.ratingSummary()}
          </div>
          <div class="gp-vids__row reveal" id="gp-videos" role="group" aria-labelledby="gp-videos-title">${vids.map(T.videoCard).join('')}</div>
          <div class="gp-vids__cta reveal">${cta('videos')}</div>
        </div>
      </section>` : '';

    /* ----- 5. how it works: 2-column snake 1→2↓3←4↓5 + photo ----- */
    const PR = P.process;
    const links = { 1: ['right'], 2: ['down'], 4: ['right', 'down'] };
    const steps = PR.steps.map((s, i) => {
      const n = i + 1;
      return `
        <li class="gp-step gp-step--${n} reveal" style="--i:${i}">
          <div class="gp-step__card">
            <span class="gp-step__num" aria-hidden="true">${String(n).padStart(2, '0')}</span>
            <h3 class="gp-step__title"><span class="sr-only">${esc(PR.stepLabel)} ${n}: </span>${esc(s.title)}</h3>
            <p class="gp-step__text">${esc(s.text)}</p>
          </div>
          ${(links[n] || []).map((d) => `<i class="gp-link gp-link--${d}" aria-hidden="true"></i>`).join('')}
        </li>`;
    }).join('');
    const process = `
      <section class="gp-section gp-process" id="ako-to-funguje" aria-labelledby="gp-process-title">
        <div class="gp-wrap">
          <header class="gp-head reveal">
            <h2 id="gp-process-title" class="gp-h2">${esc(PR.heading)}</h2>
            ${rule}
          </header>
          <div class="gp-steps">
            ${seasonal ? treeSvg('gp-steps__watermark gp-steps__watermark--tree') : (V ? V.markIcon('gp-steps__watermark') : '')}
            <ol class="gp-steps__list">
              ${steps}
              <li class="gp-step gp-step--photo reveal" style="--i:5" aria-hidden="true">
                <div class="gp-step__photo"><img src="${esc(imgUrl(PR.photo.src))}" alt="" width="765" height="1020" loading="lazy" decoding="async" /></div>
              </li>
            </ol>
          </div>
        </div>
      </section>`;

    /* ----- 6. "Ako ho potom použiť?" — an open Christmas card: the voucher tucked
       into the left page, the four answers written on the right page. Pine
       backdrop with a string of lights. ----- */
    const A = P.after;
    // Duotone icons drawn for each answer: validity, getting in touch, weather, what's included.
    const ICON = [
      // calendar with a tick — "Dokedy poukaz platí?"
      '<rect x="7" y="10" width="34" height="31" rx="5" class="f"/><path d="M7 19h34"/><rect x="7" y="10" width="34" height="31" rx="5"/><path d="M16 6v8M32 6v8"/><path d="m17 30 5 5 9-10" stroke-width="2.8"/>',
      // phone + speech bubble — "Stačí, keď sa nám ozvú"
      '<path d="M24 7h15a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-6l-5 4.5V23h-4a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" class="f"/><path d="M24 7h15a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-6l-5 4.5V23h-4a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z"/><circle cx="26.5" cy="15" r="1.3" class="d"/><circle cx="31.5" cy="15" r="1.3" class="d"/><circle cx="36.5" cy="15" r="1.3" class="d"/><path d="M11.6 19.5c-2 .4-3.4 2.2-3 4.2 1.9 9.6 9.4 17.1 19 19 2 .4 3.8-1 4.2-3l.5-2.4c.2-1-.3-2-1.2-2.4l-4.6-2c-.9-.4-1.9-.1-2.5.6l-1.6 2c-3.4-1.6-6.2-4.4-7.8-7.8l2-1.6c.7-.6 1-1.6.6-2.5l-2-4.6c-.4-.9-1.4-1.4-2.4-1.2Z"/>',
      // snow cloud + a "new date" arrow — "Čo ak nevyjde počasie?"
      '<path d="M12 27h17a6.5 6.5 0 0 0 .9-12.9A9.5 9.5 0 0 0 12.3 12.5 7.3 7.3 0 0 0 12 27Z" class="f"/><path d="M12 27h17a6.5 6.5 0 0 0 .9-12.9A9.5 9.5 0 0 0 12.3 12.5 7.3 7.3 0 0 0 12 27Z"/><circle cx="11.5" cy="33" r="1.8" class="d"/><circle cx="18" cy="37.5" r="1.8" class="d"/><circle cx="24.5" cy="33" r="1.8" class="d"/><circle cx="14" cy="41" r="1.5" class="d"/><circle cx="22" cy="42" r="1.5" class="d"/><path d="M44 35.5a7.5 7.5 0 1 1-2.2-5.3"/><path d="M42.4 26.2v4.3h-4.3"/>',
      // climbing helmet with a headlamp — "Čo je v cene?" (guide + all the gear)
      '<path d="M7 31.5C7 20.7 14.6 12 24 12s17 8.7 17 19.5Z" class="f"/><path d="M7 31.5C7 20.7 14.6 12 24 12s17 8.7 17 19.5Z"/><path d="M4.5 31.5h39"/><path d="M17.5 13.6c-1.6 3-2.4 6.6-2.4 10.4M30.5 13.6c1.6 3 2.4 6.6 2.4 10.4M24 12v6"/><rect x="19.5" y="24" width="9" height="5.5" rx="1.6" class="d"/><path d="M24 36.5v3M17 35.5l-1.6 2.6M31 35.5l1.6 2.6" stroke-width="1.8"/>',
    ];
    const after = `
      <section class="gp-section gp-after ${seasonal ? 'gp-after--pine' : ''}" aria-labelledby="gp-after-title">
        ${seasonal ? lightsSvg() : ''}
        <div class="gp-after__glow" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="gp-wrap">
          <div class="gp-card reveal">
            <div class="gp-card__left ${surface}" aria-hidden="true">
              <span class="gp-card__corner gp-card__corner--tl"></span><span class="gp-card__corner gp-card__corner--br"></span>
              ${V ? V.giftHtml() : ''}
            </div>
            <div class="gp-card__right">
              <h2 id="gp-after-title" class="gp-card__title">${esc(A.heading)}</h2>
              <ul class="gp-card__list">
                ${A.items.map((it, i) => `
                  <li class="gp-card__item">
                    <svg class="gp-card__icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${ICON[i % ICON.length]}</svg>
                    <div>
                      <h3 class="gp-card__q">${esc(it.q)}</h3>
                      <p class="gp-card__a">${esc(it.a)}</p>
                    </div>
                  </li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="gp-center reveal">${cta('after', 'paper')}</div>
        </div>
      </section>`;

    /* ----- 7. FAQ ----- */
    const F = P.faq;
    const peaks = `<ul class="gp-peaks">${tours.map((t) => `
      <li><a href="${lp}/tury/${esc(t.slug)}.html"><span>${esc(t.name)}</span><span class="gp-peaks__price">${esc(F.fromLabel)} ${esc(String(t.priceFrom))} €</span></a></li>`).join('')}</ul>`;
    const faq = `
      <section class="gp-section gp-faq" aria-labelledby="gp-faq-title">
        <div class="gp-wrap gp-faq__wrap">
          <header class="gp-head reveal">
            <h2 id="gp-faq-title" class="gp-h2">${esc(F.heading)}</h2>
            ${rule}
          </header>
          <div id="gp-faq-list" class="gp-faq__list reveal">${F.items.map((it, i) => `
            <div class="faq-item gp-faq__item">
              <h3 class="m-0"><button type="button" class="gp-faq__q" aria-expanded="false" aria-controls="gfaq-${i}" id="gfaq-t-${i}">
                <span class="gp-faq__n">${String(i + 1).padStart(2, '0')}</span>
                <span class="flex-1">${esc(it.q)}</span>
                <svg class="faq-chevron gp-faq__chev" aria-hidden="true"><use href="#icon-chevron"/></svg>
              </button></h3>
              <div class="faq-panel-wrap" id="gfaq-${i}" role="region" aria-labelledby="gfaq-t-${i}" aria-hidden="true"><div class="faq-panel-inner">
                <div class="gp-faq__a"><p>${esc(it.a)}</p>${it.listTours ? peaks : ''}</div>
              </div></div>
            </div>`).join('')}
          </div>
        </div>
      </section>`;

    /* ----- 8. final reassurance ----- */
    const final = `
      <section class="gp-final ${surface}" aria-labelledby="gp-final-title">
        ${snow(20)}
        <div class="gp-wrap gp-final__grid">
          <div class="gp-final__copy reveal">
            <p class="xmas-kicker">${SPARK}<span>${esc(yr.eyebrow || (V ? V.eyebrow : P.hero.eyebrow))}</span></p>
            <h2 id="gp-final-title" class="gp-final__title">${esc(P.final.heading)}</h2>
            <p class="gp-final__body">${esc(P.final.body)}</p>
            ${deadline}
            <div class="gp-hero__actions">${cta('final', 'paper', P.final.ctaLabel || P.ctaLabel)}</div>
          </div>
          <div class="gp-final__art reveal" aria-hidden="true">${V ? V.giftHtml() : ''}</div>
        </div>
      </section>`;

    root.innerHTML = hero + reviews + guides + videos + process + after + faq + final;

    /* ----- mobile sticky CTA (same bar as the tour pages) ----- */
    const slot = document.getElementById('tour-mobile-cta-slot');
    if (slot) {
      slot.innerHTML = `
        <div class="tour-mobile-cta gp-bar" id="tour-mobile-cta">
          <div class="flex-1 min-w-0 gp-bar__info">
            <span class="gp-bar__kicker">${esc(P.hero.eyebrow)}</span>
            ${Number.isFinite(minPrice) ? `<span class="gp-bar__price">${esc(F.fromLabel)} ${minPrice} €</span>` : ''}
          </div>
          <button type="button" class="xmas-btn xmas-btn--red xmas-btn--sm shrink-0" data-xmas-open="landing_sticky">${GIFT}<span>${esc(P.ctaLabel)}</span></button>
        </div>`;
      const bar = slot.firstElementChild;
      const heroEl = root.querySelector('.gp-hero');
      const finalEl = root.querySelector('.gp-final');
      let finalInView = false;
      const update = () => {
        const show = window.scrollY > heroEl.offsetHeight * 0.75 && !finalInView;
        bar.classList.toggle('is-visible', show);
        document.body.classList.toggle('has-mobile-cta', show);
      };
      // Hide the bar while the final band (with its own big button) is on screen.
      if ('IntersectionObserver' in window) new IntersectionObserver((es) => { finalInView = es[0].isIntersecting; update(); }, { threshold: 0.2 }).observe(finalEl);
      new ResizeObserver(() => document.documentElement.style.setProperty('--mobile-cta-h', `${bar.offsetHeight}px`)).observe(bar);
      window.addEventListener('scroll', update, { passive: true });
      update();
    }

    /* ----- behaviour ----- */
    T.enhance(root);
    T.initWistiaLazyLoad(document.getElementById('gp-videos'), vids);

    const list = document.getElementById('gp-faq-list');
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('button[aria-expanded]');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('is-open');
      list.querySelectorAll('.faq-item').forEach((it) => {
        it.classList.remove('is-open');
        it.querySelector('button[aria-expanded]').setAttribute('aria-expanded', 'false');
        it.querySelector('.faq-panel-wrap').setAttribute('aria-hidden', 'true');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        item.querySelector('.faq-panel-wrap').setAttribute('aria-hidden', 'false');
      }
    });

    // Without voucher.js (promo switched off) the CTAs fall back to WhatsApp.
    if (!V) {
      const wa = `https://wa.me/${content.whatsapp.phone}?text=${encodeURIComponent(content.whatsapp.prefilledMessage)}`;
      document.querySelectorAll('[data-xmas-open]').forEach((b) => b.addEventListener('click', () => { window.location.href = wa; }));
    }
  };
})();
