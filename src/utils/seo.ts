/**
 * Pure, strictly-typed JSON-LD and URL helpers for Basic, Advanced, and AI SEO.
 *
 * Uses a single connected @graph per page with stable @id references so search
 * engines and AI answer engines resolve entity relationships cleanly.
 */

import { DEFAULT_LOCAL_LOCATION, seoConfig, type WebPageSchemaType } from '../data/seo';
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

export interface GallerySchemaEntry {
  readonly label: string;
  readonly caption: string;
  readonly imageUrl: string;
  readonly width?: number;
  readonly height?: number;
}

function getDerivedPriceRange(): string | null {
  if (seoConfig.geo.priceRange) return seoConfig.geo.priceRange;
  const allRates = tariffData.flatMap((row) => [row.nonAcRatePerKm, row.acRatePerKm]);
  if (!allRates.length) return null;
  const min = Math.min(...allRates);
  const max = Math.max(...allRates);
  return `₹${min}–₹${max}/km`;
}

function getResolvedServiceAreas(): readonly string[] {
  if (seoConfig.geo.serviceAreas.length > 0) return seoConfig.geo.serviceAreas;
  return siteConfig.location.geo ? DEFAULT_LOCAL_LOCATION.serviceAreas : [];
}

function buildOfferCatalogItems() {
  return tariffData.flatMap((row) => [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${row.associatedVehicle} (Non-AC)`,
        description: `${row.seatCategoryLabel} · Non-AC ₹${row.nonAcRatePerKm}/km · Driver Bata ₹${row.driverAllowancePerDay}/day · Toll and parking charges paid by customer.`,
      },
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: row.nonAcRatePerKm,
        priceCurrency: 'INR',
        unitText: 'per km',
        unitCode: 'KMT',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${row.associatedVehicle} (AC)`,
        description: `${row.seatCategoryLabel} · AC ₹${row.acRatePerKm}/km · Driver Bata ₹${row.driverAllowancePerDay}/day · Toll and parking charges paid by customer.`,
      },
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: row.acRatePerKm,
        priceCurrency: 'INR',
        unitText: 'per km',
        unitCode: 'KMT',
      },
    },
  ]);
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
  const city = geo.city || (usingDefaultLocation ? DEFAULT_LOCAL_LOCATION.city : null);
  const region = geo.region || (usingDefaultLocation ? DEFAULT_LOCAL_LOCATION.region : null);
  const postalCode = geo.postalCode || (usingDefaultLocation ? DEFAULT_LOCAL_LOCATION.postalCode : null);
  const streetAddress = siteConfig.location.address
    ? usingDefaultLocation
      ? DEFAULT_LOCAL_LOCATION.streetAddress
      : siteConfig.location.address
    : null;

  const hasAddressFields = Boolean(streetAddress || city || region || postalCode);
  const serviceAreas = getResolvedServiceAreas();
  const priceRange = getDerivedPriceRange();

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
      name: 'AC & Non-AC Vehicle Rental Rates',
      itemListElement: buildOfferCatalogItems(),
    },
    potentialAction: {
      '@type': 'ReserveAction',
      name: 'Request a Vehicle Quote',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${params.origin}/contact/`,
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
    },
    ...(siteConfig.phoneDisplay ? { telephone: siteConfig.phoneDisplay } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    ...(siteConfig.openingHours ? { openingHours: siteConfig.openingHours } : {}),
    ...(priceRange ? { priceRange } : {}),
    ...(siteConfig.phoneNumbers.length > 0
      ? {
          contactPoint: siteConfig.phoneNumbers.map((entry) => ({
            '@type': 'ContactPoint',
            telephone: entry.display,
            contactType: 'reservations',
            areaServed: 'IN',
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
    ...(serviceAreas.length > 0
      ? {
          areaServed: serviceAreas.map((name) => ({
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
  const serviceAreas = getResolvedServiceAreas();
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
          serviceType: `${vehicle.vehicleClass} rental`,
          description: vehicle.description,
          url: `${origin}/fleet/#${vehicle.id}`,
          provider: { '@id': ids.organization },
          ...(serviceAreas.length > 0
            ? { areaServed: serviceAreas.map((name) => ({ '@type': 'Place', name })) }
            : {}),
          ...(tariff
            ? {
                offers: [
                  {
                    '@type': 'Offer',
                    name: `${vehicle.name} (Non-AC)`,
                    priceCurrency: 'INR',
                    priceSpecification: {
                      '@type': 'UnitPriceSpecification',
                      price: tariff.nonAcRatePerKm,
                      priceCurrency: 'INR',
                      unitText: 'per km',
                      unitCode: 'KMT',
                    },
                  },
                  {
                    '@type': 'Offer',
                    name: `${vehicle.name} (AC)`,
                    priceCurrency: 'INR',
                    priceSpecification: {
                      '@type': 'UnitPriceSpecification',
                      price: tariff.acRatePerKm,
                      priceCurrency: 'INR',
                      unitText: 'per km',
                      unitCode: 'KMT',
                    },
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
  const serviceAreas = getResolvedServiceAreas();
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
        serviceType: service.title,
        description: service.description,
        url: `${origin}/services/#${service.anchor}`,
        provider: { '@id': ids.organization },
        ...(serviceAreas.length > 0
          ? { areaServed: serviceAreas.map((name) => ({ '@type': 'Place', name })) }
          : {}),
      },
    })),
  };
}

export function buildPricingOfferCatalogSchema(origin: string): JsonLdNode {
  return {
    '@type': 'OfferCatalog',
    '@id': `${origin}/pricing/#offer-catalog`,
    name: `${siteConfig.brandName} Per-Km Rental Pricing`,
    description:
      'AC and Non-AC per-kilometre rates and daily Driver Bata charges. Toll and parking charges are paid by the customer.',
    itemListElement: buildOfferCatalogItems(),
  };
}

export function buildGallerySchema(
  origin: string,
  items: readonly GallerySchemaEntry[]
): JsonLdNode {
  const ids = buildEntityIds(origin);
  return {
    '@type': 'ImageGallery',
    '@id': `${origin}/gallery/#gallery`,
    name: `${siteConfig.brandName} Vehicle Photo Gallery`,
    description:
      'Representative photographs of confirmed 4 to 21 passenger rental vehicles at MD HOLIDAYS.',
    url: `${origin}/gallery/`,
    publisher: { '@id': ids.organization },
    associatedMedia: items.map((item) => ({
      '@type': 'ImageObject',
      name: item.label,
      caption: item.caption,
      contentUrl: item.imageUrl,
      ...(item.width ? { width: item.width } : {}),
      ...(item.height ? { height: item.height } : {}),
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
