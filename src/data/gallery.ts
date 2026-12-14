import type { ImageAsset } from './images';
import { siteImages } from './images';

export type GalleryCategory = 'all' | 'fleet' | 'travel';

export interface GalleryItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategory, 'all'>;
  readonly caption: string;
  readonly label: string;
  readonly image: ImageAsset;
}

export const galleryFilters: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'fleet', label: 'Vehicles' },
  { id: 'travel', label: 'Travel Services' },
];

export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'sedan-vehicle',
    category: 'fleet',
    caption: 'Representative 4 Seater Sedan for airport pickups, city rides, and small families.',
    label: '04 PASSENGERS · 4 SEATER SEDAN',
    image: siteImages.sedan,
  },
  {
    id: 'tavera-vehicle',
    category: 'fleet',
    caption: 'Representative 9 Seater Tavera for family holidays and outstation travel.',
    label: '09 PASSENGERS · 9 SEATER TAVERA',
    image: siteImages.tavera,
  },
  {
    id: 'tempo-vehicle',
    category: 'fleet',
    caption: 'Representative 14 Seater Tempo Traveller for group trips and pilgrimage tours.',
    label: '14 PASSENGERS · TEMPO TRAVELLER',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'tourister-vehicle',
    category: 'fleet',
    caption: 'Representative Mahindra Tourister minibus for group travel and tours.',
    label: 'GROUP MINIBUS · MAHINDRA TOURISTER',
    image: siteImages.mahindraTourister,
  },
  {
    id: 'coach-vehicle',
    category: 'fleet',
    caption: 'Representative 21 Seater High Tech Coach for large groups and tour charters.',
    label: '21 PASSENGERS · HIGH TECH COACH',
    image: siteImages.highTechCoach,
  },
  {
    id: 'outstation-road',
    category: 'travel',
    caption: 'Scenic hill highways for one-way and multi-day outstation trips.',
    label: 'OUTSTATION TRIPS',
    image: siteImages.heroOutstation,
  },
  {
    id: 'airport-transfer',
    category: 'travel',
    caption: 'Timely airport pickups and drops for individuals and families.',
    label: 'AIRPORT TRANSPORTATION',
    image: siteImages.airportPickup,
  },
  {
    id: 'pilgrimage-travel',
    category: 'travel',
    caption: 'Comfortable group and family travel for temple and pilgrimage visits.',
    label: 'PILGRIMAGE TOURS',
    image: siteImages.pilgrimage,
  },
  {
    id: 'mountain-travel',
    category: 'travel',
    caption: 'Customized tour packages planned around your route and group size.',
    label: 'CUSTOMIZED TOUR PACKAGES',
    image: siteImages.mountainJourney,
  },
];
