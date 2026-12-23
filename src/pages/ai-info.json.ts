import type { APIRoute } from 'astro';
import { siteConfig, seoDefaults } from '../data/site';
import { DEFAULT_LOCAL_LOCATION, seoConfig } from '../data/seo';
import { vehicles, getVehicleTariff } from '../data/vehicles';
import { tariffConditions } from '../data/tariffs';
import { travelServices } from '../data/services';
import { allFaqs } from '../data/faq';
import { normalizeOrigin } from '../utils/seo';

/**
 * Machine-readable JSON summary of verified business, fleet, pricing, service,
 * and FAQ information for AI search engines, agents, and structured consumers.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = normalizeOrigin(site);
  const serviceAreas =
    seoConfig.geo.serviceAreas.length > 0
      ? seoConfig.geo.serviceAreas
      : siteConfig.location.geo
        ? DEFAULT_LOCAL_LOCATION.serviceAreas
        : [];
  const geo =
    seoConfig.geo.latitude !== null && seoConfig.geo.longitude !== null
      ? { latitude: seoConfig.geo.latitude, longitude: seoConfig.geo.longitude }
      : siteConfig.location.geo;

  const payload = {
    schemaVersion: '1.0',
    lastUpdated: new Date().toISOString().slice(0, 10),
    business: {
      name: `${siteConfig.brandName} — ${siteConfig.brandDescription}`,
      shortName: siteConfig.brandName,
      description: seoDefaults.defaultDescription,
      url: `${origin}/`,
      currency: 'INR',
      phones: siteConfig.phoneNumbers.map((p) => p.display),
      whatsappUrl: siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}` : null,
      email: siteConfig.email,
      openingHours: siteConfig.openingHours,
      location: {
        address: siteConfig.location.address,
        city: seoConfig.geo.city ?? (siteConfig.location.geo ? DEFAULT_LOCAL_LOCATION.city : null),
        region:
          seoConfig.geo.region ?? (siteConfig.location.geo ? DEFAULT_LOCAL_LOCATION.region : null),
        postalCode:
          seoConfig.geo.postalCode ??
          (siteConfig.location.geo ? DEFAULT_LOCAL_LOCATION.postalCode : null),
        country: seoConfig.geo.country,
        geo,
        serviceAreas,
        googleMapsUrl: siteConfig.location.googleMapsUrl,
        directionsUrl: siteConfig.location.googleMapsDirectionsUrl,
      },
      socialProfiles: seoConfig.socialProfiles,
    },
    fleet: vehicles.map((vehicle) => {
      const tariff = getVehicleTariff(vehicle);
      return {
        id: vehicle.id,
        name: vehicle.name,
        vehicleClass: vehicle.vehicleClass,
        passengers: Number(vehicle.passengers.numeral),
        acAvailable: vehicle.acAvailable,
        nonAcAvailable: vehicle.nonAcAvailable,
        acRatePerKmInr: tariff?.acRatePerKm ?? null,
        nonAcRatePerKmInr: tariff?.nonAcRatePerKm ?? null,
        driverBataPerDayInr: tariff?.driverAllowancePerDay ?? null,
        description: vehicle.description,
        url: `${origin}/fleet/#${vehicle.id}`,
      };
    }),
    billingTerms: {
      tollAndParkingNotice: tariffConditions.tollAndParkingNotice,
      terms: tariffConditions.generalTerms,
    },
    services: travelServices.map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      highlights: service.highlights,
      recommendedVehicle: service.vehiclePrefill ?? null,
      url: `${origin}/services/#${service.anchor}`,
    })),
    faqs: allFaqs,
    links: {
      home: `${origin}/`,
      fleet: `${origin}/fleet/`,
      pricing: `${origin}/pricing/`,
      services: `${origin}/services/`,
      gallery: `${origin}/gallery/`,
      contact: `${origin}/contact/`,
      location: `${origin}/location/`,
      about: `${origin}/about/`,
      sitemap: `${origin}/sitemap-index.xml`,
      llmsTxt: `${origin}/llms.txt`,
      llmsFullTxt: `${origin}/llms-full.txt`,
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
