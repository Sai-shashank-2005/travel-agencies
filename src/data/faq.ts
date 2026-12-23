/**
 * Verified FAQ entries for MD HOLIDAYS — Tours and Travels.
 *
 * Every answer is derived directly from confirmed business, fleet, tariff, and
 * service data so on-page content, FAQPage JSON-LD, and AI endpoints stay in sync.
 */

import { siteConfig } from './site';
import { vehicles } from './vehicles';
import { tariffData, tariffConditions } from './tariffs';
import { travelServices } from './services';
import type { FaqEntry } from '../utils/seo';

const vehicleListText = vehicles.map((v) => v.name).join(', ');
const rateSummaryText = tariffData
  .map(
    (row) =>
      `${row.seatCategoryLabel} (${row.associatedVehicle}): AC ₹${row.acRatePerKm}/km, Non-AC ₹${row.nonAcRatePerKm}/km, Driver Bata ₹${row.driverAllowancePerDay}/day`
  )
  .join('; ');
const serviceListText = travelServices.map((s) => s.title).join(', ');
const phoneListText = siteConfig.phoneNumbers.map((p) => p.display).join(' or ');

export const allFaqs: readonly FaqEntry[] = [
  {
    question: 'What vehicles are available for rent at MD HOLIDAYS in Tiruchirappalli?',
    answer: `MD HOLIDAYS offers ${vehicles.length} confirmed AC and Non-AC vehicles ranging from 4 to 21 passengers: ${vehicleListText}.`,
  },
  {
    question: 'What are the per-kilometre rates and Driver Bata charges?',
    answer: `Current confirmed rates are: ${rateSummaryText}. Both AC and Non-AC options are billed per kilometre plus the daily driver allowance (Driver Bata).`,
  },
  {
    question: 'Are toll charges and parking charges included in the per-km rate?',
    answer: `${tariffConditions.tollAndParkingNotice} These charges are separate from the per-kilometre rental rate and daily Driver Bata.`,
  },
  {
    question: 'What travel services does MD HOLIDAYS offer?',
    answer: `We handle ${serviceListText}. Any vehicle from our 4 to 21 passenger fleet can be booked for local, airport, devotional, or outstation journeys.`,
  },
  {
    question: 'Where is MD HOLIDAYS located in Tiruchirappalli?',
    answer: siteConfig.location.address
      ? `Our office is located at ${siteConfig.location.address}. You can view the embedded map and get directions on our Location page.`
      : 'Contact our enquiry desk to confirm pickup and office directions.',
  },
  {
    question: 'How do I book a vehicle or request a trip quote?',
    answer: `Submit your pickup location, destination, travel date, passenger count, and preferred AC or Non-AC vehicle through our Contact page, or reach us directly on ${phoneListText}${siteConfig.email ? ` or ${siteConfig.email}` : ''}. WhatsApp enquiry is also available on every page.`,
  },
  {
    question: 'Are both AC and Non-AC options available for every vehicle?',
    answer:
      'Yes. All five confirmed vehicles—4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister, and 21-seater High-Tech Coach—are available in both AC and Non-AC options with separate per-kilometre rates.',
  },
];

export const homeFaqs: readonly FaqEntry[] = allFaqs.slice(0, 5);
