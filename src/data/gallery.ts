import type { ImageAsset } from './images';
import { siteImages } from './images';
import { formatTariffNote, getTariffById } from './tariffs';

export type GalleryCategory = 'all' | 'compact-family' | 'group-van-coach';

export interface GalleryItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategory, 'all'>;
  readonly caption: string;
  readonly label: string;
  readonly image: ImageAsset;
}

function buildGalleryCaption(vehicleLabel: string, tariffId: string): string {
  const tariff = getTariffById(tariffId);
  return tariff
    ? `Representative ${vehicleLabel} · ${formatTariffNote(tariff)}.`
    : `Representative ${vehicleLabel}.`;
}

export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'sedan-vehicle',
    category: 'compact-family',
    caption: buildGalleryCaption('4-seater Sedan', '4-seater'),
    label: '04 PASSENGERS · 4-SEATER SEDAN',
    image: siteImages.sedan,
  },
  {
    id: 'tavera-vehicle',
    category: 'compact-family',
    caption: buildGalleryCaption('9-seater Tavera', '9-seater'),
    label: '09 PASSENGERS · 9-SEATER TAVERA',
    image: siteImages.tavera,
  },
  {
    id: 'tempo-traveller-vehicle',
    category: 'group-van-coach',
    caption: buildGalleryCaption('14-seater Tempo Traveller', '14-seater'),
    label: '14 PASSENGERS · TEMPO TRAVELLER',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'tourister-17-vehicle',
    category: 'group-van-coach',
    caption: buildGalleryCaption('17-seater Mahindra Tourister', '17-seater'),
    label: '17 PASSENGERS · MAHINDRA TOURISTER',
    image: siteImages.mahindraTourister17,
  },
  {
    id: 'coach-vehicle',
    category: 'group-van-coach',
    caption: buildGalleryCaption('21-seater High-Tech Coach', '21-seater'),
    label: '21 PASSENGERS · HIGH-TECH COACH',
    image: siteImages.highTechCoach,
  },
];

const compactCount = galleryItems.filter((item) => item.category === 'compact-family').length;
const groupCount = galleryItems.filter((item) => item.category === 'group-van-coach').length;

export const galleryFilters: readonly { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: `All Vehicles (${galleryItems.length})` },
  { id: 'compact-family', label: `04–09 Seaters (${compactCount})` },
  { id: 'group-van-coach', label: `14–21 Seaters (${groupCount})` },
];
