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
    alt: 'Dark forest-green luxury SUV ascending a misty Western Ghats mountain road at golden hour',
  },
  chauffeurService: {
    src: expChauffeurService,
    alt: 'Uniformed Aaroha chauffeur opening the rear door of a dark luxury sedan beneath a sunlit heritage portico',
  },
  innovaCrysta: {
    src: fleetInnovaCrysta,
    alt: 'Metallic silver Toyota Innova Crysta parked along a mist-draped Coorg coffee estate avenue',
  },
  sedan: {
    src: fleetSedan,
    alt: 'Pearl-white executive sedan parked inside a sunlit South Indian heritage courtyard',
  },
  premiumSedan: {
    src: fleetPremiumSedan,
    alt: 'Dark charcoal flagship luxury sedan arriving under a carved stone heritage hotel portico at golden hour',
  },
  suv: {
    src: fleetSuv,
    alt: 'Dark charcoal luxury SUV parked at a misty Kodaikanal mountain ridge overlook',
  },
  tempoTraveller: {
    src: fleetTempoTraveller,
    alt: 'Champagne-silver luxury Tempo Traveller on a shaded Kerala resort driveway framed by palms',
  },
  miniBus: {
    src: fleetMinibus,
    alt: 'Modern executive mini bus cruising along a palm-lined South Indian coastal highway at dusk',
  },
  touristCoach: {
    src: fleetTouristCoach,
    alt: 'Pearl-champagne luxury tourist coach crossing a sweeping arched coastal sea bridge at golden hour',
  },
  keralaBackwaters: {
    src: destKeralaBackwaters,
    alt: 'Handcrafted wooden kettuvallam houseboat gliding across calm Kerala backwaters at sunrise',
  },
  munnar: {
    src: destMunnar,
    alt: 'Terraced emerald tea plantations in Munnar enveloped in gentle morning valley mist',
  },
  ooty: {
    src: destOoty,
    alt: 'Rolling Nilgiri mountain slopes and winding hillside lanes near Ooty',
  },
  coonoor: {
    src: destCoonoor,
    alt: 'Lush manicured tea estates on the hillside slopes near Coonoor in the Nilgiris',
  },
  kodaikanal: {
    src: destKodaikanal,
    alt: 'Misty forest valleys and monsoon-washed Palani hills around Vattakanal, Kodaikanal',
  },
  rameswaram: {
    src: destRameswaram,
    alt: 'Sunlit carved sandstone pillared temple corridor in Rameswaram',
  },
  thanjavur: {
    src: destThanjavur,
    alt: 'Golden sandstone gopuram and temple courtyard of Brihadisvara Temple in Thanjavur',
  },
  coorg: {
    src: destCoorg,
    alt: 'Shade-grown coffee slopes and mist-wrapped valley terraces in Kodagu (Coorg)',
  },
  mysore: {
    src: destMysore,
    alt: 'Indo-Saracenic palace domes glowing softly along a tree-lined avenue in Mysuru at dusk',
  },
} satisfies Record<string, ImageAsset>;
