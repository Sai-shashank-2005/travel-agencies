import type { ImageAsset } from './images';
import { siteImages } from './images';

export type FleetFilterCategory = 'all' | 'sedan' | 'suv-mpv' | 'group';

export interface VehicleCapacitySpec {
  /** Large editorial display value (e.g. '06–07' or 'On Enquiry') */
  display: string;
  /** True when a verified numeric capacity exists in source data */
  isVerifiedNumeric: boolean;
  /** Concise clarifying note (never fabricated) */
  note: string;
}

export interface VehicleClass {
  id: string;
  name: string;
  eyebrow: string;
  category: Exclude<FleetFilterCategory, 'all'>;
  categoryLabel: string;
  description: string;
  passengers: VehicleCapacitySpec;
  luggage: VehicleCapacitySpec;
  useCases: readonly string[];
  enquiryLabel: string;
  image: ImageAsset;
  featuredOnHome?: boolean;
}

export const fleetCategories: readonly { id: FleetFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Fleet Classes (7)' },
  { id: 'sedan', label: 'Sedans & Executive' },
  { id: 'suv-mpv', label: 'Innova & SUVs' },
  { id: 'group', label: 'Tempo, Mini Bus & Coach' },
];

export const vehicles: readonly VehicleClass[] = [
  {
    id: 'innova-crysta',
    name: 'Innova & Innova Crysta',
    eyebrow: 'Flagship Family & Ghat Tourer',
    category: 'suv-mpv',
    categoryLabel: 'MPV Tourer',
    description:
      'Comfort and practicality for extended journeys across South Indian highways and Western Ghats ascents, with generous second-row legroom and calm cabin acoustics.',
    passengers: {
      display: '06–07',
      isVerifiedNumeric: true,
      note: 'Variant dependent · Chauffeur excluded',
    },
    luggage: {
      display: 'Boot Space',
      isVerifiedNumeric: false,
      note: 'Generous rear boot for family suitcases (exact count varies by 6/7 layout)',
    },
    useCases: [
      'Multi-day Kerala, Coorg & Nilgiri family journeys',
      'Senior-friendly pilgrimage circuits',
      'Executive outstation travel with luggage',
    ],
    enquiryLabel: 'Enquire About Innova Crysta',
    image: siteImages.innovaCrysta,
    featuredOnHome: true,
  },
  {
    id: 'sedan',
    name: 'Sedan',
    eyebrow: 'Everyday Chauffeur Class',
    category: 'sedan',
    categoryLabel: 'Chauffeur Sedan',
    description:
      'Quiet, understated comfort for solo travellers, couples, and business itineraries—well suited to expressway airport drops, city engagements, and short escapes.',
    passengers: {
      display: '03–04',
      isVerifiedNumeric: true,
      note: 'Chauffeur excluded',
    },
    luggage: {
      display: 'Standard Boot',
      isVerifiedNumeric: false,
      note: 'Cabin and check-in bags (confirmed by model on enquiry)',
    },
    useCases: [
      'Point-to-point airport transfers',
      'Full-day city chauffeur disposals',
      'Short outstation couple escapes',
    ],
    enquiryLabel: 'Enquire About Sedan',
    image: siteImages.sedan,
    featuredOnHome: true,
  },
  {
    id: 'premium-sedan',
    name: 'Premium Sedan',
    eyebrow: 'Executive & Protocol Class',
    category: 'sedan',
    categoryLabel: 'Executive Sedan',
    description:
      'Refined comfort for city and business journeys, leadership schedules, and formal arrivals where serene rear-seat composure matters at every curb.',
    passengers: {
      display: '03–04',
      isVerifiedNumeric: true,
      note: 'Chauffeur excluded',
    },
    luggage: {
      display: 'Executive Boot',
      isVerifiedNumeric: false,
      note: 'Spacious trunk for business luggage (varies by model)',
    },
    useCases: [
      'Senior leadership & diplomatic arrivals',
      'Bridal & VIP wedding departures',
      'Corporate hospitality & hotel transfers',
    ],
    enquiryLabel: 'Enquire About Premium Sedan',
    image: siteImages.premiumSedan,
    featuredOnHome: false,
  },
  {
    id: 'suv',
    name: 'SUV',
    eyebrow: 'Elevated Ridge & Estate Tourer',
    category: 'suv-mpv',
    categoryLabel: 'Touring SUV',
    description:
      'Spacious travel for families and small groups, offering elevated visibility and steady composure across estate roads, wildlife corridors, and steep hill ascents.',
    passengers: {
      display: '05–06',
      isVerifiedNumeric: true,
      note: 'Model dependent · Chauffeur excluded',
    },
    luggage: {
      display: 'Flexible Cargo',
      isVerifiedNumeric: false,
      note: 'Rear cargo space varies when third-row seats are occupied',
    },
    useCases: [
      'Kodaikanal, Munnar & Coorg highland drives',
      'Wildlife lodge & plantation transfers',
      'Executive highway journeys',
    ],
    enquiryLabel: 'Enquire About SUV',
    image: siteImages.suv,
    featuredOnHome: true,
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    eyebrow: 'Cohesive Group Touring',
    category: 'group',
    categoryLabel: 'Group Van',
    description:
      'Convenient group transportation that keeps extended families and small teams together in one upright cabin with wide viewing windows for multi-day circuits.',
    passengers: {
      display: 'On Enquiry',
      isVerifiedNumeric: false,
      note: 'Multiple seating layouts available (confirmed per vehicle)',
    },
    luggage: {
      display: 'Aisle & Carrier',
      isVerifiedNumeric: false,
      note: 'Dedicated rear aisle & roof carrier options',
    },
    useCases: [
      'Extended family holidays & reunions',
      'Small-group pilgrimage circuits',
      'Corporate team retreats & outstation offsites',
    ],
    enquiryLabel: 'Enquire About Tempo Traveller',
    image: siteImages.tempoTraveller,
    featuredOnHome: true,
  },
  {
    id: 'mini-bus',
    name: 'Mini Bus',
    eyebrow: 'Mid-Size Group Charter',
    category: 'group',
    categoryLabel: 'Executive Mini Bus',
    description:
      'Balanced agility for mid-sized delegations travelling between cities, wedding venues, and foothill hubs where full-size coaches face tighter approach roads.',
    passengers: {
      display: 'On Enquiry',
      isVerifiedNumeric: false,
      note: 'Mid-size group layout confirmed on enquiry',
    },
    luggage: {
      display: 'Dedicated Bay',
      isVerifiedNumeric: false,
      note: 'Dedicated luggage compartment / bay',
    },
    useCases: [
      'Wedding guest shuttles between hotels & venues',
      'Corporate conference & offsite transfers',
      'Group heritage and coastal excursions',
    ],
    enquiryLabel: 'Enquire About Mini Bus',
    image: siteImages.miniBus,
    featuredOnHome: true,
  },
  {
    id: 'tourist-coach',
    name: 'Tourist Coach',
    eyebrow: 'Full-Scale Group Charter',
    category: 'group',
    categoryLabel: 'Tourist Coach',
    description:
      'Comfortable transportation for larger groups on interstate highways, pairing panoramic high-deck sightlines and climate control with under-floor luggage storage.',
    passengers: {
      display: 'On Enquiry',
      isVerifiedNumeric: false,
      note: 'Large-group coach layout confirmed per itinerary',
    },
    luggage: {
      display: 'Under-Floor Bays',
      isVerifiedNumeric: false,
      note: 'Full under-floor luggage bays',
    },
    useCases: [
      'Large wedding entourages & family delegations',
      'Multi-day educational & institutional tours',
      'Large-group pilgrimage & interstate circuits',
    ],
    enquiryLabel: 'Enquire About Tourist Coach',
    image: siteImages.touristCoach,
    featuredOnHome: true,
  },
];
