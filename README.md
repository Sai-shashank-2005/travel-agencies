# MD HOLIDAYS — Tours and Travels Website

Official static marketing website for **MD HOLIDAYS — TOURS AND TRAVELS**, built with **Astro**, **Strict TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

## Overview

- **10 Complete Pages**:
  - Home (`/`)
  - About Us (`/about`)
  - Our Fleet (`/fleet`)
  - Transparent Travel Tariffs (`/tariff`)
  - Tour Packages (`/packages`)
  - Destinations (`/destinations`)
  - Services (`/services`)
  - Gallery (`/gallery`)
  - Contact (`/contact`)
  - Location — Find Us (`/location`)
- **Official Brand Asset**: Uses the supplied MD HOLIDAYS pink logo (`src/assets/brand/md-holidays-logo.jpg`, `#dc3e78`) across header, mobile navigation, and footer while preserving its 1:1 aspect ratio.
- **Official Fleet (04–21 Passengers)**:
  - `4 Seater Sedan` (`04 PASSENGERS`)
  - `9 Seater Tavera` (`09 PASSENGERS`)
  - `14 Seater Tempo Traveller` (`14 PASSENGERS`)
  - `14 Seater Mahindra Tourister` (`14 PASSENGERS` — flagged for confirmation against the 17-seater tariff row)
  - `21 Seater High Tech Coach` (`21 PASSENGERS`)
- **Centralized Tariff Data (`src/data/tariffs.ts`)**:
  - Exact AC and Non-AC per-km rates and daily driver allowances, plus explicit customer notice: *"Important: Toll charges and parking fees are payable by the customer."*
- **Static Enquiry & WhatsApp Workflow**: Validates all 9 customer fields client-side (`src/utils/validation.ts`) and generates encoded WhatsApp (`wa.me`) and optional `mailto:` handoff messages (`src/utils/whatsapp.ts`) without requiring a backend database.

> Note: Historical reference files (`stitch_aura_chauffeur_travel_atelier/`, `aaroha_journeys_design_system.md`) remain in the repository strictly as reference and are excluded from production pages and `tsconfig.json`.

## Technology Stack

- **Framework**: Astro (`astro` v7, `output: 'static'`)
- **Language**: TypeScript (`astro/tsconfigs/strict`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Icons**: Lucide (`@lucide/astro`)
- **Image Optimization**: Astro Assets (`astro:assets`) + `sharp` (automated WebP responsive `srcset`)
- **SEO**: `@astrojs/sitemap`, canonical URLs, Open Graph metadata, JSON-LD `TravelAgency` schema, and `public/robots.txt`

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Run astro check
npm run build    # Run astro check && astro build (outputs dist/)
npm run preview  # Preview production build
```

## Business & Environment Configuration

All unverified contact and location details default cleanly to unconfirmed (`null`) in `src/data/site.ts` and can be populated via `.env` (see `.env.example`) without fabricating placeholders:

- `SITE_URL`: Verified canonical production URL (e.g. `https://mdholidays.example`)
- `PUBLIC_CONTACT_PHONE`: Verified display telephone number
- `PUBLIC_CONTACT_PHONE_HREF`: Digits/E.164 value for `tel:` links
- `PUBLIC_WHATSAPP_NUMBER`: International digits without `+` for `wa.me` links (e.g. `9198XXXXXXXX`)
- `PUBLIC_CONTACT_EMAIL`: Verified enquiry email address
- `PUBLIC_OPENING_HOURS`: Verified business hours (omitted when unset)
- `PUBLIC_OFFICE_ADDRESS`: Verified street address for `"Find Us"` (`/location`, `/contact`, Footer)
- `PUBLIC_GOOGLE_MAPS_URL`: Verified Google Maps listing URL for `"Open Google Maps"` and `"Get Directions"`
- `PUBLIC_GOOGLE_MAPS_EMBED_URL`: Verified Google Maps `<iframe>` embed URL

## Important Business Data Verification Pending

1. **14-Seater vs 17-Seater Mahindra Tourister Discrepancy**: Fleet notes list **14 Seater Mahindra Tourister**, while tariff notes list **17 Seater Mahindra Tourister** (`₹23` AC / `₹22` Non-AC / `₹700` driver allowance). Both are preserved transparently on `/fleet` and `/tariff` pending confirmation.
2. **Google Maps Listing & Street Address**: Configure `PUBLIC_OFFICE_ADDRESS`, `PUBLIC_GOOGLE_MAPS_URL`, and `PUBLIC_GOOGLE_MAPS_EMBED_URL` once the exact MD HOLIDAYS listing is confirmed.
3. **Contact Channels**: Configure `PUBLIC_CONTACT_PHONE`, `PUBLIC_WHATSAPP_NUMBER`, and `PUBLIC_CONTACT_EMAIL`.

## Deployment (Vercel Static)

1. Connect the repository to Vercel (`Framework Preset: Astro`, `Build Command: npm run build`, `Output Directory: dist`).
2. Configure `SITE_URL` and verified `PUBLIC_*` environment variables in Vercel Project Settings.
