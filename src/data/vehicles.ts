import type { ImageAsset } from './images';
import { siteImages } from './images';

export type FleetFilterCategory = 'all' | 'sedan' | 'suv-mpv' | 'group';

export interface VehicleClass {
  id: string;
  name: string;
  eyebrow: string;
  category: Exclude<FleetFilterCategory, 'all'>;
  categoryLabel: string;
  description: string;
  passengerCapacity: string;
  luggageCapacity: string;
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
      'Designed for long South Indian highway stretches and winding Western Ghats ascents. Generous second-row legroom, quiet cabin composure, and balanced ride comfort make it a trusted companion for multi-day circuits.',
    passengerCapacity: 'Typically 6–7 Guests + Chauffeur (variant dependent)',
    luggageCapacity: 'Generous rear boot for family suitcases',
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
    eyebrow: 'Quiet Everyday Chauffeur Class',
    category: 'sedan',
    categoryLabel: 'Chauffeur Sedan',
    description:
      'Clean, understated comfort tailored for solo travellers, couples, and urban business itineraries. Ideal for smooth expressway transfers, point-to-point airport arrivals, and full-day city engagements.',
    passengerCapacity: 'Typically 3–4 Guests + Chauffeur',
    luggageCapacity: 'Standard sedan boot for cabin & check-in bags',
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
      'Poised cabin refinement and serene rear-seat acoustics for leadership visits, hospitality arrivals, and milestone occasions where quiet presentation matters at every curb.',
    passengerCapacity: 'Typically 3–4 Guests + Chauffeur',
    luggageCapacity: 'Spacious trunk for executive travel bags',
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
      'Commanding road stance and elevated visibility suited to highland tea roads, estate approach lanes, and long interstate highway corridors across Karnataka, Kerala, and Tamil Nadu.',
    passengerCapacity: 'Typically 5–6 Guests + Chauffeur (model dependent)',
    luggageCapacity: 'Flexible rear cargo space (varies with third-row use)',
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
      'Keeps extended families and small travel groups together in a single, comfortable cabin with upright headroom, wide viewing windows, and dedicated luggage storage for multi-day routes.',
    passengerCapacity: 'Multiple seating layouts available on enquiry',
    luggageCapacity: 'Dedicated rear aisle & roof carrier options',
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
      'Balanced agility for mid-sized delegations travelling between cities, wedding venues, and hill-foothill hubs where larger coaches face tighter road access.',
    passengerCapacity: 'Mid-size group seating (configured on enquiry)',
    luggageCapacity: 'Dedicated luggage compartment / bay',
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
    eyebrow: 'Full-Scale Group & Delegation Charter',
    category: 'group',
    categoryLabel: 'Tourist Coach',
    description:
      'Built for effortless long-distance group movement across interstate highways, combining high-deck panoramic sightlines, climate control, and generous under-floor luggage bays.',
    passengerCapacity: 'Large group coach layouts (confirmed per itinerary)',
    luggageCapacity: 'Full under-floor luggage bays',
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
