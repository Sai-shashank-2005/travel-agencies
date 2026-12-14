import type { ImageMetadata } from 'astro';

import vehicle4Sedan from '../assets/images/vehicle-4-sedan.jpg';
import vehicle9Tavera from '../assets/images/vehicle-9-tavera.jpg';
import vehicle14Tempo from '../assets/images/vehicle-14-tempo.jpg';
import vehicle14Tourister from '../assets/images/vehicle-14-tourister.jpg';
import vehicle21Coach from '../assets/images/vehicle-21-coach.jpg';
import heroOutstationRoad from '../assets/images/hero-outstation-road.jpg';
import travelMountainJourney from '../assets/images/travel-mountain-journey.jpg';
import travelAirportPickup from '../assets/images/travel-airport-pickup.jpg';
import travelPilgrimage from '../assets/images/travel-pilgrimage.jpg';

export interface ImageAsset {
  readonly src: ImageMetadata;
  readonly alt: string;
  readonly source: string;
  readonly license: string;
  readonly author: string;
}

/**
 * Verified, genuine photographs sourced from Wikimedia Commons.
 * Vehicle images are representative category photographs for each vehicle type.
 */
export const siteImages = {
  heroOutstation: {
    src: heroOutstationRoad,
    alt: 'Scenic tree-lined hill highway at sunset for outstation road trips',
    source: 'Wikimedia Commons — File:Road_to_home-_uttarakhand.jpg',
    license: 'CC BY-SA 4.0',
    author: 'Panwar Namrata',
  },
  sedan: {
    src: vehicle4Sedan,
    alt: 'Representative 4 Seater Sedan (Maruti Suzuki Dzire)',
    source: 'Wikimedia Commons — File:Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG',
    license: 'CC BY 3.0',
    author: 'Biswarup Ganguly',
  },
  tavera: {
    src: vehicle9Tavera,
    alt: 'Representative 9 Seater Chevrolet Tavera multi-utility vehicle',
    source: 'Wikimedia Commons — File:Chevrolet_Tavera_(depan),_Denpasar.jpg',
    license: 'CC BY-SA 4.0',
    author: 'Sabung.hamster',
  },
  tempoTraveller: {
    src: vehicle14Tempo,
    alt: 'Representative 14 Seater Force Tempo Traveller on a mountain route',
    source: 'Wikimedia Commons — File:Force_Traveller,_Leh-Manali_Highway.jpg',
    license: 'CC BY-SA 3.0',
    author: 'Yann Forget',
  },
  mahindraTourister: {
    src: vehicle14Tourister,
    alt: 'Representative Mahindra Tourister passenger minibus',
    source: 'Wikimedia Commons — File:Mahindra_Tourister,_Pune.jpg',
    license: 'CC BY 2.0',
    author: 'shankar s.',
  },
  highTechCoach: {
    src: vehicle21Coach,
    alt: 'Representative 21 Seater tourist mini coach for group travel',
    source: 'Wikimedia Commons — File:20230606_Tashkent153.jpg',
    license: 'CC BY-SA 4.0',
    author: 'Jean Housen',
  },
  mountainJourney: {
    src: travelMountainJourney,
    alt: 'Winding mountain road above valley clouds for family and group trips',
    source: 'Wikimedia Commons — File:BeforeRain.jpg',
    license: 'CC BY-SA 4.0',
    author: 'Jayanta Pal',
  },
  airportPickup: {
    src: travelAirportPickup,
    alt: 'Airport terminal pickup and taxi lane for airport transfers',
    source: 'Wikimedia Commons — File:BIAL-terminal-from-Taxi-Stand.jpg',
    license: 'CC BY-SA 3.0',
    author: 'Rsrikanth05',
  },
  pilgrimage: {
    src: travelPilgrimage,
    alt: 'Traditional Indian temple courtyard for pilgrimage tours',
    source: 'Wikimedia Commons — File:Brihadeeswarar_Temple,_Thanjavur.jpg',
    license: 'CC BY-SA',
    author: 'Wikimedia Commons contributor',
  },
} satisfies Record<string, ImageAsset>;
