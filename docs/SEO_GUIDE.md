# SEO Foundation & Tier Guide

This site ships with a centralized, typed SEO foundation in [`src/data/seo.ts`](../src/data/seo.ts) and [`src/utils/seo.ts`](../src/utils/seo.ts) so SEO can be rolled out in stages based on client confirmation and budget.

All structured data and AI discovery files are generated directly from the confirmed site data (`src/data/site.ts`, `src/data/vehicles.ts`, `src/data/tariffs.ts`, `src/data/services.ts`) so nothing drifts when rates or vehicles change.

## Tiers Overview

### 1. Basic SEO (Active by Default)
Included out of the box with no extra cost or unverified claims:
- Centralized per-page `<title>`, `<meta name="description">`, and page schema types in `pageSeo` ([`src/data/seo.ts`](../src/data/seo.ts))
- Canonical URLs with consistent trailing slashes
- Robots meta directives (`index, follow, max-image-preview:large, max-snippet:-1`; `noindex, follow` on `/404.html`)
- Open Graph & Twitter `summary_large_image` cards with an optimized `1200×630` JPEG share image, dimensions, and alt text
- Connected JSON-LD `@graph` (`TravelAgency`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `BreadcrumbList`, and `ItemList` on `/fleet/` and `/services/`)
- Dynamic [`/robots.txt`](../src/pages/robots.txt.ts), XML sitemap (`/sitemap-index.xml`, excluding `/tariff/` and `/404.html`), custom [`/404.html`](../src/pages/404.astro), and dynamic [`/site.webmanifest`](../src/pages/site.webmanifest.ts)
- Optional Google Search Console & Bing Webmaster verification meta tags

**After client confirms domain:**
1. Set `SITE_URL` in the deployment environment (e.g., Cloudflare Pages/Workers).
2. Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and/or `PUBLIC_BING_SITE_VERIFICATION`.
3. Rebuild and submit `<SITE_URL>/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

### 2. Advanced & Local SEO (Ready to Activate)
Set `PUBLIC_SEO_TIER=advanced` and populate only verified details confirmed by the client:
- **Local SEO schema fields:** `PUBLIC_OFFICE_ADDRESS`, `PUBLIC_BUSINESS_CITY`, `PUBLIC_BUSINESS_REGION`, `PUBLIC_BUSINESS_POSTAL_CODE`, `PUBLIC_BUSINESS_COUNTRY`, `PUBLIC_GEO_LAT`, `PUBLIC_GEO_LNG`, `PUBLIC_OPENING_HOURS`, `PUBLIC_GOOGLE_MAPS_URL`, `PUBLIC_SERVICE_AREAS`, `PUBLIC_PRICE_RANGE`
- **Entity trust signals:** `PUBLIC_SOCIAL_PROFILES` (comma-separated Google Business Profile, Instagram, Facebook, YouTube URLs → populates schema `sameAs`)
- **Keyword-targeted copy:** Update `pageSeo` in [`src/data/seo.ts`](../src/data/seo.ts) and page `<h1>`/intro copy once the client approves target city and keywords
- **Analytics:** Set `PUBLIC_GA4_ID` (inert and zero bytes emitted when blank)
- **Recommended next additions (scope separately):**
  - City / route landing pages (e.g., airport transfers, temple circuits)
  - Google Business Profile setup & review collection
  - Dedicated `FAQPage` section using the built-in `buildFaqSchema()` helper in [`src/utils/seo.ts`](../src/utils/seo.ts)
  - Original vehicle photography & alt-text keyword refinement

### 3. AI SEO / GEO & AEO (Ready to Activate)
Already scaffolded and grounded in real site data:
- **`/llms.txt`** ([`src/pages/llms.txt.ts`](../src/pages/llms.txt.ts)) — concise LLM-friendly index of MD HOLIDAYS pages, confirmed fleet, rates, services, and contacts (linked via `<link rel="alternate" type="text/plain" href="/llms.txt">`)
- **`/llms-full.txt`** ([`src/pages/llms-full.txt.ts`](../src/pages/llms-full.txt.ts)) — full markdown reference with vehicle details, rate table, billing terms, and service highlights
- **AI crawler control** — toggle `PUBLIC_AI_CRAWLERS=allow` (default) or `disallow` to emit explicit directives in `robots.txt` for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `CCBot`, and `Applebot-Extended`
- **Connected `@graph` entity IDs** (`#organization`, `#website`, `#webpage`, `#breadcrumb`) for clean entity extraction by search engines and answer engines
- **Reusable `buildFaqSchema()`** in [`src/utils/seo.ts`](../src/utils/seo.ts) for verified Q&A blocks once the client approves FAQ copy

## Client Onboarding Checklist
- [ ] Confirmed production domain (`SITE_URL`)
- [ ] Primary city, service areas, and full office address
- [ ] Google Business Profile URL & map coordinates (`PUBLIC_GEO_LAT`, `PUBLIC_GEO_LNG`)
- [ ] Business opening hours (`PUBLIC_OPENING_HOURS`)
- [ ] Verified social media links (`PUBLIC_SOCIAL_PROFILES`)
- [ ] Target keywords & priority routes/services
- [ ] Approved FAQ questions & answers (for Advanced / AI SEO)
- [ ] Analytics & Search Console access (`PUBLIC_GA4_ID`, verification codes)
- [ ] Preference for AI search crawler indexing (`PUBLIC_AI_CRAWLERS`)
