import type { ImageMetadata } from 'astro';

import heroGhats from '../assets/images/hero-ghats.jpg';
import expChauffeurService from '../assets/images/exp-chauffeur-service.jpg';
import fleetInnovaCrysta from '../assets/images/fleet-innova-crysta.jpg';
import fleetSedan from '../assets/images/fleet-sedan.jpg';
import fleetPremiumSedan from '../assets/images/fleet-premium-sedan.jpg';
import fleetSuv from '../assets/images/fleet-suv.jpg';
import fleetTempoTraveller from '../assets/images/fleet-tempo-traveller.jpg';
import fleetMinibus from '../assets/images/fleet-minibus.jpg';
import fleetTouristCoach from '../assets/images/fleet-tourist-coach.jpg';
import destKeralaBackwaters from '../assets/images/dest-kerala-backwaters.jpg';
import destMunnar from '../assets/images/dest-munnar.jpg';
import destOoty from '../assets/images/dest-ooty.jpg';
import destCoonoor from '../assets/images/dest-coonoor.jpg';
import destKodaikanal from '../assets/images/dest-kodaikanal.jpg';
import destRameswaram from '../assets/images/dest-rameswaram.jpg';
import destThanjavur from '../assets/images/dest-thanjavur.jpg';
import destCoorg from '../assets/images/dest-coorg.jpg';
import destMysore from '../assets/images/dest-mysore.jpg';

export interface ImageAsset {
  src: ImageMetadata;
  alt: string;
}

export const siteImages = {
  heroGhats: {
    src: heroGhats,
    alt: 'Passenger tour vehicle ascending a scenic mountain highway at golden hour for MD Holidays outstation travel',
  },
  chauffeurService: {
    src: expChauffeurService,
    alt: 'Driver welcoming passengers beside a parked sedan under a sunlit portico for MD Holidays',
  },
  sedan: {
    src: fleetSedan,
    alt: 'White 4 Seater Sedan parked in a sunlit courtyard for private and airport travel',
  },
  tavera: {
    src: fleetSuv,
    alt: 'Spacious 9 Seater family and group MUV parked along a scenic hill viewpoint',
  },
  tempoTraveller: {
    src: fleetTempoTraveller,
    alt: '14 Seater Tempo Traveller parked on a palm-lined driveway for group and family tours',
  },
  mahindraTourister: {
    src: fleetMinibus,
    alt: 'Mahindra Tourister group minibus travelling along a palm-lined highway at dusk',
  },
  highTechCoach: {
    src: fleetTouristCoach,
    alt: '21 Seater High Tech Coach crossing a scenic coastal bridge for group tour charters',
  },
  airportSedan: {
    src: fleetPremiumSedan,
    alt: 'Sedan arriving under a stone hotel portico for airport pickup and drop service',
  },
  outstationTourer: {
    src: fleetInnovaCrysta,
    alt: 'Touring passenger vehicle along a tree-lined estate avenue for outstation family trips',
  },
  keralaBackwaters: {
    src: destKeralaBackwaters,
    alt: 'Traditional wooden houseboat gliding across calm Kerala backwaters at sunrise',
  },
  munnar: {
    src: destMunnar,
    alt: 'Terraced tea plantations in Munnar enveloped in morning valley mist',
  },
  ooty: {
    src: destOoty,
    alt: 'Rolling Nilgiri hills and winding hillside roads near Ooty',
  },
  coonoor: {
    src: destCoonoor,
    alt: 'Green tea estates on the hillside slopes near Coonoor in the Nilgiris',
  },
  kodaikanal: {
    src: destKodaikanal,
    alt: 'Misty forest valleys and Palani hills around Kodaikanal',
  },
  rameswaram: {
    src: destRameswaram,
    alt: 'Carved sandstone pillared temple corridor in Rameswaram',
  },
  thanjavur: {
    src: destThanjavur,
    alt: 'Sandstone temple gopuram and courtyard in Thanjavur',
  },
  coorg: {
    src: destCoorg,
    alt: 'Coffee slopes and mist-wrapped valley terraces in Coorg',
  },
  mysore: {
    src: destMysore,
    alt: 'Illuminated palace domes along a tree-lined avenue in Mysore at dusk',
  },
} satisfies Record<string, ImageAsset>;
