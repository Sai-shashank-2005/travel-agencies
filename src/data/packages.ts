import type { ImageAsset } from './images';
import { siteImages } from './images';

export type PackageCategory = 'all' | 'family' | 'pilgrimage' | 'group' | 'outstation' | 'customized';

export interface TourPackage {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<PackageCategory, 'all'>;
  readonly categoryLabel: string;
  readonly durationNote: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly recommendedFleet: string;
  readonly recommendedCapacity: string;
  readonly image: ImageAsset;
  readonly featuredDark?: boolean;
}

export const packageFilters: readonly { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'family', label: 'Family Trips' },
  { id: 'pilgrimage', label: 'Pilgrimage Tours' },
  { id: 'group', label: 'Group Travel' },
  { id: 'outstation', label: 'Outstation' },
  { id: 'customized', label: 'Customized' },
];

export const tourPackages: readonly TourPackage[] = [
  {
    id: 'family-tour-package',
    title: 'Family Tour Package',
    category: 'family',
    categoryLabel: 'Family Trip',
    durationNote: 'Custom Days · Door-to-Door Pickup',
    description:
      'Comfortable private vehicle packages for small and extended families with flexible stops and travel timings.',
    highlights: [
      'Pickup from your home, airport, or station',
      'Choice of AC or Non-AC vehicle',
      'Travel at your family’s own schedule',
    ],
    recommendedFleet: '4 Seater Sedan or 9 Seater Tavera',
    recommendedCapacity: '04 / 09 Passengers',
    image: siteImages.tavera,
  },
  {
    id: 'pilgrimage-tour-package',
    title: 'Pilgrimage Tour Package',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage Tour',
    durationNote: 'Flexible Days · Senior-Friendly',
    description:
      'Planned temple and pilgrimage travel for families and groups, with comfortable seating and unhurried darshan timings.',
    highlights: [
      'Suitable for multi-temple routes',
      'Spacious seating for elders and families',
      'Clear per-km rates and daily driver allowance',
    ],
    recommendedFleet: '9 Seater Tavera, 14 Seater Tempo Traveller or 21 Seater Coach',
    recommendedCapacity: '09 / 14 / 21 Passengers',
    image: siteImages.pilgrimage,
  },
  {
    id: 'group-tour-package',
    title: 'Group Holiday Package',
    category: 'group',
    categoryLabel: 'Group Travel',
    durationNote: 'Multi-Day · Single Group Vehicle',
    description:
      'Keep friends, colleagues, or large families together in one vehicle for tours, events, and group outings.',
    highlights: [
      'Single-vehicle travel for 14 to 21 passengers',
      'Planned pickup and drop points',
      'AC and Non-AC options available',
    ],
    recommendedFleet: '14 Seater Tempo Traveller, Mahindra Tourister or 21 Seater Coach',
    recommendedCapacity: '14 / 21 Passengers',
    image: siteImages.highTechCoach,
  },
  {
    id: 'outstation-weekend-package',
    title: 'Outstation & Weekend Trip',
    category: 'outstation',
    categoryLabel: 'Outstation Trip',
    durationNote: 'One-Way or Round Trip',
    description:
      'Easy short or multi-day outstation road trips with transparent per-kilometre pricing and reliable pickup.',
    highlights: [
      '4 Seater Sedan starting at ₹13/km (Non-AC) / ₹14/km (AC)',
      '9 Seater Tavera for family weekend trips',
      'Toll and parking payable by customer',
    ],
    recommendedFleet: '4 Seater Sedan or 9 Seater Tavera',
    recommendedCapacity: '04 / 09 Passengers',
    image: siteImages.heroOutstation,
  },
  {
    id: 'custom-tour-package',
    title: 'Customized Tour Package',
    category: 'customized',
    categoryLabel: 'Customized Package',
    durationNote: 'Tailored to Your Route & Dates',
    description:
      'Tell us your pickup location, destination, travel dates, and passenger count—we will arrange the right vehicle for your trip.',
    highlights: [
      'Your choice of route, stops, and dates',
      'Vehicles from 04 to 21 passengers',
      'Direct quote via contact form or WhatsApp',
    ],
    recommendedFleet: 'Any MD HOLIDAYS Vehicle',
    recommendedCapacity: '04 to 21 Passengers',
    image: siteImages.mountainJourney,
    featuredDark: true,
  },
];
