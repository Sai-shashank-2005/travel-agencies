# Aaroha Journeys — Static Marketing Website

Editorial luxury travel and chauffeur-driven mobility website for **Aaroha Journeys**, built with Astro, strict TypeScript, Tailwind CSS v4, and Lucide icons.

## Overview

This is a static marketing website showcasing:
- **8 complete pages**: Home (`/`), About Us (`/about`), Our Fleet (`/fleet`), Tour Packages (`/packages`), Destinations (`/destinations`), Services (`/services`), Gallery (`/gallery`), and Contact (`/contact`).
- **Fleet categories**: Sedan, Premium Sedan, SUV, Innova & Innova Crysta, Tempo Traveller, Mini Bus, and Tourist Coach.
- **Travel offerings**: Chauffeur-driven rentals, airport transfers, outstation journeys, domestic tours, family holidays, weekend getaways, pilgrimage tours, corporate travel, wedding transportation, group travel, and customized experiences.
- **Static enquiry workflow**: Client-side validated enquiry forms that format structured WhatsApp (`wa.me`) and `mailto:` enquiries without requiring a backend database.

> Note: The original Google Stitch reference files in `stitch_aura_chauffeur_travel_atelier/` and `aaroha_journeys_design_system.md` are preserved intact.

## Technology Stack

- **Framework**: Astro (`astro`) — static site generation (`output: 'static'`)
- **Language**: TypeScript (`astro/tsconfigs/strict`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`) + CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Icons**: Lucide (`@lucide/astro`)
- **Image Optimization**: Astro Assets (`astro:assets`) + `sharp` (automated WebP generation and responsive `srcset`)
- **SEO**: `@astrojs/sitemap`, canonical URLs, Open Graph metadata, JSON-LD `TravelAgency` schema, and `public/robots.txt`

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### TypeScript & Astro Diagnostics

```bash
npm run check
```

### Production Build

```bash
npm run build
```

This runs `astro check && astro build` and outputs the static site to `dist/`.

### Local Preview

```bash
npm run preview
```

## Project Architecture

```text
src/
  assets/
    images/              # Local high-resolution travel & fleet photography
  components/
    home/                # Homepage editorial sections
    layout/              # Header, MobileMenu, Footer
    shared/              # SectionHeading, EnquiryCTA
  data/
    site.ts              # Centralized brand & configurable contact details
    navigation.ts        # Header & footer navigation links
    images.ts            # Typed Astro ImageMetadata registry
    vehicles.ts          # 7 fleet classes & category filters
    packages.ts          # Tour package categories & itineraries
    destinations.ts      # South India destination chapters
    services.ts          # 7 core mobility & concierge services
    testimonials.ts      # Editorial testimonial entries (marked placeholder until verified)
    gallery.ts           # Gallery frames & category metadata
  layouts/
    BaseLayout.astro     # Shared HTML shell, fonts, SEO meta, reveal observer
  pages/
    index.astro          # /
    about.astro          # /about
    fleet.astro          # /fleet
    packages.astro       # /packages
    destinations.astro   # /destinations
    services.astro       # /services
    gallery.astro        # /gallery
    contact.astro        # /contact
  styles/
    tokens.css           # Design system CSS variables
    global.css           # Tailwind theme tokens, typography & motion rules
  utils/
    whatsapp.ts          # Centralized WhatsApp & mailto enquiry message builder
    validation.ts        # Client-side contact form validation
public/
  robots.txt             # Search crawler directives
```

## Contact & Business Configuration

Placeholder contact details are centralized in `src/data/site.ts` and support `PUBLIC_*` environment variables (see `.env.example`):

- `PUBLIC_CONTACT_PHONE`: Display phone number (e.g. `+91 80 0000 0000`)
- `PUBLIC_CONTACT_PHONE_HREF`: `tel:` link digits (e.g. `+918000000000`)
- `PUBLIC_WHATSAPP_NUMBER`: Digits without `+` for `wa.me` links (e.g. `919800000000`)
- `PUBLIC_CONTACT_EMAIL`: Official enquiry email address
- `PUBLIC_CONTACT_ADDRESS`: Registered office / dispatch address
- `SITE_URL`: Canonical production domain (used in `astro.config.mjs` for canonical URLs and sitemap)

Before publishing:
1. Update contact values in `.env` or directly in `src/data/site.ts`.
2. Replace sample editorial reflections in `src/data/testimonials.ts` with verified, permissioned guest reviews.

## Deployment (Vercel Static)

1. Connect the repository to Vercel (or deploy the static `dist/` output).
2. Use the default Astro static settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Configure `SITE_URL` and `PUBLIC_*` environment variables in your Vercel project settings.
