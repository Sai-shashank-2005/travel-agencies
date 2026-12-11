import type { ImageAsset } from './images';
import { siteImages } from './images';

export type PackageCategory =
  | 'all'
  | 'domestic'
  | 'family'
  | 'weekend'
  | 'pilgrimage'
  | 'group'
  | 'customized';

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  category: Exclude<PackageCategory, 'all'>;
  categoryLabel: string;
  durationNote: string;
  description: string;
  itineraryOverview: readonly string[];
  recommendedFleet: string;
  image: ImageAsset;
  featuredTone?: 'ivory' | 'forest';
}

export const packageFilters: readonly { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Journeys' },
  { id: 'domestic', label: 'Domestic' },
  { id: 'family', label: 'Family' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'pilgrimage', label: 'Pilgrimage' },
  { id: 'group', label: 'Group Travel' },
  { id: 'customized', label: 'Customized' },
];

export const tourPackages: readonly TourPackage[] = [
  {
    id: 'kerala-backwaters-highlands',
    title: 'Grand Kerala: Munnar & Backwaters',
    destination: 'Kochi · Munnar · Alleppey',
    category: 'domestic',
    categoryLabel: 'Domestic Journey',
    durationNote: 'Customizable · Suggested 5–6 Days',
    description:
      'An unhurried circuit linking coastal heritage in Kochi with mist-draped Western Ghats tea estates in Munnar and tranquil backwater mornings near Alleppey.',
    itineraryOverview: [
      'Arrival pickup from Kochi & Fort Kochi heritage drive',
      'Ascent into Munnar tea slopes & high-range viewpoints',
      'Descent to Alleppey backwater waterways & return transfer',
    ],
    recommendedFleet: 'Innova Crysta or Sedan',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'nilgiri-family-circuit',
    title: 'Nilgiri Mist & Royal Mysuru',
    destination: 'Mysore · Ooty · Coonoor',
    category: 'family',
    categoryLabel: 'Family Holiday',
    durationNote: 'Customizable · Suggested 4–6 Days',
    description:
      'Crafted for multi-generational families travelling together—combining palace avenues in Mysuru with gentle, scenic climbs through Bandipur to Coonoor and Ooty.',
    itineraryOverview: [
      'Morning departure toward Mysuru palace precincts',
      'Forest corridor drive into the Nilgiri hills',
      'Leisurely days across Ooty botanical trails & Coonoor tea estates',
    ],
    recommendedFleet: 'Innova Crysta or Tempo Traveller',
    image: siteImages.ooty,
  },
  {
    id: 'coorg-weekend-escape',
    title: 'Kodagu Coffee Estates Escape',
    destination: 'Coorg (Madikeri & Estate Country)',
    category: 'weekend',
    categoryLabel: 'Weekend Getaway',
    durationNote: 'Customizable · Suggested 2–3 Days',
    description:
      'A restorative short road escape into Kodagu’s shade-grown coffee valleys, riverside drives, and quiet plantation lanes without rushing between stops.',
    itineraryOverview: [
      'Early door-to-door departure with relaxed highway stopovers',
      'Estate trails, Raja’s Seat & Kodagu highland viewpoints',
      'Unhurried Sunday return timed to your schedule',
    ],
    recommendedFleet: 'SUV, Innova Crysta or Sedan',
    image: siteImages.coorg,
  },
  {
    id: 'sacred-south-pilgrimage',
    title: 'Rameswaram & Chola Temple Trail',
    destination: 'Thanjavur · Madurai · Rameswaram',
    category: 'pilgrimage',
    categoryLabel: 'Pilgrimage Journey',
    durationNote: 'Customizable · Suggested 4–5 Days',
    description:
      'Reverent, elder-friendly pacing built around early morning darshan windows, serene temple architecture in Thanjavur, and the sacred island corridors of Rameswaram.',
    itineraryOverview: [
      'Brihadisvara temple precinct & Chola heritage in Thanjavur',
      'Madurai heritage stop & coastal drive toward Rameswaram',
      'Dawn temple visits & peaceful return transfer',
    ],
    recommendedFleet: 'Innova Crysta or Tempo Traveller',
    image: siteImages.rameswaram,
  },
  {
    id: 'kodaikanal-group-retreat',
    title: 'Palani Hills & Coastal Group Circuit',
    destination: 'Kodaikanal · Madurai · Coastal Corridors',
    category: 'group',
    categoryLabel: 'Group Travel',
    durationNote: 'Customizable · Group Charter',
    description:
      'Coordinated single-vehicle or multi-vehicle group travel for extended families, alumni reunions, and institutional offsites seeking shared comfort on mountain and highway routes.',
    itineraryOverview: [
      'Synchronized city or airport group assembly',
      'Scenic ascent into Kodaikanal’s shola ridges & lake circuit',
      'Flexible group meal stops & coordinated return',
    ],
    recommendedFleet: 'Tempo Traveller, Mini Bus or Tourist Coach',
    image: siteImages.kodaikanal,
  },
  {
    id: 'bespoke-south-india-atelier',
    title: 'Tailored Multi-Region Road Journey',
    destination: 'Built Around Your Route & Dates',
    category: 'customized',
    categoryLabel: 'Customized Itinerary',
    durationNote: 'Fully Flexible Duration',
    description:
      'Have a specific combination of family homes, heritage hotels, coastal towns, or temple stops in mind? Share your route outline and we will pair the right chauffeur and vehicle class.',
    itineraryOverview: [
      'Your choice of origin city, airport, or railhead',
      'Custom daily pacing with flexible photography & dining pauses',
      'Single-vehicle or multi-car convoy options on request',
    ],
    recommendedFleet: 'Any Fleet Class · Tailored Quote',
    image: siteImages.mysore,
    featuredTone: 'forest',
  },
];
