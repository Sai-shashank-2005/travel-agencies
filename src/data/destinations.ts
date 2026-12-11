import type { ImageAsset } from './images';
import { siteImages } from './images';

export interface DestinationChapter {
  id: string;
  name: string;
  region: string;
  eyebrow: string;
  story: string;
  roadNotes: string;
  pairedFleet: string;
  image: ImageAsset;
  secondaryImage?: ImageAsset;
}

export const destinations: readonly DestinationChapter[] = [
  {
    id: 'kerala',
    name: 'Kerala Backwaters',
    region: 'Kerala',
    eyebrow: 'Lagoons, Spice Ports & Palm Canals',
    story:
      'From heritage waterfront avenues in Kochi to the serene expanse of Vembanad and Alleppey’s shaded waterways, Kerala rewards unhurried travel where mornings unfold slowly beside still water.',
    roadNotes: 'Coastal highways & shaded lagoon approach lanes',
    pairedFleet: 'Innova Crysta · Premium Sedan',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'munnar',
    name: 'Munnar',
    region: 'Kerala High Ranges',
    eyebrow: 'Emerald Tea Ridges & Cloud Valleys',
    story:
      'As the road climbs past spice gardens and waterfalls into Munnar, terraced tea gardens roll across mist-softened slopes. Steady chauffeur pacing turns hairpin bends into effortless viewing.',
    roadNotes: 'Winding Western Ghats ascents & cool ridge mornings',
    pairedFleet: 'SUV · Innova Crysta',
    image: siteImages.munnar,
  },
  {
    id: 'ooty',
    name: 'Ooty',
    region: 'Tamil Nadu · Nilgiris',
    eyebrow: 'Eucalyptus Hairpins & Highland Gardens',
    story:
      'Rising into the Blue Mountains through tall silver oaks and eucalyptus groves, Ooty blends colonial-era ridge lanes, botanical lawns, and sweeping Nilgiri vistas.',
    roadNotes: '36-hairpin Kalhatti or Mettupalayam ghat approaches',
    pairedFleet: 'Innova Crysta · Tempo Traveller',
    image: siteImages.ooty,
  },
  {
    id: 'coonoor',
    name: 'Coonoor',
    region: 'Tamil Nadu · Nilgiris',
    eyebrow: 'Quiet Tea Estates & Heritage Bungalows',
    story:
      'Quieter and more intimate than its neighbouring ridge town, Coonoor invites slow drives past heritage planters’ clubs, valley lookouts, and velvety tea slopes.',
    roadNotes: 'Gentle hill roads connecting Mettupalayam & Ooty',
    pairedFleet: 'Sedan · Innova Crysta · SUV',
    image: siteImages.coonoor,
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Tamil Nadu · Palani Hills',
    eyebrow: 'Shola Forests & Monsoon Mist',
    story:
      'Set high in the Palani Hills, Kodaikanal offers pine-scented cliff roads, misty Vattakanal valleys, and tranquil lakeside mornings best enjoyed without watching the clock.',
    roadNotes: 'Steep Palani ghat climbs with dramatic valley drops',
    pairedFleet: 'SUV · Innova Crysta',
    image: siteImages.kodaikanal,
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    region: 'Tamil Nadu · Sacred Coast',
    eyebrow: 'Island Temple Corridors & Sea Bridges',
    story:
      'Crossing the sea toward Rameswaram brings a quiet shift in tempo. Long carved sandstone temple corridors and windswept coastal horizons call for patient, respectful coordination.',
    roadNotes: 'Open coastal highways & sea-bridge approach',
    pairedFleet: 'Innova Crysta · Tempo Traveller · Coach',
    image: siteImages.rameswaram,
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    region: 'Tamil Nadu · Cauvery Delta',
    eyebrow: 'Granite Chola Grandeur & Delta Calm',
    story:
      'Across the fertile Cauvery delta, Thanjavur’s towering sandstone gopurams and living bronze and classical music traditions anchor deeply rewarding cultural circuits.',
    roadNotes: 'Smooth delta highways linking Trichy & Kumbakonam',
    pairedFleet: 'Sedan · Innova Crysta · Mini Bus',
    image: siteImages.thanjavur,
  },
  {
    id: 'coorg',
    name: 'Coorg',
    region: 'Karnataka · Kodagu',
    eyebrow: 'Coffee Shade, Pepper Vines & Mist',
    story:
      'Under towering silver oaks draped with black pepper vines, Coorg’s winding estate lanes make the journey itself feel like stepping inside a tranquil plantation journal.',
    roadNotes: 'Rolling forested highways & plantation estate roads',
    pairedFleet: 'SUV · Innova Crysta',
    image: siteImages.coorg,
  },
  {
    id: 'mysore',
    name: 'Mysore',
    region: 'Karnataka',
    eyebrow: 'Royal Boulevards & Heritage Architecture',
    story:
      'Tree-lined avenues, sandstone palace silhouettes at dusk, and easy onward access toward Coorg, Kabini, and the Nilgiris make Mysuru an effortless anchor for South Indian road journeys.',
    roadNotes: 'Expressway access & scenic onward forest corridors',
    pairedFleet: 'Sedan · Premium Sedan · Innova Crysta',
    image: siteImages.mysore,
  },
];
