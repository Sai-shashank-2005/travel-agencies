/**
 * Official Vehicle Tariff Rates for MD HOLIDAYS — TOURS AND TRAVELS.
 * All figures are preserved exactly as provided by the client.
 *
 * Note on Mahindra Tourister:
 * - Fleet list includes: 14 Seater Mahindra Tourister
 * - Tariff list includes: 17 Seater Mahindra Tourister
 * Both entries are kept separate until confirmed by the client.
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
    associatedVehicle: '14 Seater Tempo Traveller / 14 Seater Mahindra Tourister',
    acRatePerKm: 24,
    nonAcRatePerKm: 23,
    driverAllowancePerDay: 600,
    isDiscrepancyPending: false,
  },
  {
    id: '17-seater-pending',
    seatCategoryLabel: '17 Seater',
    capacityNumber: '17',
    associatedVehicle: '17 Seater Mahindra Tourister (Subject to confirmation)',
    acRatePerKm: 23,
    nonAcRatePerKm: 22,
    driverAllowancePerDay: 700,
    isDiscrepancyPending: true,
    clarificationNote:
      'Pricing records list a 17 Seater Mahindra Tourister, while the vehicle list shows a 14 Seater Mahindra Tourister. Exact seating is confirmed when booking.',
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
  tollAndParkingNotice: 'Toll charges and parking fees are payable by the customer.',
  generalTerms: [
    'Per-kilometre rates are listed separately for AC and Non-AC travel.',
    'Driver allowance is charged per day according to the vehicle selected.',
    'Toll charges and parking fees are payable by the customer.',
  ],
  discrepancySummary:
    'Fleet details list a 14 Seater Mahindra Tourister, while pricing records list a 17 Seater Mahindra Tourister. Both rates are shown above and exact seating is confirmed upon enquiry.',
} as const;

export function getTariffById(id: string): TariffRow | undefined {
  return tariffData.find((row) => row.id === id);
}
