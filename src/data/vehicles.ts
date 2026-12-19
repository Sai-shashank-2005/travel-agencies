import type { ImageAsset } from './images';
import { siteImages } from './images';
import { getTariffById, type TariffRow } from './tariffs';

export type FleetFilterCategory = 'all' | 'compact-family' | 'group-van-coach';

export interface VehicleCapacitySpec {
  readonly numeral: string;
  readonly label: 'PASSENGERS';
  readonly seatingSummary: string;
}

export interface VehicleClass {
  readonly id: string;
  readonly name: string;
  readonly vehicleClass: string;
  readonly filterCategory: Exclude<FleetFilterCategory, 'all'>;
  readonly description: string;
  readonly passengers: VehicleCapacitySpec;
  readonly acAvailable: boolean;
  readonly nonAcAvailable: boolean;
  readonly rentalTerms: readonly string[];
  readonly tariffId: string;
  readonly enquiryLabel: string;
  readonly image: ImageAsset;
}

export const fleetCategories: readonly { id: FleetFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles (6)' },
  { id: 'compact-family', label: '04–09 Passengers (2)' },
  { id: 'group-van-coach', label: '14–21 Passengers (4)' },
];

export const vehicles: readonly VehicleClass[] = [
  {
    id: '4-seater-sedan',
    name: '4-seater Sedan',
    vehicleClass: 'Sedan',
    filterCategory: 'compact-family',
    description: '4-passenger sedan available in AC and Non-AC options with per-kilometre pricing.',
    passengers: {
      numeral: '04',
      label: 'PASSENGERS',
      seatingSummary: '04 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹14/km · Non-AC ₹13/km',
      'Daily driver allowance (Driver Bata): ₹500/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '4-seater',
    enquiryLabel: 'Enquire 4-seater Sedan',
    image: siteImages.sedan,
  },
  {
    id: '9-seater-tavera',
    name: '9-seater Tavera',
    vehicleClass: 'MUV',
    filterCategory: 'compact-family',
    description: '9-passenger Tavera available in AC and Non-AC options for small groups and families.',
    passengers: {
      numeral: '09',
      label: 'PASSENGERS',
      seatingSummary: '09 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹17/km · Non-AC ₹16/km',
      'Daily driver allowance (Driver Bata): ₹500/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '9-seater',
    enquiryLabel: 'Enquire 9-seater Tavera',
    image: siteImages.tavera,
  },
  {
    id: '14-seater-tempo-traveller',
    name: '14-seater Tempo Traveller',
    vehicleClass: 'Tempo Traveller',
    filterCategory: 'group-van-coach',
    description: '14-passenger Tempo Traveller available in AC and Non-AC options for group travel.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹24/km · Non-AC ₹23/km',
      'Daily driver allowance (Driver Bata): ₹600/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '14-seater',
    enquiryLabel: 'Enquire Tempo Traveller',
    image: siteImages.tempoTraveller,
  },
  {
    id: '14-seater-mahindra-tourister',
    name: '14-seater Mahindra Tourister',
    vehicleClass: 'Minibus',
    filterCategory: 'group-van-coach',
    description: '14-passenger Mahindra Tourister minibus available in AC and Non-AC options.',
    passengers: {
      numeral: '14',
      label: 'PASSENGERS',
      seatingSummary: '14 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹24/km · Non-AC ₹23/km',
      'Daily driver allowance (Driver Bata): ₹600/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '14-seater',
    enquiryLabel: 'Enquire 14-seater Tourister',
    image: siteImages.mahindraTourister,
  },
  {
    id: '17-seater-mahindra-tourister',
    name: '17-seater Mahindra Tourister',
    vehicleClass: 'Minibus',
    filterCategory: 'group-van-coach',
    description: '17-passenger Mahindra Tourister minibus available in AC and Non-AC options.',
    passengers: {
      numeral: '17',
      label: 'PASSENGERS',
      seatingSummary: '17 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹23/km · Non-AC ₹22/km',
      'Daily driver allowance (Driver Bata): ₹700/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '17-seater',
    enquiryLabel: 'Enquire 17-seater Tourister',
    image: siteImages.mahindraTourister17,
  },
  {
    id: '21-seater-high-tech-coach',
    name: '21-seater High-Tech Coach',
    vehicleClass: 'High-Tech Coach',
    filterCategory: 'group-van-coach',
    description: '21-passenger High-Tech Coach available in AC and Non-AC options for larger groups.',
    passengers: {
      numeral: '21',
      label: 'PASSENGERS',
      seatingSummary: '21 Passengers',
    },
    acAvailable: true,
    nonAcAvailable: true,
    rentalTerms: [
      'AC ₹30/km · Non-AC ₹26/km',
      'Daily driver allowance (Driver Bata): ₹700/day',
      'Toll and parking charges paid by customer',
    ],
    tariffId: '21-seater',
    enquiryLabel: 'Enquire 21-seater Coach',
    image: siteImages.highTechCoach,
  },
];

export function getVehicleTariff(vehicle: VehicleClass): TariffRow | undefined {
  return getTariffById(vehicle.tariffId);
}
