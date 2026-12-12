import type { ImageAsset } from './images';
import { siteImages } from './images';

export interface DestinationChapter {
  readonly id: string;
  readonly name: string;
  readonly region: string;
  readonly eyebrow: string;
  readonly story: string;
  readonly roadNotes: string;
  readonly pairedFleet: string;
  readonly image: ImageAsset;
}

export const destinations: readonly DestinationChapter[] = [
  {
    id: 'kerala',
    name: 'Kerala Backwaters',
    region: 'Kerala',
    eyebrow: 'Backwaters & Coast',
    story:
      'Travel smoothly from Kochi to Alleppey’s calm backwaters in an AC or Non-AC vehicle sized for your family.',
    roadNotes: 'Coastal highways and backwater routes',
    pairedFleet: '4 Seater Sedan · 9 Seater Tavera',
    image: siteImages.keralaBackwaters,
  },
  {
    id: 'munnar',
    name: 'Munnar',
    region: 'Kerala',
    eyebrow: 'Tea Gardens & Hills',
    story:
      'Enjoy scenic hill drives through Munnar’s green tea estates with comfortable seating for families and groups.',
    roadNotes: 'Mountain hill roads',
    pairedFleet: '4 Seater Sedan · 9 Seater Tavera',
    image: siteImages.munnar,
  },
  {
    id: 'ooty',
    name: 'Ooty',
    region: 'Tamil Nadu',
    eyebrow: 'Nilgiri Hills',
    story:
      'Visit Ooty’s gardens, lakes, and mountain viewpoints with vehicles suited for hill travel.',
    roadNotes: 'Nilgiri ghat hill roads',
    pairedFleet: '9 Seater Tavera · 14 Seater Tempo Traveller',
    image: siteImages.ooty,
  },
  {
    id: 'coonoor',
    name: 'Coonoor',
    region: 'Tamil Nadu',
    eyebrow: 'Tea Estates & Viewpoints',
    story:
      'A peaceful hill stop near Ooty known for green tea slopes and relaxed family drives.',
    roadNotes: 'Hill roads near Ooty',
    pairedFleet: '4 Seater Sedan · 9 Seater Tavera',
    image: siteImages.coonoor,
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Tamil Nadu',
    eyebrow: 'Cool Hill Station',
    story:
      'Popular for family holidays and group tours featuring pine forests, lakes, and valley viewpoints.',
    roadNotes: 'Hill climb roads',
    pairedFleet: '9 Seater Tavera · 14 Seater Tempo Traveller',
    image: siteImages.kodaikanal,
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    region: 'Tamil Nadu',
    eyebrow: 'Pilgrimage Destination',
    story:
      'A major pilgrimage destination well suited for family and senior-friendly group temple tours.',
    roadNotes: 'Coastal highways and sea bridge',
    pairedFleet: '9 Seater Tavera · 14 Seater Tempo Traveller · 21 Seater Coach',
    image: siteImages.rameswaram,
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    region: 'Tamil Nadu',
    eyebrow: 'Heritage & Temples',
    story:
      'Famous for grand temple architecture and a key stop on South Indian pilgrimage and family tours.',
    roadNotes: 'Intercity highways',
    pairedFleet: '4 Seater Sedan · 14 Seater Mahindra Tourister',
    image: siteImages.thanjavur,
  },
  {
    id: 'coorg',
    name: 'Coorg',
    region: 'Karnataka',
    eyebrow: 'Coffee Estates & Hills',
    story:
      'A favourite weekend hill getaway with green coffee plantations and calm countryside roads.',
    roadNotes: 'Forested hill highways',
    pairedFleet: '4 Seater Sedan · 9 Seater Tavera',
    image: siteImages.coorg,
  },
  {
    id: 'mysore',
    name: 'Mysore',
    region: 'Karnataka',
    eyebrow: 'Palace & City Tours',
    story:
      'Known for its royal palace and clean avenues, often combined with Coorg and Ooty trips.',
    roadNotes: 'Expressway and onward hill routes',
    pairedFleet: '4 Seater Sedan · 9 Seater Tavera · 21 Seater Coach',
    image: siteImages.mysore,
  },
];
