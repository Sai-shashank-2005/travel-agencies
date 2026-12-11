export interface GuestTestimonial {
  id: string;
  quote: string;
  authorLabel: string;
  journeyContext: string;
  isPlaceholder: boolean;
}

/**
 * Editorial placeholder reflections structured for Aaroha Journeys.
 * Replace with verified, permissioned client testimonials before publishing.
 */
export const testimonials: readonly GuestTestimonial[] = [
  {
    id: 'nilgiri-family',
    quote:
      'Travelling up the Nilgiri hairpins with three generations felt completely unhurried. Having a calm chauffeur who knew gentle rest stops made the drive part of the holiday.',
    authorLabel: 'Family Journey Guest',
    journeyContext: 'NILGIRI HILLS · INNOVA CRYSTA',
    isPlaceholder: true,
  },
  {
    id: 'coorg-group',
    quote:
      'Our group moved between airport arrivals and estate stays on a single clean schedule. Every pickup was ready ahead of time and the cabin remained spotless throughout.',
    authorLabel: 'Corporate Retreat Coordinator',
    journeyContext: 'KODAGU CIRCUIT · TEMPO TRAVELLER',
    isPlaceholder: true,
  },
  {
    id: 'kerala-circuit',
    quote:
      'From Kochi harbour mornings to misty tea slopes in Munnar and backwater anchorages, having one trusted wheel for the entire week removed every friction of road travel.',
    authorLabel: 'Bespoke Tour Guest',
    journeyContext: 'KERALA HIGHLANDS · CHAUFFEUR TOURER',
    isPlaceholder: true,
  },
];
