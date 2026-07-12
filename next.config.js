/**
 * next.config.js — configured for STATIC EXPORT (Hostinger shared hosting).
 *
 * `output: 'export'` makes `npm run build` write a plain HTML/CSS/JS site
 * into the /out folder. No Node.js server is needed — you can upload /out
 * to any web host (Hostinger File Manager, cPanel, Netlify drop, etc.).
 *
 * Because there is no server:
 *   - No SSR at request time, no API routes, no Server Actions.
 *   - The Next.js image optimizer is unavailable, so images must be
 *     `unoptimized` (they are served as-is, like a normal <img>).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site into /out
  output: 'export',

  // No image-optimization server on shared hosting
  images: {
    unoptimized: true,
  },

  // Emit `about/index.html` style URLs instead of `about.html`.
  // Shared hosts (Apache) serve folder/index.html automatically, so links
  // keep working without any server rewrites. It also makes URLs end with
  // a slash consistently — good for canonical URLs / SEO.
  trailingSlash: true,

  // ── Deploying to a SUBFOLDER? ─────────────────────────────────────────
  // If the site will live at https://yourdomain.com/bmi/ instead of the
  // domain root, uncomment BOTH lines below (use your folder name), then
  // rebuild. All asset and link paths will be prefixed automatically.
  //
  // basePath: '/bmi',
  // assetPrefix: '/bmi',
};

module.exports = nextConfig;
