import type { ImageAsset } from './images';
import { siteImages } from './images';

export type GalleryCategory = 'all' | 'destinations' | 'fleet' | 'experiences';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  caption: string;
  locationLabel: string;
  aspectClass: string;
  colSpanClass: string;
  image: ImageAsset;
}

export const galleryFilters: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Frames' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'fleet', label: 'Vehicles' },
  { id: 'experiences', label: 'Travel Moments' },
];

export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'western-ghats-dawn',
    category: 'destinations',
    caption: 'Golden-hour climb along mist-softened Western Ghats tea slopes.',
    locationLabel: 'WESTERN GHATS · DAWN ASCENT',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-8',
    image: siteImages.heroGhats,
  },
  {
    id: 'chauffeur-arrival',
    category: 'experiences',
    caption: 'Attentive door-side hospitality beneath a sunlit heritage portico.',
    locationLabel: 'HERITAGE ARRIVAL · CHAUFFEUR SERVICE',
    aspectClass: 'aspect-[9/10]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.chauffeurService,
  },
  {
    id: 'innova-coorg',
    category: 'fleet',
    caption: 'Toyota Innova Crysta poised on a shaded Kodagu coffee estate road.',
    locationLabel: 'COORG ESTATE · INNOVA CRYSTA',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.innovaCrysta,
  },
  {
    id: 'alleppey-sunrise',
    category: 'destinations',
    caption: 'Quiet wooden kettuvallam gliding across calm morning backwaters.',
    locationLabel: 'KERALA · BACKWATER DAWN',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'rameswaram-corridor',
    category: 'destinations',
    caption: 'Warm morning light across carved sandstone temple colonnades.',
    locationLabel: 'RAMESWARAM · SACRED CORRIDOR',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.rameswaram,
  },
  {
    id: 'sedan-courtyard',
    category: 'fleet',
    caption: 'Executive sedan awaiting departure in a sunlit heritage courtyard.',
    locationLabel: 'CHETTINAD COURTYARD · SEDAN',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.sedan,
  },
  {
    id: 'coach-coastal',
    category: 'fleet',
    caption: 'Luxury tourist coach crossing sunlit coastal waters for group tours.',
    locationLabel: 'COASTAL CORRIDOR · TOURIST COACH',
    aspectClass: 'aspect-[16/9]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.touristCoach,
  },
  {
    id: 'munnar-mist',
    category: 'destinations',
    caption: 'Layered green tea ridges wrapped in high-range morning cloud.',
    locationLabel: 'MUNNAR · HIGH RANGE MIST',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'md:col-span-4',
    image: siteImages.munnar,
  },
  {
    id: 'premium-sedan-portico',
    category: 'experiences',
    caption: 'Evening portico arrival in a dark charcoal flagship executive sedan.',
    locationLabel: 'CITY PROTOCOL · PREMIUM SEDAN',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-8',
    image: siteImages.premiumSedan,
  },
  {
    id: 'tempo-kerala',
    category: 'fleet',
    caption: 'Luxury Tempo Traveller prepared for extended family journeys.',
    locationLabel: 'KERALA RESORT · TEMPO TRAVELLER',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'mysore-dusk',
    category: 'destinations',
    caption: 'Royal sandstone silhouettes and lantern-lit boulevards at twilight.',
    locationLabel: 'MYSURU · ROYAL TWILIGHT',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'md:col-span-6',
    image: siteImages.mysore,
  },
];
