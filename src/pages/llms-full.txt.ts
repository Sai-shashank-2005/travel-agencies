import type { APIRoute } from 'astro';
import { siteConfig, seoDefaults } from '../data/site';
import { DEFAULT_LOCAL_LOCATION, seoConfig } from '../data/seo';
import { vehicles, getVehicleTariff } from '../data/vehicles';
import { tariffData, tariffConditions } from '../data/tariffs';
import { travelServices } from '../data/services';
import { allFaqs } from '../data/faq';
import { normalizeOrigin } from '../utils/seo';

/**
 * Detailed factual reference for AI search and answer engines (GEO / AEO).
 * Derived directly from src/data/* so information never drifts from the site.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = normalizeOrigin(site);
  const lastUpdated = new Date().toISOString().slice(0, 10);
  const serviceAreas =
    seoConfig.geo.serviceAreas.length > 0
      ? seoConfig.geo.serviceAreas
      : siteConfig.location.geo
        ? DEFAULT_LOCAL_LOCATION.serviceAreas
        : [];
  const geo = seoConfig.geo.latitude !== null && seoConfig.geo.longitude !== null
    ? { latitude: seoConfig.geo.latitude, longitude: seoConfig.geo.longitude }
    : siteConfig.location.geo;

  const lines: string[] = [
    `# ${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    '',
    seoDefaults.defaultDescription,
    '',
    `Last updated: ${lastUpdated}`,
    '',
    '## Business Profile',
    `- Name: ${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    `- Website: ${origin}/`,
    `- Summary: ${siteConfig.brandTagline}`,
  ];

  if (siteConfig.phoneNumbers.length > 0) {
    lines.push(`- Phone: ${siteConfig.phoneNumbers.map((p) => p.display).join(', ')}`);
  }
  if (siteConfig.whatsappNumber) {
    lines.push(`- WhatsApp: https://wa.me/${siteConfig.whatsappNumber}`);
  }
  if (siteConfig.email) {
    lines.push(`- Email: ${siteConfig.email}`);
  }
  if (siteConfig.openingHours) {
    lines.push(`- Opening Hours: ${siteConfig.openingHours}`);
  }
  if (siteConfig.location.address) {
    lines.push(`- Office Address: ${siteConfig.location.address}`);
  }
  if (geo) {
    lines.push(`- Coordinates: ${geo.latitude}, ${geo.longitude}`);
  }
  if (serviceAreas.length > 0) {
    lines.push(`- Service Areas: ${serviceAreas.join(', ')}`);
  }
  if (siteConfig.location.googleMapsUrl) {
    lines.push(`- Google Maps: ${siteConfig.location.googleMapsUrl}`);
  }
  if (siteConfig.location.googleMapsDirectionsUrl) {
    lines.push(`- Google Maps Directions: ${siteConfig.location.googleMapsDirectionsUrl}`);
  }

  lines.push('', '## Confirmed Vehicles');
  for (const vehicle of vehicles) {
    const tariff = getVehicleTariff(vehicle);
    lines.push(
      '',
      `### ${vehicle.name}`,
      `- URL: ${origin}/fleet/#${vehicle.id}`,
      `- Capacity: ${vehicle.passengers.seatingSummary}`,
      `- Class: ${vehicle.vehicleClass}`,
      `- Climate Options: AC and Non-AC available`,
      `- Description: ${vehicle.description}`
    );
    if (tariff) {
      lines.push(
        `- AC Rate: ₹${tariff.acRatePerKm} per km`,
        `- Non-AC Rate: ₹${tariff.nonAcRatePerKm} per km`,
        `- Driver Allowance (Driver Bata): ₹${tariff.driverAllowancePerDay} per day`
      );
    }
  }

  lines.push('', '## Pricing Table');
  lines.push('| Category | Vehicle | AC / km | Non-AC / km | Driver Bata / day |');
  lines.push('| --- | --- | --- | --- | --- |');
  for (const row of tariffData) {
    lines.push(
      `| ${row.seatCategoryLabel} | ${row.associatedVehicle} | ₹${row.acRatePerKm} | ₹${row.nonAcRatePerKm} | ₹${row.driverAllowancePerDay} |`
    );
  }

  lines.push('', '## Billing Terms');
  lines.push(`- ${tariffConditions.tollAndParkingNotice}`);
  for (const term of tariffConditions.generalTerms) {
    lines.push(`- ${term}`);
  }

  lines.push('', '## Travel Services');
  for (const service of travelServices) {
    lines.push(
      '',
      `### ${service.title}`,
      `- URL: ${origin}/services/#${service.anchor}`,
      `- Summary: ${service.description}`
    );
    for (const highlight of service.highlights) {
      lines.push(`- ${highlight}`);
    }
  }

  lines.push('', '## Frequently Asked Questions');
  for (const faq of allFaqs) {
    lines.push('', `### ${faq.question}`, faq.answer);
  }

  lines.push(
    '',
    '## How to Book',
    `- Online enquiry form: ${origin}/contact/`,
    `- Pricing comparison: ${origin}/pricing/`,
    `- Fleet showcase: ${origin}/fleet/`,
    `- Office map & directions: ${origin}/location/`,
    `- Structured JSON summary: ${origin}/ai-info.json`,
    ''
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
