/* ==========================================================================
   build-site.mjs — assemble the deployable site into dist/.

   The repo root doubles as the web root during local dev (serve.mjs serves
   __dirname), but it also holds source and tooling that must NEVER be
   published: apps-script/Code.gs carries the Google Sheet ID, and CLAUDE.md /
   README.md / package.json / the dev scripts are all internal.

   So deployment copies an explicit ALLOWLIST into dist/ rather than excluding
   things from the root — a denylist would silently leak anything added later.

   Run after build-tour-pages.mjs:
     node scripts/build-tour-pages.mjs && node scripts/build-site.mjs
   ========================================================================== */
import { rmSync, mkdirSync, cpSync, existsSync, readdirSync, statSync, readFileSync, writeFileSync } from 'fs';
import vm from 'vm';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';
import { createHash } from 'crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');

// Everything the browser can legitimately request. Anything absent here is
// simply not deployed.
const PUBLISH = [
  'index.html',
  'thank-you.html',
  'ochrana-osobnych-udajov.html',
  'impressum.html',
  'darcekovy-poukaz.html',
  'main.js',
  'content.js',
  'reviews.js',
  'robots.txt',
  'sitemap.xml',
  'favicon.svg',
  'favicon.ico',
  'apple-touch-icon.png',
  'site.webmanifest',
  'assets',
  'brand_assets',
  'tury',
  'pl',
];

// Belt-and-braces: if any of these ever turn up inside dist/, the build fails
// rather than publishing them.
const FORBIDDEN = ['apps-script', 'scripts', 'node_modules', 'serve.mjs', 'screenshot.mjs',
  '_verify.mjs', 'package.json', 'package-lock.json', 'CLAUDE.md', 'README.md',
  'PROPOSAL.md', 'netlify.toml', '.git', '.claude', 'content.pl.js', 'temporary screenshots'];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

let copied = 0;
const missing = [];
for (const entry of PUBLISH) {
  const src = join(root, entry);
  if (!existsSync(src)) { missing.push(entry); continue; }
  cpSync(src, join(dist, entry), { recursive: true });
  copied++;
}

for (const banned of FORBIDDEN) {
  if (existsSync(join(dist, banned))) {
    throw new Error(`REFUSING TO PUBLISH: "${banned}" ended up in dist/`);
  }
}

// dist/pl must not carry the PL source content file under its build name.
const plSrc = join(dist, 'pl', 'content.pl.js');
if (existsSync(plSrc)) throw new Error('REFUSING TO PUBLISH: pl/content.pl.js in dist/');

// Evaluate a browser data file (window.X = {...}) in a sandbox and return window.
function loadBrowserData(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(root, file), 'utf8'), sandbox, { filename: file });
  return sandbox.window;
}

// ---- Google reviews: sample data must never go live --------------------------
// reviews.js holds invented placeholder reviews until the client's Google
// Takeout export is imported. Publishing fake consumer reviews is an unfair
// commercial practice (EU Omnibus directive), so while `placeholder: true` the
// deployed file is an EMPTY list — every review component then renders nothing
// (assets/trust.js), while the rest of the site still ships normally.
const reviews = loadBrowserData('reviews.js').MS_REVIEWS || {};
if (reviews.placeholder) {
  writeFileSync(join(dist, 'reviews.js'),
    '/* Placeholder reviews withheld from the live build (scripts/build-site.mjs). */\n' +
    'window.MS_REVIEWS = { placeholder: true, items: [] };\n');
  console.log('⚠ reviews.js is still PLACEHOLDER data — published an empty review list (no rating chip / strip / review grid live).');
}

// ---- Christmas voucher promo: never ship a form without its backend ----------
// With backendReady:false the voucher form only SIMULATES a submit, so an
// enabled promo going live would silently drop every voucher order. And the
// live Apps Script must already contain the `typ: "poukaz"` branch, or orders
// land in the booking sheet with the pre-tour gear e-mail.
for (const file of ['content.js', 'content.pl.js']) {
  const promo = (loadBrowserData(file).MS_CONTENT || {}).voucherPromo;
  if (promo && promo.enabled && !promo.backendReady) {
    throw new Error(`REFUSING TO PUBLISH: ${file} voucherPromo is enabled but backendReady is false. ` +
      'Redeploy the Apps Script with the voucher branch first (then set backendReady: true), or set enabled: false.');
  }
  // Marketing copy still waiting for the client is written as "[…]"; an enabled
  // promo must not reach the live site with those placeholders on show.
  // The gift page and the voucher thank-you wording ride on the same switch.
  const C = loadBrowserData(file).MS_CONTENT || {};
  const promoCopy = { promo, page: C.voucherPage, thankYou: C.thankYou && C.thankYou.voucher };
  const placeholders = promo && promo.enabled ? JSON.stringify(promoCopy).match(/\[[^\]"]+\]/g) : null;
  if (placeholders) {
    throw new Error(`REFUSING TO PUBLISH: ${file} voucherPromo still has ${placeholders.length} [placeholder] text(s), e.g. ${placeholders[0]}. ` +
      'Replace them with the client\'s copy, or set enabled: false.');
  }
}

function walk(dir) {
  let files = 0, bytes = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { const r = walk(p); files += r.files; bytes += r.bytes; }
    else { files++; bytes += st.size; }
  }
  return { files, bytes };
}
const { files, bytes } = walk(dist);
const html = [];
(function findHtml(dir, rel = '') {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) findHtml(p, rel + name + '/');
    else if (name.endsWith('.html')) html.push(rel + name);
  }
})(dist);

// ---- Pre-render copy: write each data-content string into the HTML ----------
// main.js / tour.js fill every [data-content] element from content.js at
// runtime, so the static fallback text in the HTML only shows before the
// scripts run. The homepage hero headline is now visible from the first paint
// (it is the mobile LCP element, see .hero-intro in index.html), so the HTML
// must already carry the real copy of the right language, or phones flash an old
// or Slovak headline. Plain-text elements only; the scripts still hydrate as
// before, so this changes nothing once they have run.
const contentCache = new Map();
function contentFor(rel) {
  const file = rel.startsWith('pl/') ? join(dist, 'pl', 'content.js') : join(dist, 'content.js');
  if (!contentCache.has(file)) {
    const sandbox = { window: {} };
    vm.runInNewContext(readFileSync(file, 'utf8'), sandbox, { filename: file });
    contentCache.set(file, sandbox.window.MS_CONTENT || {});
  }
  return contentCache.get(file);
}
const escText = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let prerendered = 0;
for (const rel of html) {
  const file = join(dist, rel);
  const C = contentFor(rel);
  const src = readFileSync(file, 'utf8');
  const out = src.replace(/(<([a-z][a-z0-9]*)\b[^>]*\sdata-content="([\w.]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, text, close) => {
    const val = key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), C);
    if (typeof val !== 'string' && typeof val !== 'number') return m;
    prerendered++;
    return open + escText(val) + close;
  });
  if (out !== src) writeFileSync(file, out);
}

// ---- Reserve the hero's script-filled rows (layout stability, CLS) ----------
// With the hero copy visible from the first paint, a phone shows the hero
// before the scripts have arrived; voucher.js (Christmas ticket) and trust.js
// (Google rating chip) then insert rows into it and push it up, a layout
// shift of ~0.16 measured on a throttled phone. Reserve their room in advance
// when they will render. The ticket depends on the date (the promo switches
// itself off after a deploy), so a tiny <head> script sets html.ms-promo-on
// only inside the window. Heights live in voucher.css / trust.css (.is-reserved).
const liveReviews = (() => {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(dist, 'reviews.js'), 'utf8'), sandbox);
  const r = sandbox.window.MS_REVIEWS || {};
  return !r.placeholder && Array.isArray(r.items) && r.items.length > 0;
})();
let reserved = 0;
for (const rel of html) {
  const file = join(dist, rel);
  let src = readFileSync(file, 'utf8');
  const before = src;
  const promo = contentFor(rel).voucherPromo;
  const SLOT = '<div id="voucher-hero-slot" class="voucher-hero-slot"></div>';
  if (src.includes(SLOT) && promo && promo.enabled && promo.heroPill) {
    const from = promo.startsAt ? Date.parse(promo.startsAt) : 0;
    const until = promo.endsAt ? Date.parse(promo.endsAt) : 8640000000000000;
    if (Date.now() <= until) {
      // The date check runs in <head>: an inline script inside <body> makes
      // Chrome paint the half-parsed hero, which then grows (a shift of its own).
      src = src.replace(SLOT, '<div id="voucher-hero-slot" class="voucher-hero-slot is-reserved"></div>')
        .replace('<head>', `<head>\n<script>(function(n){if(n>=${from}&&n<=${until})document.documentElement.classList.add('ms-promo-on')})(Date.now())</script>`);
    }
  }
  const CHIP = '<div id="hero-rating-chip" class="hero-rating-slot"></div>';
  if (liveReviews && src.includes(CHIP)) src = src.replace(CHIP, '<div id="hero-rating-chip" class="hero-rating-slot is-reserved"></div>');
  if (src !== before) { writeFileSync(file, src); reserved++; }
}

// ---- Cache-busting: stamp every local .js/.css reference with ?v=<hash> ----
// /assets/* is cached for 30 days (netlify.toml) and file names are not
// hashed, so without this a returning visitor keeps running an old tour.js /
// tour.css against new HTML for up to a month (seen on phones, 4 Dec 2026).
// HTML always revalidates, so a changed hash makes every browser fetch the
// new file — including ones already holding the stale copy.
const hashCache = new Map();
function fileHash(p) {
  if (!hashCache.has(p)) hashCache.set(p, createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 10));
  return hashCache.get(p);
}
let stamped = 0;
for (const rel of html) {
  const file = join(dist, rel);
  const dir = dirname(file);
  const src = readFileSync(file, 'utf8');
  const out = src.replace(/(\s(?:src|href)=")([^"?#]+\.(?:js|css))(")/g, (m, pre, url, post) => {
    if (/^(?:[a-z]+:)?\/\//i.test(url)) return m; // external (CDN, fonts)
    const target = url.startsWith('/') ? join(dist, url) : resolve(dir, url);
    if (!target.startsWith(dist) || !existsSync(target)) return m;
    stamped++;
    return `${pre}${url}?v=${fileHash(target)}${post}`;
  });
  if (out !== src) writeFileSync(file, out);
}

console.log(`✓ dist/ assembled — ${copied}/${PUBLISH.length} entries, ${files} files, ${(bytes / 1048576).toFixed(1)} MB`);
console.log(`✓ ${stamped} script/stylesheet references cache-busted with ?v=<hash>`);
console.log(`✓ ${html.length} HTML pages, ${prerendered} copy strings pre-rendered from content.js`);
if (missing.length) console.log(`  not present (skipped): ${missing.join(', ')}`);
console.log(`✓ hero ticket / rating chip room reserved on ${reserved} page(s)`);
console.log('✓ no source, tooling or secrets in dist/');
