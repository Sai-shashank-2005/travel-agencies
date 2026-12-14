# MD HOLIDAYS — Tours and Travels Website

Static website for **MD HOLIDAYS — TOURS AND TRAVELS**, built with **Astro**, **Strict TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

## Overview

- **9 Focused Pages** (unverified destination itineraries removed):
  - Home (`/`)
  - About Us (`/about`)
  - Vehicles (`/fleet`)
  - Tariff (`/tariff`)
  - Services (`/services`)
  - Tour Packages (`/packages`)
  - Gallery (`/gallery`)
  - Contact (`/contact`)
  - Location (`/location`)
- **Official Brand Identity**: Preserves the MD HOLIDAYS pink logo (`src/assets/brand/md-holidays-logo.jpg`, `#dc3e78`) and pink/charcoal palette with clean `Plus Jakarta Sans` typography.
- **Official Vehicles (04–21 Passengers)**:
  - `4 Seater Sedan` (`04 PASSENGERS`)
  - `9 Seater Tavera` (`09 PASSENGERS`)
  - `14 Seater Tempo Traveller` (`14 PASSENGERS`)
  - `14 Seater Mahindra Tourister` (`14 PASSENGERS` — kept separate from the 17-seater tariff row pending client confirmation)
  - `21 Seater High Tech Coach` (`21 PASSENGERS`)
- **Vehicle Tariff Table (`src/data/tariffs.ts`)**:
  - `4 Seater`: AC ₹14/km · Non-AC ₹13/km · Driver allowance ₹500/day
  - `9 Seater`: AC ₹17/km · Non-AC ₹16/km · Driver allowance ₹500/day
  - `14 Seater`: AC ₹24/km · Non-AC ₹23/km · Driver allowance ₹600/day
  - `17 Seater`: AC ₹23/km · Non-AC ₹22/km · Driver allowance ₹700/day *(confirmation pending)*
  - `21 Seater`: AC ₹30/km · Non-AC ₹26/km · Driver allowance ₹700/day
  - Includes clear notice: *"Toll charges and parking fees are payable by the customer."*
- **Services & Tour Packages**: Covers outstation trips, family trips, group travel, pilgrimage tours, airport transportation, and customized tour packages.
- **Static Enquiry & WhatsApp Workflow**: Validates customer fields client-side (`src/utils/validation.ts`) and prepares structured WhatsApp (`wa.me`), `mailto:`, or copyable enquiry messages (`src/utils/whatsapp.ts`) without requiring a backend database.

## Image Sources & Licensing

All AI-generated placeholder vehicle/destination graphics were replaced with verified photographs from **Wikimedia Commons** (stored in `src/assets/images/` and tracked in `src/data/images.ts`). Vehicle photos are representative category images rather than photos of the exact company-owned vehicles.

| Asset | Subject | Source (Wikimedia Commons) | Author | License |
| --- | --- | --- | --- | --- |
| `vehicle-4-sedan.jpg` | 4 Seater Sedan (Maruti Suzuki Dzire) | `File:Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG` | Biswarup Ganguly | CC BY 3.0 |
| `vehicle-9-tavera.jpg` | 9 Seater Chevrolet Tavera | `File:Chevrolet_Tavera_(depan),_Denpasar.jpg` | Sabung.hamster | CC BY-SA 4.0 |
| `vehicle-14-tempo.jpg` | 14 Seater Force Tempo Traveller | `File:Force_Traveller,_Leh-Manali_Highway.jpg` | Yann Forget | CC BY-SA 3.0 |
| `vehicle-14-tourister.jpg` | Mahindra Tourister Minibus | `File:Mahindra_Tourister,_Pune.jpg` | shankar s. | CC BY 2.0 |
| `vehicle-21-coach.jpg` | 21 Seater Tourist Mini Coach | `File:20230606_Tashkent153.jpg` | Jean Housen | CC BY-SA 4.0 |
| `hero-outstation-road.jpg` | Outstation Hill Highway | `File:Road_to_home-_uttarakhand.jpg` | Panwar Namrata | CC BY-SA 4.0 |
| `travel-mountain-journey.jpg` | Mountain Road Travel | `File:BeforeRain.jpg` | Jayanta Pal | CC BY-SA 4.0 |
| `travel-airport-pickup.jpg` | Airport Pickup & Taxi Stand | `File:BIAL-terminal-from-Taxi-Stand.jpg` | Rsrikanth05 | CC BY-SA 3.0 |
| `travel-pilgrimage.jpg` | Pilgrimage Temple Courtyard | `File:Brihadeeswarar_Temple,_Thanjavur.jpg` | Wikimedia Commons contributor | CC BY-SA |

## Technology Stack

- **Framework**: Astro (`astro` v7, `output: 'static'`)
- **Language**: TypeScript (`astro/tsconfigs/strict`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Icons**: Lucide (`@lucide/astro`)
- **Image Optimization**: Astro Assets (`astro:assets`) + `sharp` (WebP responsive `srcset`)

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Run astro check
npm run build    # Run astro check && astro build (outputs dist/)
npm run preview  # Preview production build
```

## Business & Environment Configuration

Contact and location details can be configured via `.env` (see `.env.example`):

- `SITE_URL`: Canonical production URL
- `PUBLIC_CONTACT_PHONE` / `PUBLIC_CONTACT_PHONE_HREF`: Verified telephone display & `tel:` value
- `PUBLIC_WHATSAPP_NUMBER`: International digits without `+` for `wa.me` links (e.g. `9198XXXXXXXX`)
- `PUBLIC_CONTACT_EMAIL`: Verified enquiry email address
- `PUBLIC_OPENING_HOURS`: Verified business hours
- `PUBLIC_OFFICE_ADDRESS` / `PUBLIC_GOOGLE_MAPS_URL` / `PUBLIC_GOOGLE_MAPS_EMBED_URL`: Verified office address and Google Maps links

## Pending Client Confirmations

1. **14-Seater vs 17-Seater Mahindra Tourister**: Vehicle details list **14 Seater Mahindra Tourister**, while tariff notes list **17 Seater Mahindra Tourister** (AC ₹23/km, Non-AC ₹22/km, ₹700 driver allowance). Both are kept separate until confirmed.
2. **Contact Channels & Office Location**: Configure `PUBLIC_CONTACT_PHONE`, `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_OFFICE_ADDRESS`, and Google Maps URLs in `.env`.
3. **Actual Fleet Photography**: Replace representative vehicle-category photos with photographs of the business's actual vehicles when available.
