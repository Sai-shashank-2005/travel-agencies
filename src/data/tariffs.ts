/**
 * Confirmed Vehicle Tariff Rates for MD HOLIDAYS — TOURS AND TRAVELS.
 * All figures match the client-confirmed pricing schedule exactly.
 */

export interface TariffRow {
  readonly id: string;
  readonly seatCategoryLabel: string;
  readonly capacityNumber: string;
  readonly associatedVehicle: string;
  readonly enquiryVehicle: string;
  readonly acRatePerKm: number;
  readonly nonAcRatePerKm: number;
  readonly driverAllowancePerDay: number;
}

export const tariffData: readonly TariffRow[] = [
  {
    id: '4-seater',
    seatCategoryLabel: '4 Seater',
    capacityNumber: '04',
    associatedVehicle: '4-seater Sedan',
    enquiryVehicle: '4-seater Sedan',
    acRatePerKm: 14,
    nonAcRatePerKm: 13,
    driverAllowancePerDay: 500,
  },
  {
    id: '9-seater',
    seatCategoryLabel: '9 Seater',
    capacityNumber: '09',
    associatedVehicle: '9-seater Tavera',
    enquiryVehicle: '9-seater Tavera',
    acRatePerKm: 17,
    nonAcRatePerKm: 16,
    driverAllowancePerDay: 500,
  },
  {
    id: '14-seater',
    seatCategoryLabel: '14 Seater',
    capacityNumber: '14',
    associatedVehicle: '14-seater Tempo Traveller',
    enquiryVehicle: '14-seater Tempo Traveller',
    acRatePerKm: 24,
    nonAcRatePerKm: 23,
    driverAllowancePerDay: 600,
  },
  {
    id: '17-seater',
    seatCategoryLabel: '17 Seater',
    capacityNumber: '17',
    associatedVehicle: '17-seater Mahindra Tourister',
    enquiryVehicle: '17-seater Mahindra Tourister',
    acRatePerKm: 23,
    nonAcRatePerKm: 22,
    driverAllowancePerDay: 700,
  },
  {
    id: '21-seater',
    seatCategoryLabel: '21 Seater',
    capacityNumber: '21',
    associatedVehicle: '21-seater High-Tech Coach',
    enquiryVehicle: '21-seater High-Tech Coach',
    acRatePerKm: 30,
    nonAcRatePerKm: 26,
    driverAllowancePerDay: 700,
  },
];

export const tariffConditions = {
  tollAndParkingNotice: 'Toll charges and parking charges are paid by the customer.',
  generalTerms: [
    'Per-kilometre rates apply separately for AC and Non-AC vehicles.',
    'Daily driver allowance (Driver Bata) applies per day based on the selected vehicle.',
    'Toll charges are paid by the customer.',
    'Parking charges are paid by the customer.',
  ],
} as const;

export function getTariffById(id: string): TariffRow | undefined {
  return tariffData.find((row) => row.id === id);
}

export function getTariffByVehicleName(name: string): TariffRow | undefined {
  const normalized = name.trim().toLowerCase();
  return tariffData.find(
    (row) =>
      row.associatedVehicle.toLowerCase() === normalized ||
      row.enquiryVehicle.toLowerCase() === normalized
  );
}

export function formatTariffNote(row: TariffRow): string {
  return `AC ₹${row.acRatePerKm}/km · Non-AC ₹${row.nonAcRatePerKm}/km · Driver Bata ₹${row.driverAllowancePerDay}/day`;
}
