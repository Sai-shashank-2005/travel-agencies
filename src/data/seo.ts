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
  if (value === 'advanced' || value === 'ai') return value;
  return 'basic';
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
  fallbackSiteUrl: 'https://mdholidays.example',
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

/**
 * Single source of truth for per-page titles, descriptions, and page schema types.
 * Update these entries once the client confirms target city and keywords.
 */
export const pageSeo = {
  home: {
    title: 'MD HOLIDAYS — Tours and Travels | AC & Non-AC Vehicle Rentals',
    description:
      'MD HOLIDAYS — Tours and Travels. Rent 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister, and 21-seater High-Tech Coach with clear AC and Non-AC per-kilometre pricing.',
    schemaType: 'WebPage',
  },
  about: {
    title: 'About Us',
    description:
      'About MD HOLIDAYS — Tours and Travels. Confirmed fleet of 4, 9, 14, 17, and 21-seater vehicles with AC and Non-AC per-kilometre rates and daily driver allowance.',
    schemaType: 'AboutPage',
    breadcrumbLabel: 'About Us',
  },
  fleet: {
    title: 'Vehicles',
    description:
      'MD HOLIDAYS vehicles: 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister, and 21-seater High-Tech Coach.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Vehicles',
  },
  pricing: {
    title: 'Pricing',
    description:
      'MD HOLIDAYS per-kilometre AC and Non-AC pricing for 4-seater, 9-seater, 14-seater, 17-seater, and 21-seater vehicles, plus daily driver allowance and customer-paid toll and parking rules.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Pricing',
  },
  services: {
    title: 'Services',
    description:
      'MD HOLIDAYS travel services: all devotional & pilgrimage trips, airport pickup & drop, package trips & custom tours, outstation travel, family events, and group tours.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Services',
  },
  gallery: {
    title: 'Gallery',
    description:
      'Photo gallery for MD HOLIDAYS — Tours and Travels showing representative vehicle categories across 4 to 21 passengers.',
    schemaType: 'CollectionPage',
    breadcrumbLabel: 'Gallery',
  },
  contact: {
    title: 'Contact',
    description:
      'Contact MD HOLIDAYS — Tours and Travels for 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister, and 21-seater High-Tech Coach rentals.',
    schemaType: 'ContactPage',
    breadcrumbLabel: 'Contact',
  },
  location: {
    title: 'Location',
    description:
      'MD HOLIDAYS — Tours and Travels location details and direct vehicle enquiry options.',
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
