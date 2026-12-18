# The Good Find

Site assets for thegoodfind-woad.vercel.app (A KCNP LLC Brand).

## URLs and SEO

Pages use real paths (`/blog/<slug>`, `/garden`, ...). `vite build` writes a static `index.html` per route with its own title, description, canonical and Open Graph tags, plus `sitemap.xml`; `public/robots.txt` points to it. Old hash links (`/#/blog/<slug>`) are rewritten client-side to the real path.

Optional build env vars: `VITE_PINTEREST_TAG_ID` (numeric Pinterest tag ID, injects the Pinterest tag when set), `VITE_DISABLE_VERCEL_ANALYTICS=1` (omit the Vercel Web Analytics script).
