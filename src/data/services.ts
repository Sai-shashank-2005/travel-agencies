import type { ImageAsset } from './images';
import { siteImages } from './images';

export interface ServiceOffering {
  readonly id: string;
  readonly anchor: string;
  readonly number: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly enquirySubject: string;
  readonly ctaLabel: string;
  readonly vehiclePrefill?: string;
  readonly image: ImageAsset;
}

export const travelServices: readonly ServiceOffering[] = [
  {
    id: 'devotional-trips',
    anchor: 'devotional-trips',
    number: '01',
    title: 'Devotional & Pilgrimage Trips',
    eyebrow: 'All Temple & Pilgrimage Tours',
    description:
      'Dedicated private and group vehicles for all devotional trips, single-temple darshans, and multi-temple pilgrimage circuits with unhurried schedules.',
    highlights: [
      'Single-day and multi-day temple & pilgrimage routes',
      'Comfortable seating for elders, families, and large devotional groups',
      'Flexible morning and evening darshan halts tailored to your plan',
    ],
    enquirySubject: 'Devotional & Pilgrimage Trip',
    ctaLabel: 'Book Devotional Trip',
    vehiclePrefill: '9-seater Tavera',
    image: siteImages.tavera,
  },
  {
    id: 'airport-pickup-drop',
    anchor: 'airport-pickup-drop',
    number: '02',
    title: 'Airport Pickup & Drop',
    eyebrow: 'Timely Terminal Transfers',
    description:
      'Punctual door-to-door airport pickups and drops for solo travellers, families, and arriving groups with ample luggage capacity.',
    highlights: [
      'On-time pickups from home, hotel, or airport terminal',
      '4-seater Sedan for individuals or Tavera & vans for family luggage',
      'Clear AC and Non-AC per-km rates with no hidden surprises',
    ],
    enquirySubject: 'Airport Pickup & Drop',
    ctaLabel: 'Book Airport Transfer',
    vehiclePrefill: '4-seater Sedan',
    image: siteImages.sedan,
  },
  {
    id: 'package-trips',
    anchor: 'package-trips',
    number: '03',
    title: 'Package Trips & Custom Tours',
    eyebrow: 'Planned Holiday Itineraries',
    description:
      'Complete weekend and multi-day tour packages tailored around your destinations, sightseeing stops, and group size.',
    highlights: [
      'Hill stations, heritage circuits, and custom holiday routes',
      'Flexible dates, pickup points, and sightseeing halts',
      'Right-sized AC or Non-AC vehicle matched to 4 to 21 passengers',
    ],
    enquirySubject: 'Package Trip & Custom Tour',
    ctaLabel: 'Enquire Package Trip',
    vehiclePrefill: '14-seater Tempo Traveller',
    image: siteImages.heroRoad,
  },
  {
    id: 'outstation-trips',
    anchor: 'outstation-trips',
    number: '04',
    title: 'Outstation Trips',
    eyebrow: 'One-Way & Round Trips',
    description:
      'Reliable chauffeur-driven vehicles for intercity travel, weekend getaways, and extended multi-day outstation journeys.',
    highlights: [
      'Available for one-way drops and multi-day round trips',
      'Choice of AC and Non-AC vehicles across all seating sizes',
      'Transparent per-km billing plus fixed daily driver allowance',
    ],
    enquirySubject: 'Outstation Trip',
    ctaLabel: 'Book Outstation Trip',
    vehiclePrefill: '9-seater Tavera',
    image: siteImages.tavera,
  },
  {
    id: 'family-event-travel',
    anchor: 'family-event-travel',
    number: '05',
    title: 'Family Holidays & Event Travel',
    eyebrow: 'Weddings, Functions & Outings',
    description:
      'Keep your whole family or wedding party comfortable together with coordinated pickups and spacious multi-seater vehicles.',
    highlights: [
      'Door-to-door pickups for family vacations, weddings, and functions',
      'Spacious 9-seater Tavera and 14-seater vans for luggage and elders',
      'Travel together in one vehicle at your family’s own pace',
    ],
    enquirySubject: 'Family Holiday & Event Travel',
    ctaLabel: 'Plan Family Travel',
    vehiclePrefill: '14-seater Tempo Traveller',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'group-corporate-tours',
    anchor: 'group-corporate-tours',
    number: '06',
    title: 'Group & Corporate Tours',
    eyebrow: '14 to 21 Passenger Charters',
    description:
      'Single-vehicle group transport for colleagues, college excursions, club outings, and large tour charters.',
    highlights: [
      '14-seater Tempo Traveller, 17-seater Tourister, and 21-seater High-Tech Coach options',
      'Coordinated group pickup and drop points for smooth departures',
      'Clear per-km rates with toll and parking billed transparently',
    ],
    enquirySubject: 'Group & Corporate Tour',
    ctaLabel: 'Book Group Travel',
    vehiclePrefill: '21-seater High-Tech Coach',
    image: siteImages.highTechCoach,
  },
];
