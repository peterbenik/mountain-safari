/* ==========================================================================
   build-tour-pages.mjs — locale-aware static page generator.

   SK (source of truth, lives at the repo root):
     index.html, thank-you.html, content.js  — hand-edited, never overwritten
     tury/<slug>.html                        — stamped from the Gerlach shell
   PL (generated, lives under /pl/):
     pl/index.html, pl/thank-you.html        — stamped from the SK sources
     pl/content.js                           — copy of content.pl.js
     pl/tury/<slug>.html                     — stamped from the Gerlach shell

   Shared code/assets (main.js, assets/*, brand_assets/*) stay at the root and
   are referenced root-absolute from every generated page. Also emits
   sitemap.xml + robots.txt. DEV-ONLY: output is committed static HTML, so
   deployment stays build-free. Re-run after editing content.js/content.pl.js.

   PL_INDEXABLE / PREVIEW live in scripts/site-flags.mjs so this build and
   build-legal-pages.mjs always agree. At Polish launch set PL_INDEXABLE = true,
   re-run, and uncomment the hreflang block in the SK index.html <head>.

   Usage:  node scripts/build-tour-pages.mjs
   ========================================================================== */
import { createRequire } from 'module';
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

import { PL_INDEXABLE, PREVIEW } from './site-flags.mjs';

const locales = [
  { code: 'sk', contentFile: 'content.js', prefix: '', generateLp: false },
  { code: 'pl', contentFile: 'content.pl.js', prefix: 'pl/', generateLp: true },
];

function loadContent(file) {
  global.window = {};
  const abs = join(root, file);
  delete require.cache[require.resolve(abs)];
  require(abs);
  return global.window.MS_CONTENT;
}

/* ---- helpers ---- */
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function altitude(loc) {
  const m = String(loc || '').match(/(\d[\d\s]*)\s*m(\s*n\.p\.m|\.?\s*n\.?\s*m)/i);
  return m ? m[1].replace(/\s+/g, ' ').trim() : null;
}
function trimDesc(s, n = 155) {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '') + '…';
}

// hreflang trio for a path shared by both locales (e.g. "tury/<slug>.html" or
// "index.html"). Only emitted once PL is indexable — hreflang must not point
// at noindexed pages.
function hreflangBlock(baseUrl, path) {
  if (!PL_INDEXABLE) return '';
  return `
<link rel="alternate" hreflang="sk" href="${baseUrl}/${path}" />
<link rel="alternate" hreflang="pl" href="${baseUrl}/pl/${path}" />
<link rel="alternate" hreflang="x-default" href="${baseUrl}/${path}" />`;
}

const noindexTag = (locale) => (PREVIEW || (locale.code === 'pl' && !PL_INDEXABLE))
  ? '\n<meta name="robots" content="noindex, nofollow" />' : '';

function seoBlock(t, C, locale) {
  const site = C.site;
  const sharedPath = `tury/${t.slug}.html`;
  const url = `${site.baseUrl}/${locale.prefix}${sharedPath}`;
  const absUrl = (p) => site.baseUrl + '/' + String(p).replace(/^\//, '');
  // og:image stays JPEG on purpose: WhatsApp and some older scrapers still fail
  // to render WebP link previews. Every on-page image is WebP; each one that is
  // used for sharing has a .jpg twin at 1200px beside it (see brand_assets/).
  const ogSource = (t.image && /^https?:/i.test(t.image)) ? site.defaultOgImage : (t.image || site.defaultOgImage);
  const ogImage = encodeURI(absUrl(String(ogSource).replace(/\.webp$/i, '.jpg')));
  const alt = altitude(t.location);
  const guideSuffix = locale.code === 'pl' ? 'wejście z przewodnikiem wysokogórskim' : 'výstup s horským vodcom';
  const title = `${t.name}${alt ? ` (${alt} m)` : ''}, ${guideSuffix} | ${site.name}`;
  const desc = trimDesc(t.description);
  const ogTitle = `${t.name}${alt ? ` (${alt} m)` : ''}, ${guideSuffix}`;

  const touristTrip = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: `${t.name}, ${guideSuffix}`,
    description: desc,
    image: ogImage,
    touristType: locale.code === 'pl' ? 'Wejście wysokogórskie z przewodnikiem' : 'Vodcovaný vysokohorský výstup',
    offers: {
      '@type': 'Offer',
      price: String(t.priceFrom),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url,
    },
    provider: { '@type': 'Organization', name: site.name, url: site.baseUrl },
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: C.tourDetail.breadcrumbHome, item: `${site.baseUrl}/${locale.prefix}index.html` },
      { '@type': 'ListItem', position: 2, name: C.tourDetail.breadcrumbTours, item: `${site.baseUrl}/${locale.prefix}index.html#tours` },
      { '@type': 'ListItem', position: 3, name: t.name, item: url },
    ],
  };

  return `<!-- ===== SEO (generated by scripts/build-tour-pages.mjs from ${locale.contentFile}). PLACEHOLDER domain until site.baseUrl is set. ===== -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />${noindexTag(locale)}
<link rel="canonical" href="${url}" />${hreflangBlock(site.baseUrl, sharedPath)}

<meta property="og:type" content="article" />
<meta property="og:locale" content="${esc(site.ogLocale || 'sk_SK')}" />
<meta property="og:site_name" content="${esc(site.name)}" />
<meta property="og:title" content="${esc(ogTitle)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${ogImage}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(ogTitle)}" />
<meta name="twitter:description" content="${esc(desc)}" />
<meta name="twitter:image" content="${ogImage}" />

<script type="application/ld+json">
${JSON.stringify(touristTrip, null, 2)}
</script>
<script type="application/ld+json">
${JSON.stringify(breadcrumbs, null, 2)}
</script>
`;
}

/* ---- tour-page template: reuse the verified SK Gerlach page as the shell.
   Read ONCE before any locale pass rewrites it. ---- */
const tpl = readFileSync(join(root, 'tury', 'gerlachovsky-stit.html'), 'utf8');
const seoStart = tpl.indexOf('<!-- ===== SEO');
const fontsIdx = tpl.indexOf('<!-- Fonts are self-hosted');
if (seoStart === -1 || fontsIdx === -1) throw new Error('Template markers not found in gerlachovsky-stit.html');
const headTop = tpl.slice(0, seoStart);
// fonts + tailwind + body + MS_TOUR_ID script. Minus the Gerlach hero preload a
// previous build stamped into the shell — each page gets its own below.
const tail = tpl.slice(fontsIdx).replace(/<link rel="preload" as="image" [^>]*data-hero-preload[^>]*>\n/g, '');

function buildTourPage(t, C, locale) {
  let top = headTop;
  let body = tail.replace(/window\.MS_TOUR_ID = '[^']*';/, `window.MS_TOUR_ID = '${t.id}';`);
  // tour.js renders the hero, so the browser would only find the photo (the
  // page's LCP) after every script ran. Ask for it up front. Root-absolute like
  // tour.js imgUrl() on Netlify; no srcset there, so one plain file.
  // Phones get the portrait crop instead (heroPicture() in assets/tour.js); the
  // media queries mirror its <source>, so each screen preloads exactly one file.
  if (t.image) {
    const mobile = /^https?:/i.test(t.image) || !/\.webp$/i.test(t.image) ? '' : t.image.replace(/\.webp$/i, '-mobile.webp');
    if (mobile && !existsSync(join(root, mobile))) {
      throw new Error(`Tour "${t.id}": ${mobile} is missing. tour.js shows it on phones. Make a 3:4 centre crop of ${t.image}, e.g.\n` +
        `  cwebp -q 72 -m 6 -sharp_yuv -crop <x> 0 <h*3/4> <h> "${t.image}" -o "${mobile}"`);
    }
    body = (mobile
      ? `<link rel="preload" as="image" href="${encodeURI('/' + mobile)}" media="(max-width: 767px)" fetchpriority="high" data-hero-preload />\n` +
        `<link rel="preload" as="image" href="${encodeURI('/' + t.image)}" media="(min-width: 768px)" fetchpriority="high" data-hero-preload />\n`
      : `<link rel="preload" as="image" href="${encodeURI('/' + t.image)}" fetchpriority="high" data-hero-preload />\n`) + body;
  }
  if (locale.code !== 'sk') {
    top = top.replace('<html lang="sk">', `<html lang="${C.meta.lang}">`);
    // PL tour pages sit one level deeper (/pl/tury/ vs /tury/), so the shared
    // root assets need an extra hop. `../content.js` and `../index.html` are
    // already correct at this depth — they resolve to the PL copies.
    const deepen = (s) => s.replace(/(src|href)="\.\.\/(assets|brand_assets)\//g, '$1="../../$2/');
    top = deepen(top);
    body = deepen(body);
  }
  return top + seoBlock(t, C, locale) + '\n' + body;
}

/* ---- Gift-voucher page (/darcekovy-poukaz.html, /pl/bon-podarunkowy.html): the
   tour shell's head + header + footer + modals; assets/gift-page.js renders the
   body into #gift-root (tour.js calls window.MS_RENDER_PAGE). Absolute asset
   paths, so the same markup works at / and /pl/. ---- */
// Public address of the gift page: the file name minus ".html" (Netlify serves
// darcekovy-poukaz.html at /darcekovy-poukaz; netlify.toml 301s the .html URL).
const cleanSlug = (slug) => slug.replace(/\.html$/, '');

function giftSeoBlock(P, C, locale) {
  const site = C.site;
  const url = `${site.baseUrl}/${locale.prefix}${cleanSlug(P.slug)}`;
  const ogImage = encodeURI(`${site.baseUrl}/${P.seo.ogImage}`);
  const tourList = C.tours.filter((t) => t.showOnLp).map((t) => t.name).join(', ');
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: P.faq.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.listTours ? `${it.a} ${tourList}.` : it.a },
    })),
  };
  return `<!-- ===== SEO (generated by scripts/build-tour-pages.mjs from content.js voucherPage) ===== -->
<title>${esc(P.seo.title)}</title>
<meta name="description" content="${esc(P.seo.description)}" />${noindexTag(locale)}
<link rel="canonical" href="${url}" />

<meta property="og:type" content="website" />
<meta property="og:locale" content="${esc(site.ogLocale || 'sk_SK')}" />
<meta property="og:site_name" content="${esc(site.name)}" />
<meta property="og:title" content="${esc(P.seo.title)}" />
<meta property="og:description" content="${esc(P.seo.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${ogImage}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(P.seo.title)}" />
<meta name="twitter:description" content="${esc(P.seo.description)}" />
<meta name="twitter:image" content="${ogImage}" />

<script type="application/ld+json">
${JSON.stringify(faq, null, 2)}
</script>
`;
}
function buildGiftPage(C, locale, alt) {
  const P = C.voucherPage;
  const shallow = (x) => x.replace(/(src|href)="\.\.\//g, '$1="/');
  const swap = (x, a, b) => { if (!x.includes(a)) throw new Error(`gift page: marker not found: ${a}`); return x.replace(a, b); };
  let body = shallow(tail);
  body = swap(body, '<!-- ============ TOUR DETAIL (rendered by assets/tour.js) ============ -->\n<div id="tour-detail-root"></div>',
    '<!-- ============ GIFT VOUCHER PAGE (rendered by assets/gift-page.js) ============ -->\n<div id="gift-root" class="gift-page"></div>');
  body = swap(body, `window.MS_TOUR_ID = 'gerlach';`, `window.MS_PAGE = 'poukaz';\n  window.MS_PAGE_ALT = ${JSON.stringify(alt)};`);
  if (locale.code !== 'sk') body = swap(body, '<script src="/content.js"></script>', `<script src="/${locale.prefix}content.js"></script>`);
  // Everything on the first screen is rendered by script, so the browser only
  // finds the hero photos (and the Christmas font, normally added by voucher.js)
  // after every script has run. Ask for them up front. Keep the srcset/sizes in
  // step with heroSrcset/HERO_SIZES in assets/gift-page.js, or phones fetch twice.
  const u = (src) => encodeURI('/' + src);
  const photo = P.hero.photo.src;
  const sized = (w) => u(photo.replace(/\.webp$/i, `-${w}.webp`));
  const early = [
    ...(() => {
      const bg = typeof P.hero.background === 'string' ? { src: P.hero.background } : P.hero.background;
      if (!bg) return [];
      // media= mirrors the <picture> in gift-page.js, so each screen fetches one file.
      // Preloaded but NOT high priority: it is a backdrop (full-screen images
      // never count as LCP; the headline does), and at high priority its ~125 KB
      // held back the CSS, scripts and headline on phones.
      return bg.mobile
        ? [`<link rel="preload" as="image" href="${u(bg.mobile)}" media="(max-width: 767px)" />`,
           `<link rel="preload" as="image" href="${u(bg.src)}" media="(min-width: 768px)" />`]
        : [`<link rel="preload" as="image" href="${u(bg.src)}" />`];
    })(),
    `<link rel="preload" as="image" href="${u(photo)}" imagesrcset="${sized(720)} 720w, ${sized(960)} 960w, ${u(photo)} 1360w" imagesizes="(min-width: 1024px) min(38vw, 30rem), min(calc(100vw - 75px), 450px)" fetchpriority="high" />`,
    '<link rel="stylesheet" href="/assets/fonts/xmas.css" data-xmas-fonts />',
  ].filter(Boolean).join('\n');
  body = swap(body, '<link rel="stylesheet" href="/assets/voucher.css" />', `${early}\n<link rel="stylesheet" href="/assets/voucher.css" />\n<link rel="stylesheet" href="/assets/gift-page.css" />`);
  body = swap(body, '<script src="/assets/tour.js"></script>', '<script src="/assets/gift-page.js"></script>\n<script src="/assets/tour.js"></script>');
  let top = shallow(headTop);
  if (locale.code !== 'sk') top = top.replace('<html lang="sk">', `<html lang="${C.meta.lang}">`);
  return top + giftSeoBlock(P, C, locale) + '\n' + body;
}

/* ---- LP pages (index.html / thank-you.html): SK root files are the single
   source; the PL copies are stamped from them with locale rewrites. ---- */
function buildLpPage(srcName, C, locale) {
  let html = readFileSync(join(root, srcName), 'utf8');
  html = html.replace('<html lang="sk">', `<html lang="${C.meta.lang}">`);
  // Drop the SK source's hand-written preview meta — noindexTag re-injects the
  // right one below, so keeping this would emit the directive twice.
  html = html.replace(/<!-- PREVIEW ONLY[\s\S]*?-->\s*<meta name="robots"[^>]*>\s*/, '');
  // Shared root assets: the PL copy lives in /pl/, so it reaches them with one
  // hop up. `content.js` stays relative — under /pl/ it already resolves to the
  // locale's own copy, which is what we want.
  html = html.replace('<script src="main.js"></script>', '<script src="../main.js"></script>');
  html = html.replace(/(src|href)="brand_assets\//g, '$1="../brand_assets/');

  if (srcName === 'index.html') {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(C.meta.siteTitle)}</title>`);
    html = html.replace(/(<meta name="description" content=")[^"]*(" \/>)/, `$1${esc(C.meta.metaDescription)}$2`);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1${C.site.baseUrl}/${locale.prefix}index.html$2`);
    // Strip the SK-only commented hreflang instructions; inject the real trio + noindex.
    html = html.replace(/<!-- hreflang: ENABLE AT POLISH LAUNCH[\s\S]*?-->/, '');
    // The OG/Twitter block is hand-written in the SK source; repoint the parts
    // that are locale-specific so the PL copy doesn't advertise the SK URL.
    html = html.replace(/(<meta property="og:locale" content=")[^"]*(" \/>)/, `$1${esc(C.site.ogLocale || 'pl_PL')}$2`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*(" \/>)/, `$1${C.site.baseUrl}/${locale.prefix}$2`);
    html = html.replace(/(<meta property="og:title" content=")[^"]*(" \/>)/, `$1${esc(C.meta.siteTitle)}$2`);
    html = html.replace(/(<meta name="twitter:title" content=")[^"]*(" \/>)/, `$1${esc(C.meta.siteTitle)}$2`);
    html = html.replace(/(<meta property="og:description" content=")[^"]*(" \/>)/, `$1${esc(C.meta.metaDescription)}$2`);
    html = html.replace(/(<meta name="twitter:description" content=")[^"]*(" \/>)/, `$1${esc(C.meta.metaDescription)}$2`);
    html = html.replace('</title>', `</title>${noindexTag(locale)}${hreflangBlock(C.site.baseUrl, 'index.html')}`);
  } else {
    // thank-you.html — already noindex; just localize the title.
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(C.thankYou.title.replace(/!$/, ''))} — ${esc(C.site.name)}</title>`);
  }
  return html;
}

/* ---- generate ---- */
const sitemapUrls = [];
// Gift-voucher page per language, e.g. { sk: 'darcekovy-poukaz', pl: 'pl/bon-podarunkowy' }.
const giftAlt = {};
// A language gets the page only while its voucherPromo is enabled: voucher.js
// (the form) stays off otherwise, so the page's buttons would do nothing.
// Without a twin, the language switcher falls back to that language's homepage.
const hasGiftPage = (C) => Boolean(C.voucherPage && C.voucherPromo && C.voucherPromo.enabled);
for (const l of locales) { const C = loadContent(l.contentFile); if (hasGiftPage(C)) giftAlt[l.code] = l.prefix + cleanSlug(C.voucherPage.slug); }
for (const locale of locales) {
  const C = loadContent(locale.contentFile);
  const outTours = join(root, locale.prefix, 'tury');
  mkdirSync(outTours, { recursive: true });

  if (locale.generateLp) {
    copyFileSync(join(root, locale.contentFile), join(root, locale.prefix, 'content.js'));
    writeFileSync(join(root, locale.prefix, 'index.html'), buildLpPage('index.html', C, locale));
    writeFileSync(join(root, locale.prefix, 'thank-you.html'), buildLpPage('thank-you.html', C, locale));
    console.log(`✓ ${locale.prefix}content.js + ${locale.prefix}index.html + ${locale.prefix}thank-you.html`);
  }

  const indexable = locale.code === 'sk' || PL_INDEXABLE;
  // Match the LP canonical exactly: the root form, not the /index.html duplicate.
  if (indexable) sitemapUrls.push(`${C.site.baseUrl}/${locale.prefix}`);
  // Legal pages are generated by build-legal-pages.mjs but belong in the same
  // sitemap; they are indexable and Ads reviewers look for them.
  if (indexable && C.legal) {
    for (const doc of [C.legal.privacy, C.legal.imprint]) {
      sitemapUrls.push(`${C.site.baseUrl}/${locale.prefix}${doc.slug}`);
    }
  }
  if (hasGiftPage(C)) {
    writeFileSync(join(root, locale.prefix, C.voucherPage.slug), buildGiftPage(C, locale, giftAlt));
    if (indexable) sitemapUrls.push(`${C.site.baseUrl}/${locale.prefix}${cleanSlug(C.voucherPage.slug)}`);
    console.log(`✓ ${locale.prefix}${C.voucherPage.slug}  (gift-voucher page)`);
  }
  for (const t of C.tours) {
    if (!t.slug) { console.warn(`skip (no slug): ${t.id}`); continue; }
    writeFileSync(join(outTours, `${t.slug}.html`), buildTourPage(t, C, locale));
    if (indexable) sitemapUrls.push(`${C.site.baseUrl}/${locale.prefix}tury/${t.slug}.html`);
    console.log(`✓ ${locale.prefix}tury/${t.slug}.html  (${t.name})`);
  }
}

/* ---- sitemap.xml + robots.txt (SK content drives baseUrl) ---- */
const site = loadContent('content.js').site;
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'sitemap.xml'), sitemap);
console.log('✓ sitemap.xml' + (PL_INDEXABLE ? ' (SK + PL)' : ' (SK only — PL noindexed)'));

writeFileSync(join(root, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${site.baseUrl}/sitemap.xml
`);
console.log('✓ robots.txt');

console.log(`\nDone. PL_INDEXABLE=${PL_INDEXABLE}${PL_INDEXABLE ? '' : ' — flip to true at Polish launch (and uncomment the hreflang block in index.html).'}`);
