/**
 * Centralized, tiered SEO configuration for MD HOLIDAYS — Tours and Travels.
 *
 * Designed so the team can enable Basic SEO immediately and activate
 * Advanced SEO or AI SEO (GEO / AEO) based on client confirmation and budget
 * simply by filling in environment variables or updating this file.
 *
 * Never add unverified claims (fake addresses, reviews, ratings, or cities).
 */

export type SeoTier = 'basic' | 'advanced' | 'ai';
export type AiCrawlerPolicy = 'allow' | 'disallow';
export type WebPageSchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'
  | 'FAQPage';

export interface PageSeoMeta {
  readonly title: string;
  readonly description: string;
  readonly schemaType?: WebPageSchemaType;
  readonly breadcrumbLabel?: string;
}

export interface SeoVerificationConfig {
  readonly google: string | null;
  readonly bing: string | null;
}

export interface SeoGeoConfig {
  readonly city: string | null;
  readonly region: string | null;
  readonly postalCode: string | null;
  readonly country: string;
  readonly latitude: number | null;
  readonly longitude: number | null;
  readonly serviceAreas: readonly string[];
  readonly priceRange: string | null;
}

export interface SeoConfig {
  readonly tier: SeoTier;
  readonly fallbackSiteUrl: string;
  readonly aiCrawlerPolicy: AiCrawlerPolicy;
  readonly verification: SeoVerificationConfig;
  readonly geo: SeoGeoConfig;
  readonly socialProfiles: readonly string[];
  readonly analytics: {
    readonly ga4Id: string | null;
  };
  readonly defaultOgImageAlt: string;
  readonly robotsIndexDirective: string;
  readonly features: {
    readonly advancedSchema: boolean;
    readonly aiDiscovery: boolean;
  };
}

function parseTier(raw: string | undefined): SeoTier {
  const value = raw?.trim().toLowerCase();
  if (value === 'basic' || value === 'advanced' || value === 'ai') return value;
  return 'ai';
}

function parseAiPolicy(raw: string | undefined): AiCrawlerPolicy {
  return raw?.trim().toLowerCase() === 'disallow' ? 'disallow' : 'allow';
}

function parseCoord(raw: string | undefined): number | null {
  if (!raw?.trim()) return null;
  const num = Number(raw.trim());
  return Number.isFinite(num) ? num : null;
}

function parseCsvList(raw: string | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

const tier = parseTier(import.meta.env.PUBLIC_SEO_TIER);
const rawCity = import.meta.env.PUBLIC_BUSINESS_CITY?.trim() || '';
const rawRegion = import.meta.env.PUBLIC_BUSINESS_REGION?.trim() || '';
const rawPostalCode = import.meta.env.PUBLIC_BUSINESS_POSTAL_CODE?.trim() || '';
const rawCountry = import.meta.env.PUBLIC_BUSINESS_COUNTRY?.trim() || 'IN';

export const seoConfig: SeoConfig = {
  tier,
  fallbackSiteUrl: 'https://mdholidays.net',
  aiCrawlerPolicy: parseAiPolicy(import.meta.env.PUBLIC_AI_CRAWLERS),
  verification: {
    google: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || null,
    bing: import.meta.env.PUBLIC_BING_SITE_VERIFICATION?.trim() || null,
  },
  geo: {
    city: rawCity || null,
    region: rawRegion || null,
    postalCode: rawPostalCode || null,
    country: rawCountry,
    latitude: parseCoord(import.meta.env.PUBLIC_GEO_LAT),
    longitude: parseCoord(import.meta.env.PUBLIC_GEO_LNG),
    serviceAreas: parseCsvList(import.meta.env.PUBLIC_SERVICE_AREAS),
    priceRange: import.meta.env.PUBLIC_PRICE_RANGE?.trim() || null,
  },
  socialProfiles: parseCsvList(import.meta.env.PUBLIC_SOCIAL_PROFILES),
  analytics: {
    ga4Id: import.meta.env.PUBLIC_GA4_ID?.trim() || null,
  },
  defaultOgImageAlt: 'MD HOLIDAYS — Tours and Travels AC and Non-AC vehicle rentals',
  robotsIndexDirective: 'index, follow, max-image-preview:large, max-snippet:-1',
  features: {
    advancedSchema: tier === 'advanced' || tier === 'ai',
    aiDiscovery: tier === 'ai',
  },
};

export const DEFAULT_LOCAL_LOCATION = {
  streetAddress: '2/162, Navalpet Burma Colony, Navalpatu',
  city: 'Tiruchirappalli',
  region: 'Tamil Nadu',
  postalCode: '620016',
  country: 'IN',
  serviceAreas: ['Tiruchirappalli', 'Tamil Nadu'] as const,
} as const;

/**
 * Single source of truth for per-page titles, descriptions, and page schema types.
 * Update these entries once the client confirms additional target routes or keywords.
 */
export const pageSeo = {
  home: {
    title: 'MD HOLIDAYS — Tours & Travels in Trichy | Vehicle Rentals',
    description:
      'Rent AC & Non-AC vehicles in Tiruchirappalli (Trichy): 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Tourister & 21-seater Coach with clear per-km rates.',
    schemaType: 'WebPage',
  },
  about: {
    title: 'About Us — Tiruchirappalli',
    description:
      'About MD HOLIDAYS — Tours and Travels in Navalpattu, Tiruchirappalli. Five confirmed AC & Non-AC vehicles from 4 to 21 passengers with transparent per-km billing and Driver Bata.',
    schemaType: 'AboutPage',
    breadcrumbLabel: 'About Us',
  },
  fleet: {
    title: 'Vehicles (4–21 Seater) in Trichy',
    description:
      'Browse 5 AC & Non-AC rental vehicles in Tiruchirappalli: 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister & 21-seater High-Tech Coach.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Vehicles',
  },
  pricing: {
    title: 'Per-Km Pricing & Rates in Trichy',
    description:
      'Transparent AC & Non-AC per-km rates in Tiruchirappalli for 4, 9, 14, 17 & 21-seater vehicles, daily Driver Bata charges, billing rules, and customer-paid toll and parking terms.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Pricing',
  },
  services: {
    title: 'Travel Services in Trichy',
    description:
      'Book devotional & temple trips, Trichy airport pickup & drop, package tours, outstation travel, wedding/family events & group charters with AC and Non-AC vehicles.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Services',
  },
  gallery: {
    title: 'Vehicle Photo Gallery',
    description:
      'View representative photos of MD HOLIDAYS rental vehicles across 4 to 21 passengers: Sedan, Tavera, Tempo Traveller, Mahindra Tourister, and High-Tech Coach.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Gallery',
  },
  contact: {
    title: 'Contact & Booking in Trichy',
    description:
      'Contact MD HOLIDAYS in Tiruchirappalli for AC & Non-AC vehicle quotes. Call, WhatsApp, email, or submit our online booking enquiry form for instant trip planning.',
    schemaType: 'ContactPage',
    breadcrumbLabel: 'Contact',
  },
  location: {
    title: 'Office Location & Map in Trichy',
    description:
      'Visit or get directions to MD HOLIDAYS — Tours and Travels at 2/162, Navalpet Burma Colony, Navalpatu, Tiruchirappalli, Tamil Nadu 620016 with embedded Google Maps.',
    schemaType: 'ContactPage',
    breadcrumbLabel: 'Location',
  },
  notFound: {
    title: 'Page Not Found',
    description:
      'The page you requested could not be found on MD HOLIDAYS — Tours and Travels.',
    schemaType: 'WebPage',
  },
} satisfies Record<string, PageSeoMeta>;

/**
 * Known AI / answer-engine crawlers managed by PUBLIC_AI_CRAWLERS in robots.txt.
 */
export const aiCrawlerUserAgents: readonly string[] = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'CCBot',
  'Applebot-Extended',
];
