import type { ImageMetadata } from 'astro';

import vehicle4Sedan from '../assets/images/vehicle-4-sedan.jpg';
import vehicle9Tavera from '../assets/images/vehicle-9-tavera.jpg';
import vehicle14Tempo from '../assets/images/vehicle-14-tempo.jpg';
import vehicle17Tourister from '../assets/images/vehicle-17-tourister.jpg';
import vehicle21Coach from '../assets/images/vehicle-21-coach.jpg';
import heroOutstationRoad from '../assets/images/hero-outstation-road.jpg';

export interface ImageAsset {
  readonly src: ImageMetadata;
  readonly alt: string;
  readonly source: string;
  readonly license: string;
  readonly author: string;
}

/**
 * Vehicle images are representative category photographs for each vehicle type.
 */
export const siteImages = {
  heroRoad: {
    src: heroOutstationRoad,
    alt: 'Scenic tree-lined highway at sunset for road travel',
    source: 'Wikimedia Commons — File:Road_to_home-_uttarakhand.jpg',
    license: 'CC BY-SA 4.0',
    author: 'Panwar Namrata',
  },
  sedan: {
    src: vehicle4Sedan,
    alt: 'Representative 4-seater Sedan (Maruti Suzuki Dzire)',
    source: 'Wikimedia Commons — File:Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG',
    license: 'CC BY 3.0',
    author: 'Biswarup Ganguly',
  },
  tavera: {
    src: vehicle9Tavera,
    alt: 'Representative 9-seater Chevrolet Tavera multi-utility vehicle',
    source: 'Owner-supplied Chevrolet Tavera photograph (enhanced)',
    license: 'Owner-supplied',
    author: 'MD HOLIDAYS',
  },
  tempoTraveller: {
    src: vehicle14Tempo,
    alt: 'Representative 14-seater Force Traveller van',
    source: 'Owner-supplied 14-seater Force Traveller photograph (enhanced)',
    license: 'Owner-supplied',
    author: 'MD HOLIDAYS',
  },
  mahindraTourister17: {
    src: vehicle17Tourister,
    alt: 'Representative 17-seater Mahindra Tourister Excelo passenger minibus',
    source: 'Owner-supplied Mahindra Tourister Excelo photograph (enhanced)',
    license: 'Owner-supplied',
    author: 'MD HOLIDAYS',
  },
  highTechCoach: {
    src: vehicle21Coach,
    alt: 'MD Travels 21-seater High-Tech Coach for group travel',
    source: 'Owner-supplied MD Travels 21-seater coach photograph (enhanced)',
    license: 'Owner-supplied',
    author: 'MD HOLIDAYS',
  },
} satisfies Record<string, ImageAsset>;
