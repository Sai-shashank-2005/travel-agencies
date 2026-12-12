import type { ImageAsset } from './images';
import { siteImages } from './images';

export interface ServiceOffering {
  readonly id: string;
  readonly anchor: string;
  readonly number: string;
  readonly category: 'vehicle-rental' | 'travel-service';
  readonly title: string;
  readonly eyebrow: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly enquirySubject: string;
  readonly ctaLabel: string;
  readonly vehiclePrefill?: string;
  readonly image: ImageAsset;
}

export const services: readonly ServiceOffering[] = [
  {
    id: 'sedan-rental',
    anchor: 'sedan-rental',
    number: '01',
    category: 'vehicle-rental',
    title: 'Sedan Rental',
    eyebrow: '04 Passengers · AC & Non-AC',
    description:
      'Book a 4 Seater Sedan for small families, individual travel, airport pickups, and highway trips.',
    highlights: [
      '04 Passengers seating capacity',
      'AC ₹14/km · Non-AC ₹13/km · Driver Allowance ₹500/day',
      'Suitable for small families and individual travel',
    ],
    enquirySubject: 'Sedan Rental (4 Seater)',
    ctaLabel: 'Book Sedan',
    vehiclePrefill: '4 Seater Sedan',
    image: siteImages.sedan,
  },
  {
    id: 'tavera-rental',
    anchor: 'tavera-rental',
    number: '02',
    category: 'vehicle-rental',
    title: 'Tavera Rental',
    eyebrow: '09 Passengers · AC & Non-AC',
    description:
      'Hire a 9 Seater Tavera for comfortable family holidays, temple visits, and group road trips.',
    highlights: [
      '09 Passengers seating capacity',
      'AC ₹17/km · Non-AC ₹16/km · Driver Allowance ₹500/day',
      'Suitable for comfortable group travel',
    ],
    enquirySubject: 'Tavera Rental (9 Seater)',
    ctaLabel: 'Book Tavera',
    vehiclePrefill: '9 Seater Tavera',
    image: siteImages.tavera,
  },
  {
    id: 'tempo-traveller-rental',
    anchor: 'tempo-traveller-rental',
    number: '03',
    category: 'vehicle-rental',
    title: 'Tempo Traveller Rental',
    eyebrow: '14 Passengers · AC & Non-AC',
    description:
      'Rent a 14 Seater Tempo Traveller so larger families and tour groups can travel comfortably together.',
    highlights: [
      '14 Passengers seating capacity',
      'AC ₹24/km · Non-AC ₹23/km · Driver Allowance ₹600/day',
      'Suitable for larger families and group journeys',
    ],
    enquirySubject: 'Tempo Traveller Rental (14 Seater)',
    ctaLabel: 'Book Tempo Traveller',
    vehiclePrefill: '14 Seater Tempo Traveller',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'mahindra-tourister-rental',
    anchor: 'mahindra-tourister-rental',
    number: '04',
    category: 'vehicle-rental',
    title: 'Mahindra Tourister Rental',
    eyebrow: 'Group Minibus · AC & Non-AC',
    description:
      'Book a Mahindra Tourister for group travel and pilgrimage tours. Seating capacity (14 vs 17 seats) is confirmed upon enquiry.',
    highlights: [
      '14 Seater (Fleet Spec) / 17 Seater (Tariff Spec — Confirmation Pending)',
      '14 Seater: AC ₹24/km · Non-AC ₹23/km | 17 Seater: AC ₹23/km · Non-AC ₹22/km',
      'Exact capacity and tariff confirmed before booking',
    ],
    enquirySubject: 'Mahindra Tourister Rental',
    ctaLabel: 'Book Mahindra Tourister',
    vehiclePrefill: '14 Seater Mahindra Tourister',
    image: siteImages.mahindraTourister,
  },
  {
    id: 'tourist-coach-rental',
    anchor: 'tourist-coach-rental',
    number: '05',
    category: 'vehicle-rental',
    title: 'High Tech Coach Rental',
    eyebrow: '21 Passengers · AC & Non-AC',
    description:
      'Hire a 21 Seater High Tech Coach for larger groups, pilgrimage tours, and multi-day outstation trips.',
    highlights: [
      '21 Passengers seating capacity',
      'AC ₹30/km · Non-AC ₹26/km · Driver Allowance ₹700/day',
      'Suitable for larger groups',
    ],
    enquirySubject: 'Tourist Coach Rental (21 Seater)',
    ctaLabel: 'Book High Tech Coach',
    vehiclePrefill: '21 Seater High Tech Coach',
    image: siteImages.highTechCoach,
  },
  {
    id: 'outstation-trips',
    anchor: 'outstation-trips',
    number: '06',
    category: 'travel-service',
    title: 'Outstation Trips',
    eyebrow: 'Intercity & Hill Circuits',
    description:
      'Plan one-way drops or multi-day round trips with clear running-kilometre rates and daily driver allowances.',
    highlights: [
      'Available in 4, 9, 14, and 21-passenger vehicles',
      'AC and Non-AC options for every trip',
      'Toll and parking fees paid by the customer',
    ],
    enquirySubject: 'Outstation Trip',
    ctaLabel: 'Enquire Outstation Trip',
    image: siteImages.heroGhats,
  },
  {
    id: 'family-trips',
    anchor: 'family-trips',
    number: '07',
    category: 'travel-service',
    title: 'Family Trips',
    eyebrow: 'Comfortable Family Travel',
    description:
      'Relaxed family travel with a vehicle sized to your group and flexible sightseeing stops.',
    highlights: [
      '4 Seater Sedan for small families; 9 Seater Tavera or 14 Seater for larger families',
      'Travel at your own family schedule',
      'Easy pickup from home, hotel, or airport',
    ],
    enquirySubject: 'Family Trip',
    ctaLabel: 'Plan Family Trip',
    image: siteImages.outstationTourer,
  },
  {
    id: 'group-travel',
    anchor: 'group-travel',
    number: '08',
    category: 'travel-service',
    title: 'Group Travel',
    eyebrow: '14 to 21 Passengers',
    description:
      'Keep your entire group together in a 14 Seater Tempo Traveller, Mahindra Tourister, or 21 Seater High Tech Coach.',
    highlights: [
      'Single-vehicle travel for 14 to 21 passengers',
      'Clear per-km AC and Non-AC rates',
      'Planned pickup and drop points',
    ],
    enquirySubject: 'Group Travel',
    ctaLabel: 'Enquire Group Travel',
    image: siteImages.mahindraTourister,
  },
  {
    id: 'pilgrimage-tours',
    anchor: 'pilgrimage-tours',
    number: '09',
    category: 'travel-service',
    title: 'Pilgrimage Tours',
    eyebrow: 'Temple Circuits',
    description:
      'Comfortable transport for family and group temple visits paced smoothly for senior travellers.',
    highlights: [
      '9 Seater Tavera, 14 Seater Tempo Traveller, and 21 Seater Coach options',
      'Scheduled around morning and evening temple darshan',
      'Custom multi-temple routes',
    ],
    enquirySubject: 'Pilgrimage Tour',
    ctaLabel: 'Plan Pilgrimage Tour',
    image: siteImages.thanjavur,
  },
  {
    id: 'airport-transportation',
    anchor: 'airport-transportation',
    number: '10',
    category: 'travel-service',
    title: 'Airport Transportation',
    eyebrow: 'Pickups & Drops',
    description:
      'On-time airport pickups and drops using a 4 Seater Sedan for individuals or larger vehicles for family arrivals.',
    highlights: [
      'Pickups and drops matched to flight timings',
      'Sedans, Taveras, and group vans available',
      'Direct WhatsApp or enquiry form booking',
    ],
    enquirySubject: 'Airport Transportation',
    ctaLabel: 'Book Airport Pickup',
    image: siteImages.airportSedan,
  },
  {
    id: 'customized-tour-packages',
    anchor: 'customized-tour-packages',
    number: '11',
    category: 'travel-service',
    title: 'Customized Tour Packages',
    eyebrow: 'Built Around Your Plan',
    description:
      'Tell us where you want to go, your travel dates, and your passenger count—we will match the right vehicle and rate.',
    highlights: [
      'Your choice of pickup point, stops, and return date',
      'Choice of 04, 09, 14, or 21-passenger vehicles',
      'Transparent AC and Non-AC rates',
    ],
    enquirySubject: 'Customized Tour Package',
    ctaLabel: 'Request Custom Package',
    image: siteImages.keralaBackwaters,
  },
];
