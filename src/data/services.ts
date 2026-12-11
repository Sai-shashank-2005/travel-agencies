import type { ImageAsset } from './images';
import { siteImages } from './images';

export interface ServiceOffering {
  id: string;
  anchor: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: readonly string[];
  enquirySubject: string;
  ctaLabel: string;
  image?: ImageAsset;
}

export const services: readonly ServiceOffering[] = [
  {
    id: 'chauffeur-rentals',
    anchor: 'chauffeur-rentals',
    number: '01',
    title: 'Chauffeur-Driven Rentals',
    eyebrow: 'Urban & Multi-Day Private Hire',
    description:
      'Poised, courteous chauffeurs paired with clean sedans, SUVs, and Innova Crystas for city appointments, heritage sightseeing, or multi-day personal itineraries.',
    highlights: [
      'Full-day & multi-day chauffeur disposals',
      'Clean, well-presented cabins for guests and families',
      'Calm, attentive highway and city navigation',
    ],
    enquirySubject: 'Chauffeur-Driven Car Rental',
    ctaLabel: 'Enquire for Chauffeur Hire',
    image: siteImages.chauffeurService,
  },
  {
    id: 'airport-transfers',
    anchor: 'airport-transfers',
    number: '02',
    title: 'Airport Transfers',
    eyebrow: 'Timely Arrivals & Departures',
    description:
      'Punctual point-to-point airport pickups and drops tailored for early-morning departures, late-night landings, family arrivals with luggage, and visiting executives.',
    highlights: [
      'Sedans, Innova Crystas & group vans matched to luggage',
      'Clear chauffeur contact details shared ahead of pickup',
      'Seamless onward connection to outstation destinations',
    ],
    enquirySubject: 'Airport Transfer',
    ctaLabel: 'Schedule Airport Transfer',
    image: siteImages.premiumSedan,
  },
  {
    id: 'outstation',
    anchor: 'outstation',
    number: '03',
    title: 'Outstation Transportation',
    eyebrow: 'Interstate & Hill-Station Highways',
    description:
      'One-way drops and multi-day round trips across Karnataka, Kerala, and Tamil Nadu—designed for ghat roads, coastal corridors, and unhurried stopovers.',
    highlights: [
      'Experienced highway and mountain-road chauffeurs',
      'Transparent quote structure before departure',
      'Flexible itinerary stops along the route',
    ],
    enquirySubject: 'Outstation Transportation',
    ctaLabel: 'Plan Outstation Trip',
    image: siteImages.heroGhats,
  },
  {
    id: 'corporate',
    anchor: 'corporate',
    number: '04',
    title: 'Corporate Travel',
    eyebrow: 'Executive & Delegation Mobility',
    description:
      'Discreet executive sedans for leadership schedules alongside coordinated Tempo Travellers and mini buses for team offsites, conferences, and client visits.',
    highlights: [
      'Executive sedans, Crystas & team coaches under one desk',
      'Structured dispatch coordination for schedules & events',
      'Single-point enquiry & itinerary support',
    ],
    enquirySubject: 'Corporate Travel',
    ctaLabel: 'Enquire for Corporate Mobility',
    image: siteImages.sedan,
  },
  {
    id: 'wedding',
    anchor: 'wedding',
    number: '05',
    title: 'Wedding Transportation',
    eyebrow: 'Ceremonial & Guest Hospitality',
    description:
      'Graceful arrival cars for immediate family paired with coordinated Tempo Travellers, mini buses, and tourist coaches to move wedding guests smoothly between airports, hotels, and venues.',
    highlights: [
      'Premium sedans & SUVs for key family arrivals',
      'Group shuttles for guests across venues and hotels',
      'Schedule-led coordination across multi-day celebrations',
    ],
    enquirySubject: 'Wedding Transportation',
    ctaLabel: 'Plan Wedding Fleet',
    image: siteImages.mysore,
  },
  {
    id: 'group-travel',
    anchor: 'group-travel',
    number: '06',
    title: 'Group Travel',
    eyebrow: 'Tempo Travellers, Mini Buses & Coaches',
    description:
      'Keep extended families, pilgrimage groups, alumni circles, and institutional tours travelling together with matched seating and luggage capacity.',
    highlights: [
      'Tempo Travellers, Mini Buses & Tourist Coaches',
      'Generous luggage handling for multi-day trips',
      'Route planning tuned for group rest & meal breaks',
    ],
    enquirySubject: 'Group Travel',
    ctaLabel: 'Explore Group Options',
    image: siteImages.touristCoach,
  },
  {
    id: 'customized-journeys',
    anchor: 'customized-journeys',
    number: '07',
    title: 'Customized Journeys',
    eyebrow: 'Bespoke Multi-Stop Circuits',
    description:
      'Every family, photographer, or senior traveller moves at a different rhythm. Share your preferred pace, stops, and dates—we will structure the vehicle and route around you.',
    highlights: [
      'Custom origin, drop-off & multi-destination routing',
      'Tailored pacing for elders, children & photography stops',
      'Direct WhatsApp & email coordination from first enquiry',
    ],
    enquirySubject: 'Customized Journey',
    ctaLabel: 'Design a Custom Route',
    image: siteImages.keralaBackwaters,
  },
];
