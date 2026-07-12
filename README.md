# BMI Calculator

A production-ready, SEO-optimized BMI calculator built with **Next.js (App
Router) + React + Tailwind CSS**, configured for **static export** so it can
be hosted on Hostinger shared hosting (or any web host) with no Node.js
server — just upload files.

## File structure

```
BMI Calculator/
├── app/
│   ├── layout.js            # Root layout: fonts + Metadata API (title, OG, canonical...)
│   ├── page.js              # The page: calculator + SEO content + JSON-LD schemas
│   ├── globals.css          # Tailwind + focus/motion accessibility tweaks
│   └── icon.svg             # Favicon (Next serves it automatically)
├── components/
│   ├── BmiCalculator.jsx    # The interactive calculator ('use client')
│   └── BmiGauge.jsx         # Color-coded BMI scale with sliding marker
├── lib/
│   ├── bmi.js               # All BMI math, WHO categories, unit conversions
│   ├── faq.js               # FAQ content (renders on page AND feeds JSON-LD)
│   └── site.js              # ⚠️ SITE_URL — change to your domain!
├── public/
│   ├── robots.txt           # ⚠️ contains your domain — update it
│   ├── sitemap.xml          # ⚠️ contains your domain — update it
│   └── og-image.png         # 1200×630 social share preview
├── next.config.js           # output: 'export' + unoptimized images
├── tailwind.config.js       # brand color + card shadow
├── postcss.config.js
└── package.json
```

## Before you deploy — 3 replacements

Search the project for `yourdomain.com` and replace with your real domain in:

1. [lib/site.js](lib/site.js) — `SITE_URL` (drives canonical URL + Open Graph)
2. [public/robots.txt](public/robots.txt) — the `Sitemap:` line
3. [public/sitemap.xml](public/sitemap.xml) — the `<loc>` URL

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build the static site

```bash
npm run build
```

Because `next.config.js` has `output: 'export'`, this creates an **`out/`
folder** containing the entire site as plain files:

```
out/
├── index.html       ← the entry point
├── robots.txt
├── sitemap.xml
├── og-image.png
├── icon.svg
├── 404.html
└── _next/           ← CSS + JS bundles (must be uploaded too!)
```

You can preview the exact exported site with `npm run serve-out`.

## Deploy to Hostinger (File Manager, no SSH)

1. **Build** on your computer: `npm run build` → you get the `out/` folder.
2. **Zip the CONTENTS of `out/`** (select everything *inside* `out/` — not
   the `out` folder itself — and compress to e.g. `site.zip`). This matters:
   if you zip the folder, your site ends up at `/out/` on the server.
3. In Hostinger's **hPanel → Files → File Manager**, open **`public_html/`**
   (this is your domain's web root — Apache automatically serves
   `index.html` from here, so there is no "entry point" setting to
   configure; `index.html` *is* the entry point).
4. Delete any placeholder files Hostinger put there (e.g. `default.php`).
5. **Upload `site.zip`**, right-click it → **Extract** into `public_html/`,
   then delete the zip.
6. Verify `public_html/` now directly contains `index.html`, `_next/`,
   `robots.txt`, `sitemap.xml`. Visit your domain — done.

### Deploying to a subfolder instead (e.g. yourdomain.com/bmi/)

1. Uncomment `basePath: '/bmi'` and `assetPrefix: '/bmi'` in
   [next.config.js](next.config.js) (use your folder name).
2. Update `SITE_URL` in [lib/site.js](lib/site.js) to include the folder.
3. Rebuild (`npm run build`) and upload the contents of `out/` into
   `public_html/bmi/`.

> Why not "relative" paths? Next.js resolves assets from absolute paths at
> runtime (dynamic chunks, fonts, CSS), so the supported way to serve from a
> subfolder is `basePath` — it bakes the folder into every URL at build
> time, which is more reliable than `./` relative paths.

### Updating the site later

Rebuild locally, then re-upload — overwrite `index.html` and replace the
`_next/` folder (delete the old `_next/` first to avoid stale files piling
up; old filenames are hashed and never reused).

## After deploying — SEO checklist

- [ ] Visit `https://yourdomain.com/robots.txt` and `/sitemap.xml` — both load?
- [ ] Add your site to **Google Search Console** and submit `sitemap.xml`.
- [ ] Test structured data: https://search.google.com/test/rich-results
      (should detect **WebApplication** and **FAQPage**).
- [ ] Test social preview: https://www.opengraph.xyz or LinkedIn Post Inspector.
- [ ] Run **Lighthouse** (Chrome DevTools → Lighthouse) — expect high scores;
      the page ships minimal JS and self-hosted fonts.

## Where each SEO feature lives (learning map)

| Feature | File |
|---|---|
| Title, meta description, canonical, Open Graph, Twitter cards | `app/layout.js` (Metadata API) |
| JSON-LD: WebApplication + FAQPage schemas | `app/page.js` (top of file) |
| Single `<h1>`, heading hierarchy, semantic sections/table | `app/page.js` |
| FAQ content shared by page + schema (must match!) | `lib/faq.js` |
| robots.txt / sitemap.xml | `public/` (copied to `out/` as-is) |
| Core Web Vitals: self-hosted font | `app/layout.js` (`next/font`) |
| Core Web Vitals: minimal JS | only `components/*` is client-side |
