import type { ImageAsset } from './images';
import { siteImages } from './images';
import { getTariffById, tariffConditions, type TariffRow } from './tariffs';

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

function buildRentalTerms(tariffId: string): readonly string[] {
  const tariff = getTariffById(tariffId);
  if (!tariff) return [tariffConditions.tollAndParkingNotice];
  return [
    `AC ₹${tariff.acRatePerKm}/km · Non-AC ₹${tariff.nonAcRatePerKm}/km`,
    `Daily driver allowance (Driver Bata): ₹${tariff.driverAllowancePerDay}/day`,
    'Toll and parking charges paid by customer',
  ];
}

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
    rentalTerms: buildRentalTerms('4-seater'),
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
    rentalTerms: buildRentalTerms('9-seater'),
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
    rentalTerms: buildRentalTerms('14-seater'),
    tariffId: '14-seater',
    enquiryLabel: 'Enquire Tempo Traveller',
    image: siteImages.tempoTraveller,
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
    rentalTerms: buildRentalTerms('17-seater'),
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
    rentalTerms: buildRentalTerms('21-seater'),
    tariffId: '21-seater',
    enquiryLabel: 'Enquire 21-seater Coach',
    image: siteImages.highTechCoach,
  },
];

const compactCount = vehicles.filter((v) => v.filterCategory === 'compact-family').length;
const groupCount = vehicles.filter((v) => v.filterCategory === 'group-van-coach').length;

export const fleetCategories: readonly { id: FleetFilterCategory; label: string }[] = [
  { id: 'all', label: `All Vehicles (${vehicles.length})` },
  { id: 'compact-family', label: `04–09 Passengers (${compactCount})` },
  { id: 'group-van-coach', label: `14–21 Passengers (${groupCount})` },
];

export function getVehicleTariff(vehicle: VehicleClass): TariffRow | undefined {
  return getTariffById(vehicle.tariffId);
}
