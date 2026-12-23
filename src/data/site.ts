export interface SiteLocationConfig {
  readonly listingName: string;
  readonly isVerified: boolean;
  readonly verificationNote: string;
  readonly address: string | null;
  readonly googleMapsUrl: string | null;
  readonly googleMapsDirectionsUrl: string | null;
  readonly googleMapsEmbedUrl: string | null;
  readonly geo: {
    readonly latitude: number;
    readonly longitude: number;
  } | null;
}

export interface SitePhoneEntry {
  readonly display: string;
  readonly href: string;
}

export interface SiteContactConfig {
  readonly brandName: string;
  readonly brandDescription: string;
  readonly brandTagline: string;
  readonly primaryPinkHex: string;
  readonly phoneDisplay: string | null;
  readonly phoneHref: string | null;
  readonly secondaryPhoneDisplay: string | null;
  readonly secondaryPhoneHref: string | null;
  readonly phoneNumbers: ReadonlyArray<SitePhoneEntry>;
  readonly whatsappNumber: string | null;
  readonly email: string | null;
  readonly openingHours: string | null;
  readonly location: SiteLocationConfig;
  readonly isConfiguredContact: boolean;
}

const DEFAULT_PRIMARY_PHONE = '+91 88708 49973';
const DEFAULT_SECONDARY_PHONE = '+91 82481 69068';
const DEFAULT_WHATSAPP_NUMBER = '918870849973';
const DEFAULT_CONTACT_EMAIL = 'travelsmdholidays@gmail.com';
const DEFAULT_OFFICE_ADDRESS =
  '2/162, Navalpet Burma Colony, Navalpatu, Tiruchirappalli, Tamil Nadu 620016';
const DEFAULT_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/7Soqa9GC49iXahDu8';
const DEFAULT_GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=10.7399057,78.780828';
const DEFAULT_GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sMD+holidays+tour%27s+and+travels,+Navalpattu,+Tiruchirappalli!6i16!3m1!1sen!5m1!1sen';
const DEFAULT_GEO = {
  latitude: 10.7399057,
  longitude: 78.780828,
} as const;

const rawPhone = import.meta.env.PUBLIC_CONTACT_PHONE?.trim() || DEFAULT_PRIMARY_PHONE;
const rawPhoneHref = (import.meta.env.PUBLIC_CONTACT_PHONE_HREF?.trim() || '').replace(/^tel:/i, '').trim();
const rawSecondaryPhone =
  import.meta.env.PUBLIC_CONTACT_PHONE_SECONDARY?.trim() || DEFAULT_SECONDARY_PHONE;
const rawWhatsapp = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER;
const rawEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;
const rawAddress =
  import.meta.env.PUBLIC_OFFICE_ADDRESS?.trim() ||
  import.meta.env.PUBLIC_CONTACT_ADDRESS?.trim() ||
  DEFAULT_OFFICE_ADDRESS;
const rawMapsUrl = import.meta.env.PUBLIC_GOOGLE_MAPS_URL?.trim() || DEFAULT_GOOGLE_MAPS_URL;
const rawMapsEmbedUrl =
  import.meta.env.PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || DEFAULT_GOOGLE_MAPS_EMBED_URL;
const rawHours = import.meta.env.PUBLIC_OPENING_HOURS?.trim() || '';
const isUsingDefaultLocation = !import.meta.env.PUBLIC_GOOGLE_MAPS_URL?.trim();

const primaryPhoneHref = (rawPhoneHref || rawPhone).replace(/[^\d+]/g, '');
const secondaryPhoneHref = rawSecondaryPhone ? rawSecondaryPhone.replace(/[^\d+]/g, '') : '';
const phoneNumbers: SitePhoneEntry[] = [
  ...(rawPhone && primaryPhoneHref ? [{ display: rawPhone, href: primaryPhoneHref }] : []),
  ...(rawSecondaryPhone && secondaryPhoneHref
    ? [{ display: rawSecondaryPhone, href: secondaryPhoneHref }]
    : []),
];

export const siteConfig: SiteContactConfig = {
  brandName: 'MD HOLIDAYS',
  brandDescription: 'TOURS AND TRAVELS',
  brandTagline:
    'Vehicle rentals from 4 to 21 passengers with clear AC and Non-AC per-kilometre rates and daily driver allowance.',
  primaryPinkHex: '#dc3e78',
  phoneDisplay: rawPhone || null,
  phoneHref: primaryPhoneHref || null,
  secondaryPhoneDisplay: rawSecondaryPhone || null,
  secondaryPhoneHref: secondaryPhoneHref || null,
  phoneNumbers,
  whatsappNumber: rawWhatsapp ? rawWhatsapp.replace(/\D/g, '') : null,
  email: rawEmail || null,
  openingHours: rawHours || null,
  location: {
    listingName: 'MD HOLIDAYS — TOURS AND TRAVELS',
    isVerified: Boolean(rawAddress && rawMapsUrl),
    verificationNote:
      'Office address and map directions are shared upon enquiry through our Contact page.',
    address: rawAddress || null,
    googleMapsUrl: rawMapsUrl || null,
    googleMapsDirectionsUrl: isUsingDefaultLocation
      ? DEFAULT_GOOGLE_MAPS_DIRECTIONS_URL
      : rawMapsUrl || null,
    googleMapsEmbedUrl: rawMapsEmbedUrl || null,
    geo: isUsingDefaultLocation ? DEFAULT_GEO : null,
  },
  isConfiguredContact: Boolean(rawPhone || rawWhatsapp || rawEmail),
};

export const seoDefaults = {
  siteName: 'MD HOLIDAYS',
  titleSuffix: ' | MD HOLIDAYS',
  defaultDescription:
    'MD HOLIDAYS — Tours and Travels in Tiruchirappalli (Trichy), Tamil Nadu. Rent AC & Non-AC 4-seater Sedan, 9-seater Tavera, 14-seater Tempo Traveller, 17-seater Mahindra Tourister, and 21-seater High-Tech Coach with clear per-km rates.',
  locale: 'en_IN',
};
