import type { ImageAsset } from './images';
import { siteImages } from './images';
import { getTariffById, type TariffRow } from './tariffs';

export type FleetFilterCategory = 'all' | 'compact-family' | 'group-van-coach';

export interface VehicleCapacitySpec {
  readonly numeral: string;
  readonly label: 'PASSENGERS';
  readonly seatingSummary: string;
  readonly isConfirmationPending: boolean;
  readonly note?: string;
}

export interface VehicleClass {
  readonly id: string;
  readonly name: string;
  readonly vehicleClass: string;
  readonly filterCategory: Exclude<FleetFilterCategory, 'all'>;
  readonly description: string;
  readonly suitabilityNote: string;
  readonly passengers: VehicleCapacitySpec;
  readonly acAvailable: boolean;
  readonly nonAcAvailable: boolean;
  readonly suitableJourneys: readonly string[];
  readonly tariffId: string;
  readonly enquiryLabel: string;
  readonly image: ImageAsset;
  readonly featuredOnHome: boolean;
}

export const fleetCategories: readonly { id: FleetFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles (5)' },
  { id: 'compact-family', label: '04–09 Passengers' },
  { id: 'group-van-coach', label: '14–21 Passengers' },
];

export const vehicles: readonly VehicleClass[] = [
  {
    id: '4-seater-sedan',
    name: '4 Seater Sedan',
    vehicleClass: 'Sedan',
    filterCategory: 'compact-family',
    description: 'Comfortable 4-passenger car for airport pickups, city travel, and outstation trips.',
    suitabilityNote: 'Ideal for small families and individual travellers.',
    passengers: {
      numeral: '04',
      label: 'PASSENGERS',
      seatingSummary: '04 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Airport pickups and drops', 'Small family trips', 'Outstation travel'],
    tariffId: '4-seater',
    enquiryLabel: 'Enquire 4 Seater Sedan',
    image: siteImages.sedan,
    featuredOnHome: true,
  },
  {
    id: '9-seater-tavera',
    name: '9 Seater Tavera',
    vehicleClass: 'Family MUV',
    filterCategory: 'compact-family',
    description: 'Spacious 9-passenger vehicle that keeps families and small groups together in one ride.',
    suitabilityNote: 'Great for family holidays and temple visits.',
    passengers: {
      numeral: '09',
      label: 'PASSENGERS',
      seatingSummary: '09 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Family road trips', 'Pilgrimage tours', 'Outstation travel'],
    tariffId: '9-seater',
    enquiryLabel: 'Enquire 9 Seater Tavera',
    image: siteImages.tavera,
    featuredOnHome: true,
  },
  {
    id: '14-seater-tempo-traveller',
    name: '14 Seater Tempo Traveller',
    vehicleClass: 'Tempo Traveller',
    filterCategory: 'group-van-coach',
    description: 'Practical 14-passenger van for large families, pilgrimage groups, and multi-day tours.',
    suitabilityNote: 'Comfortable group seating for longer journeys.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Group travel', 'Extended family trips', 'Pilgrimage tours'],
    tariffId: '14-seater',
    enquiryLabel: 'Enquire Tempo Traveller',
    image: siteImages.tempoTraveller,
    featuredOnHome: true,
  },
  {
    id: '14-seater-mahindra-tourister',
    name: '14 Seater Mahindra Tourister',
    vehicleClass: 'Minibus',
    filterCategory: 'group-van-coach',
    description: 'Group minibus for family outings, temple trips, and group tours.',
    suitabilityNote: 'Exact seating (14 or 17 seats) is confirmed when booking.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers (Fleet List)',
      isConfirmationPending: true,
      note: 'Note: Fleet list shows 14 Seater Mahindra Tourister, while pricing records also list a 17 Seater Mahindra Tourister. We confirm the exact seating and rate before booking.',
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Group travel', 'Pilgrimage tours', 'Customized tour packages'],
    tariffId: '14-seater',
    enquiryLabel: 'Enquire Mahindra Tourister',
    image: siteImages.mahindraTourister,
    featuredOnHome: true,
  },
  {
    id: '21-seater-high-tech-coach',
    name: '21 Seater High Tech Coach',
    vehicleClass: 'Tourist Coach',
    filterCategory: 'group-van-coach',
    description: 'Full 21-passenger coach for large family functions, group holidays, and pilgrimage tours.',
    suitabilityNote: 'Best suited for larger groups travelling together.',
    passengers: {
      numeral: '21',
      label: 'PASSENGERS',
      seatingSummary: '21 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Large group travel', 'Outstation tours', 'Customized tour packages'],
    tariffId: '21-seater',
    enquiryLabel: 'Enquire 21 Seater Coach',
    image: siteImages.highTechCoach,
    featuredOnHome: true,
  },
];

export function getVehicleTariff(vehicle: VehicleClass): TariffRow | undefined {
  return getTariffById(vehicle.tariffId);
}
