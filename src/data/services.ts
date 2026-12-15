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
    id: 'sedan-tavera-rentals',
    anchor: 'sedan-tavera-rentals',
    number: '01',
    title: '4 & 9-Seater Vehicle Rentals',
    eyebrow: 'Sedan & Tavera',
    description:
      'Rent a 4-seater Sedan or 9-seater Tavera in AC or Non-AC configuration with transparent per-kilometre pricing.',
    highlights: [
      '4-seater Sedan: AC ₹14/km · Non-AC ₹13/km · Driver Bata ₹500/day',
      '9-seater Tavera: AC ₹17/km · Non-AC ₹16/km · Driver Bata ₹500/day',
      'Toll and parking charges paid by the customer',
    ],
    enquirySubject: '4 or 9-Seater Vehicle Rental',
    ctaLabel: 'Enquire 4–9 Seaters',
    vehiclePrefill: '4-seater Sedan',
    image: siteImages.sedan,
  },
  {
    id: '14-17-seater-rentals',
    anchor: '14-17-seater-rentals',
    number: '02',
    title: '14 & 17-Seater Van & Minibus Rentals',
    eyebrow: 'Tempo Traveller & Mahindra Tourister',
    description:
      'Group travel vehicles including the 14-seater Tempo Traveller, 14-seater Mahindra Tourister, and 17-seater Mahindra Tourister.',
    highlights: [
      '14-seater Tempo Traveller & Tourister: AC ₹24/km · Non-AC ₹23/km · Driver Bata ₹600/day',
      '17-seater Mahindra Tourister: AC ₹23/km · Non-AC ₹22/km · Driver Bata ₹700/day',
      'Toll and parking charges paid by the customer',
    ],
    enquirySubject: '14 or 17-Seater Vehicle Rental',
    ctaLabel: 'Enquire 14–17 Seaters',
    vehiclePrefill: '14-seater Tempo Traveller',
    image: siteImages.tempoTraveller,
  },
  {
    id: '21-seater-coach-rental',
    anchor: '21-seater-coach-rental',
    number: '03',
    title: '21-Seater High-Tech Coach Rental',
    eyebrow: 'Large Group Coach',
    description:
      'Hire our 21-seater High-Tech Coach in AC or Non-AC configuration for larger groups travelling together.',
    highlights: [
      '21-seater High-Tech Coach: AC ₹30/km · Non-AC ₹26/km',
      'Daily driver allowance (Driver Bata): ₹700/day',
      'Toll and parking charges paid by the customer',
    ],
    enquirySubject: '21-seater High-Tech Coach Rental',
    ctaLabel: 'Enquire 21-Seater Coach',
    vehiclePrefill: '21-seater High-Tech Coach',
    image: siteImages.highTechCoach,
  },
  {
    id: 'ac-non-ac-per-km-billing',
    anchor: 'ac-non-ac-per-km-billing',
    number: '04',
    title: 'AC & Non-AC Per-Kilometre Billing',
    eyebrow: 'Clear Rate Structure',
    description:
      'Every vehicle in our fleet is available with both AC and Non-AC rate options, a fixed daily driver allowance, and clear toll and parking terms.',
    highlights: [
      'Separate AC and Non-AC per-km rates for every seating tier',
      'Daily driver allowance (Driver Bata) from ₹500 to ₹700/day by vehicle',
      'Toll and parking charges paid directly by the customer',
    ],
    enquirySubject: 'AC / Non-AC Rate Enquiry',
    ctaLabel: 'Request Rate Quote',
    image: siteImages.tavera,
  },
];
