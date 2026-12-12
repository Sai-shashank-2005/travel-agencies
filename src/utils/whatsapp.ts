import { siteConfig } from '../data/site';

export interface WhatsAppEnquiryPayload {
  subject?: string;
  fullName?: string;
  phone?: string;
  vehicle?: string;
  acPreference?: string;
  tariffNote?: string;
  pickup?: string;
  destination?: string;
  travelDate?: string;
  passengers?: string;
  message?: string;
}

export function formatEnquiryMessage(payload: WhatsAppEnquiryPayload): string {
  const lines: string[] = ['Hello MD HOLIDAYS (Tours and Travels), I would like to enquire about a trip.'];

  if (payload.subject) lines.push(`Enquiry Subject: ${payload.subject}`);
  if (payload.fullName) lines.push(`Customer Name: ${payload.fullName}`);
  if (payload.phone) lines.push(`Phone Number: ${payload.phone}`);
  if (payload.vehicle) lines.push(`Vehicle Selection: ${payload.vehicle}`);
  if (payload.acPreference) lines.push(`AC / Non-AC Preference: ${payload.acPreference}`);
  if (payload.tariffNote) lines.push(`Tariff Category: ${payload.tariffNote}`);
  if (payload.pickup) lines.push(`Pickup Location: ${payload.pickup}`);
  if (payload.destination) lines.push(`Destination: ${payload.destination}`);
  if (payload.travelDate) lines.push(`Journey Date: ${payload.travelDate}`);
  if (payload.passengers) lines.push(`Passenger Count: ${payload.passengers}`);
  if (payload.message) lines.push(`Additional Message: ${payload.message}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  payload: WhatsAppEnquiryPayload,
  whatsappNumber: string | null = siteConfig.whatsappNumber
): string | null {
  const digits = (whatsappNumber ?? '').replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(formatEnquiryMessage(payload));
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoUrl(
  payload: WhatsAppEnquiryPayload,
  email: string | null = siteConfig.email
): string | null {
  const cleanEmail = email?.trim() ?? '';
  if (!cleanEmail) return null;
  const subject = encodeURIComponent(
    payload.subject ? `MD HOLIDAYS Enquiry — ${payload.subject}` : 'MD HOLIDAYS Travel Enquiry'
  );
  const body = encodeURIComponent(formatEnquiryMessage(payload));
  return `mailto:${cleanEmail}?subject=${subject}&body=${body}`;
}
