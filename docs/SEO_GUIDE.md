# SEO Guide — Basic, Advanced/Local & AI SEO

This repository ships with a complete, factual, code-verified SEO stack for **MD HOLIDAYS — Tours and Travels** (`https://mdholidays.net`, Tiruchirappalli, Tamil Nadu).

All structured data, FAQs, and AI discovery endpoints derive directly from the confirmed source-of-truth modules (`src/data/site.ts`, `src/data/vehicles.ts`, `src/data/tariffs.ts`, `src/data/services.ts`, `src/data/faq.ts`, `src/data/seo.ts`).

## What Is Active Right Now

### 1. Basic & Technical SEO
- **Local geo-targeted metadata:** Centralized `<title>` (≤ 60 chars) and `<meta name="description">` per route in [`src/data/seo.ts`](../src/data/seo.ts) targeting Tiruchirappalli / Trichy without keyword stuffing
- **Canonical & robots hygiene:** Consistent trailing-slash canonical URLs, `index, follow, max-image-preview:large, max-snippet:-1` on public pages, `noindex, follow` on `/404.html`, and `X-Robots-Tag: noindex, nofollow` on `/api/*` responses in [`worker/index.ts`](../worker/index.ts)
- **Cloudflare headers ([`public/_headers`](../public/_headers)):** Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), immutable caching on `/_astro/*`, and proper `Content-Type` / cache headers for `robots.txt`, `llms.txt`, `llms-full.txt`, `ai-info.json`, `site.webmanifest`, and XML sitemaps
- **XML sitemap with `lastmod`:** Generated at `/sitemap-index.xml` (excludes `/tariff/` redirect and `/404.html`)
- **Open Graph & Twitter cards:** Default optimized `1200×630` JPEG share image (`og:image:type`, dimensions, alt text) and `180×180` PNG `apple-touch-icon` on every route
- **Dynamic [`/robots.txt`](../src/pages/robots.txt.ts):** Allows public pages, disallows `/api/`, includes AI crawler rules, and references `https://mdholidays.net/sitemap-index.xml`

### 2. Advanced & Local SEO
- **Local geo meta tags:** `geo.region` (`IN-TN`), `geo.placename` (`Tiruchirappalli`), `geo.position`, and `ICBM` derived from verified coordinates (`10.7399057, 78.780828`)
- **Connected `@graph` JSON-LD ([`src/utils/seo.ts`](../src/utils/seo.ts)):**
  - `TravelAgency` (`#organization`) with verified address, `GeoCoordinates`, `areaServed` (`Tiruchirappalli`, `Tamil Nadu`), `hasMap`, auto-derived `priceRange` (`₹13–₹30/km`), `contactPoint` entries for both phones, `potentialAction` (`ReserveAction` → `/contact/`), and `hasOfferCatalog` listing **both AC and Non-AC** per-km rates
  - `WebSite` (`#website`), page-specific types (`WebPage`, `AboutPage`, `CollectionPage`, `ContactPage`), and `BreadcrumbList` (`#breadcrumb`)
  - `ItemList` of `Service` + AC/Non-AC `Offer` entries on `/fleet/` and `/services/`
  - `OfferCatalog` on `/pricing/`
  - `ImageGallery` + `ImageObject[]` on `/gallery/`
- **Optional verification & analytics hooks:** `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`, `PUBLIC_SOCIAL_PROFILES` (`sameAs`), `PUBLIC_OPENING_HOURS`, and `PUBLIC_GA4_ID` (zero bytes emitted until configured)

### 3. AI SEO (GEO / AEO)
- **Verified on-page FAQ + `FAQPage` schema:** Zero-JS `<details>`/`<summary>` accordion ([`FaqSection.astro`](../src/components/shared/FaqSection.astro)) rendered on `/` (top 5 Q&As) and `/pricing/` (all 7 Q&As) from [`src/data/faq.ts`](../src/data/faq.ts), matching `FAQPage` JSON-LD 1:1
- **`/llms.txt`** ([`src/pages/llms.txt.ts`](../src/pages/llms.txt.ts)): concise LLM-friendly summary with fleet, confirmed AC/Non-AC rates, Driver Bata, services, FAQ excerpts, Trichy address, Google Maps/Directions links, and `Last updated` date
- **`/llms-full.txt`** ([`src/pages/llms-full.txt.ts`](../src/pages/llms-full.txt.ts)): full markdown reference with vehicle details, rate table, billing terms, services, and all FAQs
- **`/ai-info.json`** ([`src/pages/ai-info.json.ts`](../src/pages/ai-info.json.ts)): structured JSON summary with CORS `*` for AI agents and answer-engine consumers
- **AI crawler control:** Toggle `PUBLIC_AI_CRAWLERS=allow` (default) or `disallow` in `.env` / deployment vars to control `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `CCBot`, and `Applebot-Extended`

## Stepping Down a Tier (If Needed)
Set `PUBLIC_SEO_TIER` to `basic`, `advanced`, or `ai` (default). Use `PUBLIC_AI_CRAWLERS=disallow` if a client wants to opt out of AI crawler indexing while keeping standard search indexing enabled.

## Post-Launch Client Checklist
- [ ] Verify live `https://mdholidays.net` DNS & SSL (and 301 `www` → apex or vice versa)
- [ ] Add `PUBLIC_GOOGLE_SITE_VERIFICATION` & `PUBLIC_BING_SITE_VERIFICATION`, then submit `https://mdholidays.net/sitemap-index.xml` to Google Search Console and Bing Webmaster Tools
- [ ] Confirm and add `PUBLIC_OPENING_HOURS`
- [ ] Add verified social & Google Business Profile URLs to `PUBLIC_SOCIAL_PROFILES`
- [ ] Add `PUBLIC_GA4_ID` if client wants Google Analytics 4 tracking
- [ ] Verify spelling consistency for `Navalpatu` / `Navalpattu` in the official address / Google Business Profile listing
- [ ] Future expansion (separate scope): dedicated Trichy route/service landing pages (e.g., Trichy airport transfer, temple tour circuits), Google Business Profile review links, and original owner photographs for the Sedan
