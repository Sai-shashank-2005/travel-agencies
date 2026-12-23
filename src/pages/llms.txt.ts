import type { APIRoute } from 'astro';
import { siteConfig, seoDefaults } from '../data/site';
import { vehicles, getVehicleTariff } from '../data/vehicles';
import { tariffConditions } from '../data/tariffs';
import { travelServices } from '../data/services';
import { allFaqs } from '../data/faq';
import { normalizeOrigin } from '../utils/seo';

/**
 * Concise llms.txt summary generated from live site data so AI assistants and
 * answer engines always see confirmed vehicles, rates, services, FAQs, and contacts.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = normalizeOrigin(site);
  const lastUpdated = new Date().toISOString().slice(0, 10);

  const fleetLines = vehicles.map((vehicle) => {
    const tariff = getVehicleTariff(vehicle);
    const rate = tariff
      ? `AC ₹${tariff.acRatePerKm}/km, Non-AC ₹${tariff.nonAcRatePerKm}/km, Driver Bata ₹${tariff.driverAllowancePerDay}/day`
      : 'Contact for rate';
    return `- [${vehicle.name}](${origin}/fleet/#${vehicle.id}): ${vehicle.passengers.numeral} passengers (${vehicle.vehicleClass}) — ${rate}`;
  });

  const serviceLines = travelServices.map(
    (service) => `- [${service.title}](${origin}/services/#${service.anchor}): ${service.description}`
  );

  const contactLines: string[] = [];
  if (siteConfig.phoneNumbers.length > 0) {
    contactLines.push(`- Phone: ${siteConfig.phoneNumbers.map((p) => p.display).join(' / ')}`);
  }
  if (siteConfig.whatsappNumber) {
    contactLines.push(`- WhatsApp: https://wa.me/${siteConfig.whatsappNumber}`);
  }
  if (siteConfig.email) {
    contactLines.push(`- Email: ${siteConfig.email}`);
  }
  if (siteConfig.location.address) {
    contactLines.push(`- Address: ${siteConfig.location.address}`);
  }
  if (siteConfig.location.googleMapsUrl) {
    contactLines.push(`- Google Maps: ${siteConfig.location.googleMapsUrl}`);
  }
  if (siteConfig.location.googleMapsDirectionsUrl) {
    contactLines.push(`- Directions: ${siteConfig.location.googleMapsDirectionsUrl}`);
  }
  if (siteConfig.openingHours) {
    contactLines.push(`- Hours: ${siteConfig.openingHours}`);
  }

  const faqLines = allFaqs.slice(0, 4).map((faq) => `- **${faq.question}** ${faq.answer}`);

  const content = [
    `# ${siteConfig.brandName} — ${siteConfig.brandDescription}`,
    '',
    `> ${seoDefaults.defaultDescription}`,
    '',
    `Last updated: ${lastUpdated}`,
    '',
    '## Key Pages',
    `- [Home](${origin}/): Overview of confirmed fleet, rates, services, FAQ, and quick quote builder`,
    `- [Vehicles](${origin}/fleet/): Confirmed 5-vehicle fleet from 4 to 21 passengers`,
    `- [Pricing](${origin}/pricing/): AC and Non-AC per-kilometre rates, Driver Bata, billing terms, and FAQ`,
    `- [Services](${origin}/services/): Devotional trips, airport transfers, packages, outstation, family, and group tours`,
    `- [Gallery](${origin}/gallery/): Representative vehicle category photographs`,
    `- [Contact](${origin}/contact/): Online enquiry form with email, WhatsApp, and clipboard handoff`,
    `- [Location](${origin}/location/): Office address, embedded Google Map, and directions in Tiruchirappalli`,
    `- [About Us](${origin}/about/): Fleet overview and billing summary`,
    '',
    '## Fleet & Confirmed Rates',
    ...fleetLines,
    '',
    `> ${tariffConditions.tollAndParkingNotice}`,
    '',
    '## Services',
    ...serviceLines,
    '',
    '## Frequently Asked Questions',
    ...faqLines,
    '',
    '## Contact & Location',
    ...contactLines,
    '',
    '## Machine-Readable Resources',
    `- [Full LLM Reference](${origin}/llms-full.txt): Expanded fleet, pricing, billing terms, services, and FAQs`,
    `- [AI Structured JSON](${origin}/ai-info.json): JSON summary of business profile, fleet, tariffs, services, and FAQs`,
    `- [Sitemap](${origin}/sitemap-index.xml): XML sitemap of all indexable pages`,
    '',
  ].join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
