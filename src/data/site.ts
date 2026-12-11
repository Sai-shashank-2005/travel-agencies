export interface SiteContactConfig {
  brandName: string;
  brandTagline: string;
  /** Replace placeholder phone display with your verified business line */
  phoneDisplay: string;
  /** E.164 digits without '+' for tel: links */
  phoneHref: string;
  /** Replace placeholder WhatsApp digits (country code + number, no '+') */
  whatsappNumber: string;
  /** Replace placeholder email with your official enquiries address */
  email: string;
  /** Replace placeholder address with your registered office address */
  address: string;
  serviceRegionsLabel: string;
  serviceRegionsList: readonly string[];
  enquiryResponseNote: string;
  isPlaceholderContact: boolean;
}

export const siteConfig: SiteContactConfig = {
  brandName: 'Aaroha Journeys',
  brandTagline: 'Chauffeur-driven private cars, executive MPVs, Tempo Travellers, tourist coaches, and curated road journeys.',
  phoneDisplay: import.meta.env.PUBLIC_CONTACT_PHONE || '+91 00000 00000',
  phoneHref: import.meta.env.PUBLIC_CONTACT_PHONE_HREF || '+910000000000',
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '910000000000',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'enquiries@aarohajourneys.example',
  address: import.meta.env.PUBLIC_CONTACT_ADDRESS || 'Dispatch Desk Address — Configure in src/data/site.ts',
  serviceRegionsLabel: 'SOUTH INDIA & BESPOKE CIRCUITS',
  serviceRegionsList: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Nilgiris', 'Palani Hills'],
  enquiryResponseNote: 'All contact details above are centralized placeholders in src/data/site.ts ready for your official business numbers.',
  isPlaceholderContact: !import.meta.env.PUBLIC_CONTACT_PHONE,
};

export const seoDefaults = {
  siteName: 'Aaroha Journeys',
  titleSuffix: ' — Aaroha Journeys',
  defaultDescription:
    'Chauffeur-driven car rentals, sedans, SUVs, Innova Crysta tourers, Tempo Travellers, mini buses, tourist coaches, and bespoke South India journeys.',
  locale: 'en_IN',
};
