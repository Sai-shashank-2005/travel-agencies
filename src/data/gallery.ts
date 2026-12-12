import type { ImageAsset } from './images';
import { siteImages } from './images';

export type GalleryCategory = 'all' | 'destinations' | 'fleet' | 'experiences';

export interface GalleryItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategory, 'all'>;
  readonly caption: string;
  readonly locationLabel: string;
  readonly aspectClass: string;
  readonly colSpanClass: string;
  readonly image: ImageAsset;
}

export const galleryFilters: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'fleet', label: 'Our Fleet' },
  { id: 'experiences', label: 'Travel Services' },
];

export const galleryItems: readonly GalleryItem[] = [
  // Row 1: Two matched 16:9 landscape frames
  {
    id: 'outstation-highway',
    category: 'destinations',
    caption: 'Scenic mountain road travel for outstation trips and family holidays.',
    locationLabel: 'OUTSTATION TRIPS · MOUNTAIN HIGHWAY',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.heroGhats,
  },
  {
    id: 'sedan-departure',
    category: 'fleet',
    caption: '4 Seater Sedan ready for airport transfers and small-family travel.',
    locationLabel: '04 PASSENGERS · 4 SEATER SEDAN',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.sedan,
  },

  // Row 2: Three matched 3:4 portrait frames (all natural portrait photos!)
  {
    id: 'pickup-service',
    category: 'experiences',
    caption: 'Friendly driver pickup for airport, home, and hotel departures.',
    locationLabel: 'AIRPORT & PICKUP SERVICE',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.chauffeurService,
  },
  {
    id: 'munnar-hills',
    category: 'destinations',
    caption: 'Green tea hills in Munnar for family and customized tour packages.',
    locationLabel: 'MUNNAR · FAMILY TOUR',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.munnar,
  },
  {
    id: 'rameswaram-pilgrimage',
    category: 'destinations',
    caption: 'Temple corridors in Rameswaram along our pilgrimage tour routes.',
    locationLabel: 'RAMESWARAM · PILGRIMAGE TOUR',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.rameswaram,
  },

  // Row 3: Two matched 16:9 vehicle frames
  {
    id: 'tavera-viewpoint',
    category: 'fleet',
    caption: '9 Seater family and group vehicle parked at a scenic hill overlook.',
    locationLabel: '09 PASSENGERS · 9 SEATER TAVERA',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.tavera,
  },
  {
    id: 'high-tech-coach',
    category: 'fleet',
    caption: '21 Seater High Tech Coach for larger group tours and highway trips.',
    locationLabel: '21 PASSENGERS · HIGH TECH COACH',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.highTechCoach,
  },

  // Row 4: Two matched 16:9 group vehicle frames
  {
    id: 'mahindra-tourister-highway',
    category: 'fleet',
    caption: 'Mahindra Tourister group minibus for family and pilgrimage tours.',
    locationLabel: 'GROUP MINIBUS · MAHINDRA TOURISTER',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.mahindraTourister,
  },
  {
    id: 'tempo-traveller-drive',
    category: 'fleet',
    caption: '14 Seater Tempo Traveller for larger families and group journeys.',
    locationLabel: '14 PASSENGERS · TEMPO TRAVELLER',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.tempoTraveller,
  },

  // Row 5: Two matched 4:3 destination frames
  {
    id: 'kerala-backwaters',
    category: 'destinations',
    caption: 'Calm Kerala backwaters visited on family and custom tour packages.',
    locationLabel: 'KERALA · BACKWATERS',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'mysore-palace',
    category: 'destinations',
    caption: 'Illuminated palace in Mysore on family and group road trips.',
    locationLabel: 'MYSORE · FAMILY & GROUP TOURS',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.mysore,
  },
];
