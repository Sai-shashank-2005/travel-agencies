export interface SiteLocationConfig {
  readonly listingName: string;
  readonly isVerified: boolean;
  readonly verificationNote: string;
  readonly address: string | null;
  readonly googleMapsUrl: string | null;
  readonly googleMapsEmbedUrl: string | null;
}

export interface SiteContactConfig {
  readonly brandName: string;
  readonly brandDescription: string;
  readonly brandTagline: string;
  readonly primaryPinkHex: string;
  readonly phoneDisplay: string | null;
  readonly phoneHref: string | null;
  readonly whatsappNumber: string | null;
  readonly email: string | null;
  readonly openingHours: string | null;
  readonly location: SiteLocationConfig;
  readonly isConfiguredContact: boolean;
}

const rawPhone = import.meta.env.PUBLIC_CONTACT_PHONE?.trim() || '';
const rawPhoneHref = import.meta.env.PUBLIC_CONTACT_PHONE_HREF?.trim() || '';
const rawWhatsapp = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim() || '';
const rawEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || '';
const rawAddress = import.meta.env.PUBLIC_OFFICE_ADDRESS?.trim() || import.meta.env.PUBLIC_CONTACT_ADDRESS?.trim() || '';
const rawMapsUrl = import.meta.env.PUBLIC_GOOGLE_MAPS_URL?.trim() || '';
const rawMapsEmbedUrl = import.meta.env.PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || '';
const rawHours = import.meta.env.PUBLIC_OPENING_HOURS?.trim() || '';

export const siteConfig: SiteContactConfig = {
  brandName: 'MD HOLIDAYS',
  brandDescription: 'TOURS AND TRAVELS',
  brandTagline:
    'Vehicle rentals across 4, 9, 14, and 21-seater capacities, transparent per-kilometre tariffs, outstation travel, family tours, pilgrimage trips, and customized packages.',
  primaryPinkHex: '#dc3e78',
  phoneDisplay: rawPhone || null,
  phoneHref: rawPhoneHref || (rawPhone ? rawPhone.replace(/[^\d+]/g, '') : null),
  whatsappNumber: rawWhatsapp ? rawWhatsapp.replace(/\D/g, '') : null,
  email: rawEmail || null,
  openingHours: rawHours || null,
  location: {
    listingName: 'MD HOLIDAYS — TOURS AND TRAVELS',
    isVerified: Boolean(rawAddress && rawMapsUrl),
    verificationNote:
      'Business street address and official Google Maps listing require confirmation from the business owner before publishing.',
    address: rawAddress || null,
    googleMapsUrl: rawMapsUrl || null,
    googleMapsEmbedUrl: rawMapsEmbedUrl || null,
  },
  isConfiguredContact: Boolean(rawPhone || rawWhatsapp || rawEmail),
};

export const seoDefaults = {
  siteName: 'MD HOLIDAYS',
  titleSuffix: ' — MD HOLIDAYS | Tours and Travels',
  defaultDescription:
    'MD HOLIDAYS — Tours and Travels. Hire 4 Seater Sedan, 9 Seater Tavera, 14 Seater Tempo Traveller, 14 Seater Mahindra Tourister, and 21 Seater High Tech Coach with transparent AC & Non-AC per-km tariffs.',
  locale: 'en_IN',
};
