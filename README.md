# MD HOLIDAYS — Tours and Travels

Static website for **MD HOLIDAYS — Tours and Travels**, built with Astro, strict TypeScript, Tailwind CSS v4, and Lucide Icons.

## Screenshots

| Home | Vehicles |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Vehicles page](docs/screenshots/fleet.png) |

| Pricing | Services |
| --- | --- |
| ![Pricing page](docs/screenshots/pricing.png) | ![Services page](docs/screenshots/services.png) |

## Pages

- **Home** (`/`) — Hero overview, fleet showcase, pricing preview, travel services, and quick quote builder
- **About** (`/about`) — Fleet overview and billing summary
- **Vehicles** (`/fleet`) — 5 confirmed vehicles (`04` to `21` passengers) with category filters
- **Pricing** (`/pricing`, `/tariff` redirect) — AC/Non-AC per-km rates, Driver Bata, and toll/parking terms
- **Services** (`/services`) — Devotional trips, airport transfers, package tours, outstation, family events, and group charters
- **Gallery** (`/gallery`) — Filterable vehicle gallery with accessible keyboard lightbox
- **Contact** (`/contact`) — Validated enquiry form sending via Cloudflare Worker + Resend API, with WhatsApp, `mailto:`, and clipboard fallback
- **Location** (`/location`) — Office details and Google Maps integration

## Fleet & Tariff

| Capacity | Vehicle | AC / km | Non-AC / km | Driver Bata / day |
| --- | --- | --- | --- | --- |
| 04 Passengers | 4-seater Sedan | ₹14 | ₹13 | ₹500 |
| 09 Passengers | 9-seater Tavera | ₹17 | ₹16 | ₹500 |
| 14 Passengers | 14-seater Tempo Traveller | ₹24 | ₹23 | ₹600 |
| 17 Passengers | 17-seater Mahindra Tourister | ₹23 | ₹22 | ₹700 |
| 21 Passengers | 21-seater High-Tech Coach | ₹30 | ₹26 | ₹700 |

> Toll charges and parking charges are paid by the customer.

## Project Structure

```text
├── docs/screenshots/      # README preview screenshots
├── public/                # Static favicon
├── src/
│   ├── assets/            # Brand logo and optimized vehicle/road images
│   ├── components/
│   │   ├── home/          # Landing page sections
│   │   ├── layout/        # Header, mobile drawer, footer
│   │   └── shared/        # Reusable logo, CTA, tariff table, specs, location, splash
│   ├── data/              # Typed fleet, tariffs, services, navigation, gallery, site config
│   ├── layouts/           # BaseLayout (SEO, JSON-LD, view transitions, motion)
│   ├── pages/             # Static Astro routes
│   ├── styles/            # Design tokens and Tailwind CSS v4 utilities
│   └── utils/             # Client-side validation and WhatsApp/mailto formatters
├── worker/
│   └── index.ts           # Cloudflare Worker API (/api/contact) sending mail via Resend
├── .env.example           # Optional contact, Google Maps & Resend configuration
├── astro.config.mjs       # Astro static build & sitemap config
├── tsconfig.json          # Strict TypeScript configuration
└── wrangler.jsonc         # Cloudflare static assets deployment config
```

## Development

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Run astro check
npm run build    # Typecheck and build static output to dist/
npm run preview  # Preview production build
```

## Configuration

Copy `.env.example` to `.env` to configure `SITE_URL` and override optional `PUBLIC_*` contact, WhatsApp, email, opening hours, and Google Maps variables (default phone numbers, WhatsApp, email, and Maps location live in [`src/data/site.ts`](src/data/site.ts)).

### Contact Form Email Delivery (Cloudflare Worker + Resend)

The `/api/contact` serverless endpoint in [`worker/index.ts`](worker/index.ts) sends trip enquiries to `CONTACT_TO_EMAIL` (`travelsmdholidays@gmail.com`) via Resend's HTTP API (with no raw SMTP socket dependency on Cloudflare Workers).

Configure secrets/vars in Cloudflare before deploying:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_FROM_EMAIL   # e.g. MD HOLIDAYS via Qryptex <verified-sender@qryptex.in>
```

For local testing with Wrangler, add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to `.dev.vars` (gitignored). If these variables are not configured, `/api/contact` returns `503` and the contact form automatically falls back to WhatsApp, `mailto:`, and clipboard copy.

## Image Licensing

Vehicle and road photographs in `src/assets/images/` include owner-supplied photographs and Wikimedia Commons category representations (CC BY / CC BY-SA). Attributions and licenses are documented in [`src/data/images.ts`](src/data/images.ts).
