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
  { id: 'compact-family', label: 'Sedan & Tavera (04–09)' },
  { id: 'group-van-coach', label: 'Tempo, Tourister & Coach (14–21)' },
];

export const vehicles: readonly VehicleClass[] = [
  {
    id: '4-seater-sedan',
    name: '4 Seater Sedan',
    vehicleClass: 'Sedan',
    filterCategory: 'compact-family',
    description:
      'Comfortable car for airport pickups, city travel, and outstation trips.',
    suitabilityNote: 'Suitable for small families and individual travel.',
    passengers: {
      numeral: '04',
      label: 'PASSENGERS',
      seatingSummary: '04 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Airport transportation', 'Family trips', 'Outstation trips'],
    tariffId: '4-seater',
    enquiryLabel: 'Enquire 4 Seater Sedan',
    image: siteImages.sedan,
    featuredOnHome: true,
  },
  {
    id: '9-seater-tavera',
    name: '9 Seater Tavera',
    vehicleClass: 'Multi-Utility Vehicle',
    filterCategory: 'compact-family',
    description:
      'Spacious 9-passenger vehicle that keeps families and small groups together in one car.',
    suitabilityNote: 'Suitable for comfortable group and family travel.',
    passengers: {
      numeral: '09',
      label: 'PASSENGERS',
      seatingSummary: '09 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Family trips', 'Pilgrimage tours', 'Outstation trips'],
    tariffId: '9-seater',
    enquiryLabel: 'Enquire 9 Seater Tavera',
    image: siteImages.tavera,
    featuredOnHome: true,
  },
  {
    id: '14-seater-tempo-traveller',
    name: '14 Seater Tempo Traveller',
    vehicleClass: 'Group Van',
    filterCategory: 'group-van-coach',
    description:
      'Practical group van for extended families, pilgrimage groups, and multi-day tours.',
    suitabilityNote: 'Suitable for larger families and group journeys.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Group travel', 'Family trips', 'Pilgrimage tours'],
    tariffId: '14-seater',
    enquiryLabel: 'Enquire Tempo Traveller',
    image: siteImages.tempoTraveller,
    featuredOnHome: true,
  },
  {
    id: '14-seater-mahindra-tourister',
    name: '14 Seater Mahindra Tourister',
    vehicleClass: 'Tourist Minibus',
    filterCategory: 'group-van-coach',
    description:
      'Group minibus suited for organized family holidays, pilgrimage circuits, and group tours.',
    suitabilityNote: 'Suitable for group travel and customized tour packages.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers (Fleet Spec) · 17-Seater Tariff Pending Confirmation',
      isConfirmationPending: true,
      note: 'Requires Business Confirmation: Fleet details list 14 Seater Mahindra Tourister, while tariff notes list 17 Seater Mahindra Tourister. Confirm seating and rate when booking.',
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
    description:
      'Full-size 21-passenger coach for big family trips, pilgrimage groups, and group tours.',
    suitabilityNote: 'Suitable for larger groups.',
    passengers: {
      numeral: '21',
      label: 'PASSENGERS',
      seatingSummary: '21 Passengers',
      isConfirmationPending: false,
    },
    acAvailable: true,
    nonAcAvailable: true,
    suitableJourneys: ['Group travel', 'Outstation trips', 'Customized tour packages'],
    tariffId: '21-seater',
    enquiryLabel: 'Enquire 21 Seater Coach',
    image: siteImages.highTechCoach,
    featuredOnHome: true,
  },
];

export function getVehicleTariff(vehicle: VehicleClass): TariffRow | undefined {
  return getTariffById(vehicle.tariffId);
}
