/**
 * Centralized Official Vehicle Tariff Configuration for MD HOLIDAYS — TOURS AND TRAVELS.
 * All numerical figures are preserved verbatim from supplied running-kilometre rates (INR).
 *
 * IMPORTANT DATA DISCREPANCY FLAG:
 * - Fleet notes list: "14 Seater Mahindra Tourister"
 * - Tariff notes list: "17 Seater Mahindra Tourister"
 * Both are kept explicitly distinct and flagged for business confirmation rather than silently merged.
 */

export interface TariffRow {
  readonly id: string;
  readonly seatCategoryLabel: string;
  readonly capacityNumber: string;
  readonly associatedVehicle: string;
  readonly acRatePerKm: number;
  readonly nonAcRatePerKm: number;
  readonly driverAllowancePerDay: number;
  readonly isDiscrepancyPending: boolean;
  readonly clarificationNote?: string;
}

export const tariffData: readonly TariffRow[] = [
  {
    id: '4-seater',
    seatCategoryLabel: '4 Seater',
    capacityNumber: '04',
    associatedVehicle: '4 Seater Sedan',
    acRatePerKm: 14,
    nonAcRatePerKm: 13,
    driverAllowancePerDay: 500,
    isDiscrepancyPending: false,
  },
  {
    id: '9-seater',
    seatCategoryLabel: '9 Seater',
    capacityNumber: '09',
    associatedVehicle: '9 Seater Tavera',
    acRatePerKm: 17,
    nonAcRatePerKm: 16,
    driverAllowancePerDay: 500,
    isDiscrepancyPending: false,
  },
  {
    id: '14-seater',
    seatCategoryLabel: '14 Seater',
    capacityNumber: '14',
    associatedVehicle: '14 Seater Tempo Traveller / 14 Seater Mahindra Tourister*',
    acRatePerKm: 24,
    nonAcRatePerKm: 23,
    driverAllowancePerDay: 600,
    isDiscrepancyPending: false,
    clarificationNote:
      '*Applicable to verified 14-seater fleet class; confirm seating variant when booking the Mahindra Tourister.',
  },
  {
    id: '17-seater-pending',
    seatCategoryLabel: '17 Seater (Confirmation Pending)',
    capacityNumber: '17',
    associatedVehicle: '17 Seater Mahindra Tourister — Specification Pending Confirmation',
    acRatePerKm: 23,
    nonAcRatePerKm: 22,
    driverAllowancePerDay: 700,
    isDiscrepancyPending: true,
    clarificationNote:
      'Tariff sheet lists a 17 Seater Mahindra Tourister, whereas fleet details list a 14 Seater Mahindra Tourister. Exact vehicle capacity is confirmed by MD HOLIDAYS upon enquiry.',
  },
  {
    id: '21-seater',
    seatCategoryLabel: '21 Seater',
    capacityNumber: '21',
    associatedVehicle: '21 Seater High Tech Coach',
    acRatePerKm: 30,
    nonAcRatePerKm: 26,
    driverAllowancePerDay: 700,
    isDiscrepancyPending: false,
  },
];

export const tariffConditions = {
  tollAndParkingNotice: 'Important: Toll charges and parking fees are payable by the customer.',
  generalTerms: [
    'Running kilometre rates are shown in INR per km and differ between AC and Non-AC options.',
    'Driver allowance is charged separately per day for each vehicle category.',
    'Toll charges and parking fees are payable directly by the customer.',
    'Final trip charges depend on the actual journey distance, duration, and confirmed booking terms.',
  ],
  discrepancySummary:
    'Data Verification Note: Our fleet specification lists a 14 Seater Mahindra Tourister, whereas our tariff record includes a 17 Seater Mahindra Tourister. Both rates are shown transparently above and exact seating capacity is confirmed before booking.',
} as const;

export function getTariffById(id: string): TariffRow | undefined {
  return tariffData.find((row) => row.id === id);
}
