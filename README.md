# Mountain Safari — Landing Page

Single-page, conversion-focused landing page for Mountain Safari (High Tatras mountain guiding). Static site, no build step: one `index.html`, one data file (`content.js`), one behavior file (`main.js`), plus a Google Apps Script backend for the booking form.

## File map

- `index.html` — all markup, design tokens (CSS custom properties), Tailwind CDN config. Contains no hard-coded copy — every visible string is hydrated at runtime from `content.js` via `data-content` attributes or rendered from array data (tours, FAQ, testimonials, process steps, gallery).
- `content.js` — every copy string and every data array (tours, FAQ, testimonials, process, footer, tracking config, Apps Script URL). This is the only file you should need to edit to update copy, prices, or config.
- `main.js` — all interactivity: nav/mobile menu, scroll reveal, tour/process/testimonial/gallery/FAQ rendering, booking modal (validation, submit, focus trap), carousel, lightbox, accordion, WhatsApp link building, GA4/Google Ads tracking calls.
- `apps-script/Code.gs` — Google Apps Script Web App: appends bookings to a Google Sheet, emails the owner(s), emails a confirmation to the customer.
- `serve.mjs` / `screenshot.mjs` — local dev server (`localhost:3000`) and Puppeteer screenshot helper, unchanged workflow.

## Local development

```bash
npm install
node serve.mjs
```

Open `http://localhost:3000`. No build step — edit `index.html`, `content.js`, or `main.js` and refresh.

### Testing the booking form without a live Apps Script

`content.js` has a `devMode: true` flag. While true, form submissions are **not** sent anywhere — `main.js` logs the payload to the console, waits ~700ms, and resolves as if the Apps Script call succeeded (so you can see the full success UI and confirm the `generate_lead` tracking event fires). Visit the page with `?mockSubmit=error` in the URL to instead exercise the error/fallback state.

**Before going live, set `devMode: false` in `content.js`** and make sure `appsScriptUrl` points at a real deployment.

## Mobile load speed (Dec 2026): keep these in place

Measured with Lighthouse mobile (the PageSpeed Insights setup): homepage LCP ~7.6 s → ~2.1 s, tour pages ~7.5 s → ~2.8–3.1 s. What does it, and what would undo it:

- **Analytics load late.** GTM and the GA4 tag start 1.5 s after window load (or at the first tap/scroll), from the inline loader in `index.html` / `tury/gerlachovsky-stit.html`. The dataLayer queue still starts at once, so no events are lost. Don't paste Google's standard snippet back in. `thank-you.html` keeps the standard snippet on purpose (its page view is the lead conversion).
- **The homepage hero shows without JavaScript.** `.hero-intro` replaces the scroll reveal on the hero copy (an opacity fade there held LCP back). `scripts/build-site.mjs` writes every `data-content` string into the deployed HTML, so the first paint already carries the right copy and language.
- **No hero jump.** `build-site.mjs` reserves room for the Christmas ticket and the Google rating chip in the hero (`.is-reserved`); heights in `voucher.css` / `trust.css`. If you restyle either, update the min-height.
- **Fonts are self-hosted** in `assets/fonts/`, trimmed to the weights used and to Latin + Latin Extended-A (SK/PL/CZ/HU/DE). A new weight or family must be added there; a Google Fonts `<link>` would bring back two extra connections.
- **Tour heroes on phones** use a portrait crop `brand_assets/<photo>-mobile.webp` (3:4 centre crop of the tour photo). A new tour needs one, or `build-tour-pages.mjs` stops with the `cwebp` command to make it.

## Screenshots

```bash
node screenshot.mjs http://localhost:3000 [label] [width] [height]
```

Saved to `./temporary screenshots/`. Width/height default to 1440×900; pass explicit values to check other breakpoints, e.g. `node screenshot.mjs http://localhost:3000 mobile 375 812`.

## Deploying the Apps Script backend

1. Create a Google Sheet to store leads.
2. Open it → **Extensions → Apps Script**, paste in the contents of `apps-script/Code.gs`.
3. Fill in the config constants at the top: `SHEET_ID` (from the Sheet's URL), `OWNER_EMAILS`.
4. **Deploy → New deployment → Web app.** Set "Execute as: Me" and "Who has access: Anyone".
5. Copy the resulting `/exec` URL into `content.js` → `appsScriptUrl`.
6. Set `devMode: false` in `content.js`.

The client intentionally POSTs with `Content-Type: text/plain;charset=utf-8` (see `submitBooking` in `main.js`) so the browser never sends a CORS preflight `OPTIONS` request — Apps Script Web Apps can't answer one. Do not change this to `application/json`.

## Deploying the site

It's three static files (plus `apps-script/` which isn't served). Upload `index.html`, `content.js`, `main.js` to any static host — Netlify, Vercel, Cloudflare Pages, GitHub Pages, or a plain S3 bucket. No build command needed.

## Setting up tracking

`content.js` → `tracking`:

- `ga4MeasurementId` — from Google Analytics 4 (Admin → Data streams).
- `googleAdsId` — your Google Ads account's conversion ID (`AW-...`).
- `convLabelLead` / `convLabelWhatsapp` — create two conversion actions in Google Ads (e.g. "Lead form" and "WhatsApp contact") and paste their `AW-.../label` values here.

While these are still placeholders (containing `XXXX`), `main.js` skips loading the real `gtag.js` script and instead logs tracking calls to the console (`[MS tracking] ...`) so you can verify the events fire at the right moments (form success, WhatsApp click) before wiring up real IDs.

## Placeholder checklist

Everything below lives in `content.js` unless noted otherwise.

- [ ] All bracketed `[...]` copy strings (paragraphs, tour descriptions, FAQ answers, testimonial quotes, footer tagline, etc.)
- [ ] `hero.bgImage`, `about.photo`, `finalCta.cutoutImage` and all `tours[].image` — currently `placehold.co` placeholders; swap for real photography (see dimensions encoded in each placeholder URL)
- [x] `testimonialsSection.items[].wistiaId` — real Wistia video testimonials wired up (Andrea, Marek, Miška); still pending real `quote` text to replace the bracketed placeholders
- [ ] `gallerySection.images` — 6 real gallery photos; slots 7–15 are `placehold.co` placeholders waiting for guide-with-client photos (localhost only — see below)
- [x] **Google reviews** — `reviews.js` (repo root, shared SK/PL) holds 9 real reviews (4 with the reviewer's own trip photos, 3 with their profile photo; files in `brand_assets/reviews/`) transcribed word for word from the Google Maps listing (no dates — Maps only shows "a month ago"), rating 5,0 / 81 and the Maps `profileUrl`. Never edit a reviewer's wording.
- [ ] **Per-tour photos** — add `gallery: [{ src, alt }, …]` to each tour (8–15 guide-with-client photos per peak). Without it a tour falls back to `tourDefaults.gallery` (placeholders, localhost only), so no photo mosaic shows live.
- [ ] **Christmas voucher promo** — `voucherPromo` copy in `[brackets]` awaits the client's texts. Orders land in their own tab **"Poukazy - M.Safari"** of the existing leads spreadsheet, with the same 7 columns as "Leads - M.Safari" (recipient + dedication go in "Správa"), and each order also adds a row to the "Provízia" tab (Zdroj "Poukaz", price from "Cenník") so voucher revenue share adds up with bookings. Voucher e-mails: the owner notification is festive on purpose (red, 🎁) so it stands out from bookings; the customer e-mail keeps the plain booking layout in Christmas red with "Vianočný darček" in the subject (final wording pending from the client). Go-live order: paste `apps-script/Code.gs` → run `setupVoucherSheet` once (creates the tab) → redeploy the live Apps Script deployment as a *new version* → `curl` the `/exec` URL and check `version` + `voucherSheet: true` → set `backendReady: true`. `build-site.mjs` refuses to publish an enabled promo while `backendReady` is false. The promo switches itself off after `endsAt`.
- [ ] `finalCta.partnerLogos` — real partner/trust logos
- [ ] `footer.guides[].phone` / `.phoneDisplay` — Anton Sedlák's and Štefan Krasňan's real phone numbers
- [ ] `footer.email` — real contact email
- [ ] `whatsapp.phone` — real WhatsApp number (digits only, country code, no `+`)
- [ ] `appsScriptUrl` — real Apps Script deployment URL (see above), and set `devMode: false`
- [ ] `tracking.ga4MeasurementId`, `tracking.googleAdsId`, `tracking.convLabelLead`, `tracking.convLabelWhatsapp`
- [ ] Brand colors in `index.html`'s `:root` CSS variables and `tailwind.config` — currently provisional (royal blue / navy / periwinkle) pending final brand guidelines
- [ ] Fonts (Sora / Playfair Display / Inter) — provisional pending brand guidelines

## Adding a Polish version later

1. Duplicate `content.js` → `content.pl.js`, keeping every key identical and translating only the string values.
2. In `index.html`, change `<script src="content.js"></script>` to `<script src="content.pl.js"></script>` (or build a small loader that picks the file based on a `?lang=pl` query param / path prefix).

No changes to `index.html` markup or `main.js` are needed beyond that — nothing in either file hard-codes Slovak copy.
