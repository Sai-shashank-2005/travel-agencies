import type { ImageAsset } from './images';
import { siteImages } from './images';

export type PackageCategory =
  | 'all'
  | 'family'
  | 'pilgrimage'
  | 'group'
  | 'weekend'
  | 'customized';

export interface TourPackage {
  readonly id: string;
  readonly title: string;
  readonly destination: string;
  readonly category: Exclude<PackageCategory, 'all'>;
  readonly categoryLabel: string;
  readonly durationNote: string;
  readonly description: string;
  readonly itineraryOverview: readonly string[];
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
  { id: 'weekend', label: 'Weekend Trips' },
  { id: 'customized', label: 'Customized' },
];

export const tourPackages: readonly TourPackage[] = [
  {
    id: 'kerala-backwaters-munnar',
    title: 'Munnar Hills & Kerala Backwaters',
    destination: 'Kochi · Munnar · Alleppey',
    category: 'family',
    categoryLabel: 'Family Trip',
    durationNote: 'Flexible Days · Custom Route',
    description:
      'Visit Kochi, Munnar tea hills, and Alleppey backwaters together in a comfortable private vehicle.',
    itineraryOverview: [
      'Pickup from Kochi airport, railway station, or hotel',
      'Drive to Munnar tea gardens and hill viewpoints',
      'Backwater visit in Alleppey and return drop',
    ],
    recommendedFleet: '4 Seater Sedan or 9 Seater Tavera',
    recommendedCapacity: '04 / 09 Passengers',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'nilgiri-ooty-mysore',
    title: 'Mysore, Ooty & Coonoor Family Tour',
    destination: 'Mysore · Ooty · Coonoor',
    category: 'family',
    categoryLabel: 'Family Trip',
    durationNote: 'Flexible Days · Hill & City Tour',
    description:
      'A popular family trip combining Mysore sightseeing with the cool hills of Coonoor and Ooty.',
    itineraryOverview: [
      'Mysore palace and local sightseeing',
      'Scenic highway drive to the Nilgiri hills',
      'Ooty gardens, lake visit, and Coonoor tea estates',
    ],
    recommendedFleet: '9 Seater Tavera or 14 Seater Tempo Traveller',
    recommendedCapacity: '09 / 14 Passengers',
    image: siteImages.ooty,
  },
  {
    id: 'coorg-weekend-getaway',
    title: 'Coorg Weekend Trip',
    destination: 'Coorg (Madikeri)',
    category: 'weekend',
    categoryLabel: 'Weekend Trip',
    durationNote: 'Flexible Days · Short Outstation',
    description:
      'A quick hill-station road trip to Coorg coffee estates and scenic viewpoints with door-to-door pickup.',
    itineraryOverview: [
      'Pickup at your preferred morning time',
      'Madikeri viewpoints, waterfalls, and coffee plantations',
      'Comfortable return to your drop location',
    ],
    recommendedFleet: '4 Seater Sedan or 9 Seater Tavera',
    recommendedCapacity: '04 / 09 Passengers',
    image: siteImages.coorg,
  },
  {
    id: 'rameswaram-thanjavur-pilgrimage',
    title: 'Rameswaram & Thanjavur Pilgrimage Tour',
    destination: 'Thanjavur · Madurai · Rameswaram',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage Tour',
    durationNote: 'Flexible Days · Senior-Friendly',
    description:
      'Comfortable temple circuit covering Thanjavur, Madurai, and Rameswaram with relaxed travel timings.',
    itineraryOverview: [
      'Visit Thanjavur Brihadisvara temple',
      'Travel to Madurai and Rameswaram island',
      'Early temple darshan and safe return journey',
    ],
    recommendedFleet: '9 Seater Tavera, 14 Seater Tempo Traveller or 21 Seater Coach',
    recommendedCapacity: '09 / 14 / 21 Passengers',
    image: siteImages.thanjavur,
  },
  {
    id: 'kodaikanal-group-tour',
    title: 'Kodaikanal Group Tour',
    destination: 'Kodaikanal',
    category: 'group',
    categoryLabel: 'Group Travel',
    durationNote: 'Flexible Days · Group Vehicle',
    description:
      'Travel together as one group to Kodaikanal in a Tempo Traveller, Mahindra Tourister, or 21 Seater Coach.',
    itineraryOverview: [
      'Single pickup for your whole group',
      'Drive to Kodaikanal hill viewpoints and lake',
      'Flexible group meal breaks and return trip',
    ],
    recommendedFleet: '14 Seater Tempo Traveller, Mahindra Tourister or 21 Seater Coach',
    recommendedCapacity: '14 / 21 Passengers',
    image: siteImages.kodaikanal,
  },
  {
    id: 'custom-tour-package',
    title: 'Customized Tour Package',
    destination: 'Your Choice of Route & Dates',
    category: 'customized',
    categoryLabel: 'Customized Package',
    durationNote: 'Tailored to Your Schedule',
    description:
      'Tell us your pickup location, destinations, travel dates, and passenger count to plan a custom trip.',
    itineraryOverview: [
      'Custom pickup city, airport, or home address',
      'Choice of 4, 9, 14, or 21-passenger vehicle',
      'Clear AC or Non-AC per-kilometre pricing',
    ],
    recommendedFleet: 'Any MD HOLIDAYS Vehicle',
    recommendedCapacity: '04 to 21 Passengers',
    image: siteImages.mysore,
    featuredDark: true,
  },
];
