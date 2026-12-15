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
    id: 'outstation-trips',
    anchor: 'outstation-trips',
    number: '01',
    title: 'Outstation Trips',
    eyebrow: 'One-Way & Round Trips',
    description:
      'Hire a vehicle with driver for intercity and multi-day outstation journeys across 4, 9, 14, and 21-passenger options.',
    highlights: [
      'Choice of AC and Non-AC vehicles',
      'Clear per-km rates and daily driver allowance',
      'Toll and parking fees paid by the customer',
    ],
    enquirySubject: 'Outstation Trip',
    ctaLabel: 'Book Outstation Trip',
    image: siteImages.heroOutstation,
  },
  {
    id: 'family-trips',
    anchor: 'family-trips',
    number: '02',
    title: 'Family Trips',
    eyebrow: '04 to 14 Passengers',
    description:
      'Comfortable door-to-door vehicle rentals for small and extended families travelling together at their own pace.',
    highlights: [
      '4 Seater Sedan for small families',
      '9 Seater Tavera or 14 Seater Tempo Traveller for larger families',
      'Pickup from your home, hotel, or station',
    ],
    enquirySubject: 'Family Trip',
    ctaLabel: 'Plan Family Trip',
    vehiclePrefill: '9 Seater Tavera',
    image: siteImages.tavera,
  },
  {
    id: 'group-travel',
    anchor: 'group-travel',
    number: '03',
    title: 'Group Travel',
    eyebrow: '14 to 21 Passengers',
    description:
      'Keep your whole group in one vehicle with our Tempo Traveller, Mahindra Tourister, or 21 Seater High Tech Coach.',
    highlights: [
      '14 Seater Tempo Traveller and Mahindra Tourister',
      '21 Seater High Tech Coach for larger groups',
      'Transparent AC and Non-AC per-km pricing',
    ],
    enquirySubject: 'Group Travel',
    ctaLabel: 'Enquire Group Travel',
    vehiclePrefill: '14 Seater Tempo Traveller',
    image: siteImages.tempoTraveller,
  },
  {
    id: 'pilgrimage-tours',
    anchor: 'pilgrimage-tours',
    number: '04',
    title: 'Pilgrimage Tours',
    eyebrow: 'Temple & Religious Trips',
    description:
      'Dedicated family and group vehicles for temple visits and religious tours with relaxed schedules.',
    highlights: [
      '9 Seater Tavera, 14 Seater vans, and 21 Seater Coach available',
      'Flexible morning and evening darshan stops',
      'Comfortable seating for elders and families',
    ],
    enquirySubject: 'Pilgrimage Tour',
    ctaLabel: 'Plan Pilgrimage Tour',
    image: siteImages.pilgrimage,
  },
  {
    id: 'airport-transportation',
    anchor: 'airport-transportation',
    number: '05',
    title: 'Airport Transportation',
    eyebrow: 'Pickups & Drops',
    description:
      'On-time airport pickups and drops in a 4 Seater Sedan for individuals or larger vehicles for family arrivals.',
    highlights: [
      'Timely pickup and drop service',
      '4 Seater Sedan or 9 Seater Tavera for luggage and groups',
      'Easy booking via our Contact page',
    ],
    enquirySubject: 'Airport Transportation',
    ctaLabel: 'Book Airport Transfer',
    vehiclePrefill: '4 Seater Sedan',
    image: siteImages.airportPickup,
  },
  {
    id: 'customized-tour-packages',
    anchor: 'customized-tour-packages',
    number: '06',
    title: 'Customized Tour Packages',
    eyebrow: 'Built Around Your Plan',
    description:
      'Share your pickup point, destinations, travel dates, and passenger count—we will match the right vehicle and share the pricing.',
    highlights: [
      'Custom routes, stops, and travel dates',
      'Choice of 04, 09, 14, or 21-passenger vehicles',
      'AC and Non-AC options',
    ],
    enquirySubject: 'Customized Tour Package',
    ctaLabel: 'Request Custom Package',
    image: siteImages.mountainJourney,
  },
];
