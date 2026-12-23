/**
 * Pure, strictly-typed JSON-LD and URL helpers for Basic, Advanced, and AI SEO.
 *
 * Uses a single connected @graph per page with stable @id references so search
 * engines and AI answer engines resolve entity relationships cleanly.
 */

import { seoConfig, type WebPageSchemaType } from '../data/seo';
import { seoDefaults, siteConfig } from '../data/site';
import { tariffData } from '../data/tariffs';
import type { VehicleClass } from '../data/vehicles';
import type { ServiceOffering } from '../data/services';

export type JsonLdNode = Record<string, unknown>;

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function normalizeOrigin(site: URL | string | undefined): string {
  const raw = typeof site === 'string' ? site : site?.toString();
  const clean = raw?.trim() || seoConfig.fallbackSiteUrl;
  return clean.replace(/\/+$/, '');
}

export function buildCanonicalUrl(pathname: string, origin: string): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalizedPath, `${origin}/`).toString();
}

export function buildEntityIds(origin: string) {
  return {
    organization: `${origin}/#organization`,
    website: `${origin}/#website`,
  } as const;
}

export function buildOrganizationSchema(params: {
  origin: string;
  imageUrl: string;
  logoUrl: string;
}): JsonLdNode {
  const ids = buildEntityIds(params.origin);
  const { geo, socialProfiles } = seoConfig;

  const effectiveLatitude = geo.latitude ?? siteConfig.location.geo?.latitude ?? null;
  const effectiveLongitude = geo.longitude ?? siteConfig.location.geo?.longitude ?? null;
  const usingDefaultLocation = Boolean(siteConfig.location.geo);
  const city = geo.city || (usingDefaultLocation ? 'Tiruchirappalli' : null);
  const region = geo.region || (usingDefaultLocation ? 'Tamil Nadu' : null);
  const postalCode = geo.postalCode || (usingDefaultLocation ? '620016' : null);
  const streetAddress = siteConfig.location.address
    ? usingDefaultLocation
      ? '2/162, Navalpet Burma Colony, Navalpatu'
      : siteConfig.location.address
    : null;

  const hasAddressFields = Boolean(streetAddress || city || region || postalCode);

  const node: JsonLdNode = {
    '@type': 'TravelAgency',
    '@id': ids.organization,
    name: `${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    alternateName: siteConfig.brandName,
    description: seoDefaults.defaultDescription,
    url: `${params.origin}/`,
    image: params.imageUrl,
    logo: {
      '@type': 'ImageObject',
      url: params.logoUrl,
    },
    serviceType: tariffData.map((row) => `${row.associatedVehicle} rental`),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Vehicle Rental Rates',
      itemListElement: tariffData.map((row) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: row.associatedVehicle,
          description: `${row.seatCategoryLabel} · AC ₹${row.acRatePerKm}/km · Non-AC ₹${row.nonAcRatePerKm}/km · Driver Bata ₹${row.driverAllowancePerDay}/day`,
        },
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: row.nonAcRatePerKm,
          priceCurrency: 'INR',
          unitText: 'per km',
        },
      })),
    },
    ...(siteConfig.phoneDisplay ? { telephone: siteConfig.phoneDisplay } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    ...(siteConfig.openingHours ? { openingHours: siteConfig.openingHours } : {}),
    ...(geo.priceRange ? { priceRange: geo.priceRange } : {}),
    ...(siteConfig.phoneNumbers.length > 0
      ? {
          contactPoint: siteConfig.phoneNumbers.map((entry) => ({
            '@type': 'ContactPoint',
            telephone: entry.display,
            contactType: 'reservations',
          })),
        }
      : {}),
    ...(hasAddressFields
      ? {
          address: {
            '@type': 'PostalAddress',
            ...(streetAddress ? { streetAddress } : {}),
            ...(city ? { addressLocality: city } : {}),
            ...(region ? { addressRegion: region } : {}),
            ...(postalCode ? { postalCode } : {}),
            addressCountry: geo.country,
          },
        }
      : {}),
    ...(effectiveLatitude !== null && effectiveLongitude !== null
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: effectiveLatitude,
            longitude: effectiveLongitude,
          },
        }
      : {}),
    ...(geo.serviceAreas.length > 0
      ? {
          areaServed: geo.serviceAreas.map((name) => ({
            '@type': 'Place',
            name,
          })),
        }
      : {}),
    ...(siteConfig.location.googleMapsUrl ? { hasMap: siteConfig.location.googleMapsUrl } : {}),
    ...(socialProfiles.length > 0 ? { sameAs: socialProfiles } : {}),
  };

  return node;
}

export function buildWebSiteSchema(origin: string): JsonLdNode {
  const ids = buildEntityIds(origin);
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${origin}/`,
    name: `${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    description: seoDefaults.defaultDescription,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ids.organization,
    },
  };
}

export function buildWebPageSchema(params: {
  origin: string;
  canonicalUrl: string;
  title: string;
  description: string;
  schemaType?: WebPageSchemaType;
  hasBreadcrumb?: boolean;
}): JsonLdNode {
  const ids = buildEntityIds(params.origin);
  return {
    '@type': params.schemaType ?? 'WebPage',
    '@id': `${params.canonicalUrl}#webpage`,
    url: params.canonicalUrl,
    name: params.title,
    description: params.description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': ids.website,
    },
    about: {
      '@id': ids.organization,
    },
    ...(params.hasBreadcrumb
      ? { breadcrumb: { '@id': `${params.canonicalUrl}#breadcrumb` } }
      : {}),
  };
}

export function buildBreadcrumbSchema(
  origin: string,
  canonicalUrl: string,
  items: readonly BreadcrumbItem[]
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path, origin),
    })),
  };
}

export function buildFleetItemListSchema(
  origin: string,
  vehicles: readonly VehicleClass[]
): JsonLdNode {
  const ids = buildEntityIds(origin);
  return {
    '@type': 'ItemList',
    '@id': `${origin}/fleet/#fleet-list`,
    name: `${siteConfig.brandName} Vehicle Fleet`,
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((vehicle, idx) => {
      const tariff = tariffData.find((t) => t.id === vehicle.tariffId);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: vehicle.name,
          description: vehicle.description,
          url: `${origin}/fleet/#${vehicle.id}`,
          provider: { '@id': ids.organization },
          ...(tariff
            ? {
                offers: [
                  {
                    '@type': 'Offer',
                    name: `${vehicle.name} (Non-AC)`,
                    price: tariff.nonAcRatePerKm,
                    priceCurrency: 'INR',
                    unitText: 'per km',
                  },
                  {
                    '@type': 'Offer',
                    name: `${vehicle.name} (AC)`,
                    price: tariff.acRatePerKm,
                    priceCurrency: 'INR',
                    unitText: 'per km',
                  },
                ],
              }
            : {}),
        },
      };
    }),
  };
}

export function buildServicesItemListSchema(
  origin: string,
  services: readonly ServiceOffering[]
): JsonLdNode {
  const ids = buildEntityIds(origin);
  return {
    '@type': 'ItemList',
    '@id': `${origin}/services/#service-list`,
    name: `${siteConfig.brandName} Travel Services`,
    numberOfItems: services.length,
    itemListElement: services.map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        url: `${origin}/services/#${service.anchor}`,
        provider: { '@id': ids.organization },
      },
    })),
  };
}

/**
 * Reusable FAQPage schema builder for Advanced / AI SEO (AEO).
 * Wire this only after the client confirms the exact Q&A copy shown on-page.
 */
export function buildFaqSchema(canonicalUrl: string, items: readonly FaqEntry[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: items.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };
}

export function buildPageGraph(nodes: readonly JsonLdNode[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
