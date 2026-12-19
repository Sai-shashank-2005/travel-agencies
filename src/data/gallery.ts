import type { ImageAsset } from './images';
import { siteImages } from './images';

export type GalleryCategory = 'all' | 'compact-family' | 'group-van-coach';

export interface GalleryItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategory, 'all'>;
  readonly caption: string;
  readonly label: string;
  readonly image: ImageAsset;
}

export const galleryFilters: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles (6)' },
  { id: 'compact-family', label: '04–09 Seaters (2)' },
  { id: 'group-van-coach', label: '14–21 Seaters (4)' },
];

export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'sedan-vehicle',
    category: 'compact-family',
    caption: 'Representative 4-seater Sedan · AC ₹14/km · Non-AC ₹13/km · Driver Bata ₹500/day.',
    label: '04 PASSENGERS · 4-SEATER SEDAN',
    image: siteImages.sedan,
  },
  {
    id: 'tavera-vehicle',
    category: 'compact-family',
    caption: 'Representative 9-seater Tavera · AC ₹17/km · Non-AC ₹16/km · Driver Bata ₹500/day.',
    label: '09 PASSENGERS · 9-SEATER TAVERA',
    image: siteImages.tavera,
  },
  {
    id: 'tempo-vehicle',
    category: 'group-van-coach',
    caption: 'Representative 14-seater Tempo Traveller · AC ₹24/km · Non-AC ₹23/km · Driver Bata ₹600/day.',
    label: '14 PASSENGERS · TEMPO TRAVELLER',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'tourister-14-vehicle',
    category: 'group-van-coach',
    caption: 'Representative 14-seater Mahindra Tourister · AC ₹24/km · Non-AC ₹23/km · Driver Bata ₹600/day.',
    label: '14 PASSENGERS · MAHINDRA TOURISTER',
    image: siteImages.mahindraTourister,
  },
  {
    id: 'tourister-17-vehicle',
    category: 'group-van-coach',
    caption: 'Representative 17-seater Mahindra Tourister · AC ₹23/km · Non-AC ₹22/km · Driver Bata ₹700/day.',
    label: '17 PASSENGERS · MAHINDRA TOURISTER',
    image: siteImages.mahindraTourister17,
  },
  {
    id: 'coach-vehicle',
    category: 'group-van-coach',
    caption: 'Representative 21-seater High-Tech Coach · AC ₹30/km · Non-AC ₹26/km · Driver Bata ₹700/day.',
    label: '21 PASSENGERS · HIGH-TECH COACH',
    image: siteImages.highTechCoach,
  },
];
