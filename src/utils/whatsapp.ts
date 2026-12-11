import { siteConfig } from '../data/site';

export interface WhatsAppEnquiryPayload {
  subject?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  requirement?: string;
  vehicle?: string;
  pickup?: string;
  destination?: string;
  travelDate?: string;
  passengers?: string;
  message?: string;
}

export function formatEnquiryMessage(payload: WhatsAppEnquiryPayload): string {
  const lines: string[] = ['Hello Aaroha Journeys, I would like to enquire about a journey.'];

  if (payload.subject) lines.push(`Enquiry Focus: ${payload.subject}`);
  if (payload.fullName) lines.push(`Name: ${payload.fullName}`);
  if (payload.phone) lines.push(`Phone: ${payload.phone}`);
  if (payload.email) lines.push(`Email: ${payload.email}`);
  if (payload.requirement) lines.push(`Travel Requirement: ${payload.requirement}`);
  if (payload.vehicle) lines.push(`Preferred Fleet: ${payload.vehicle}`);
  if (payload.pickup) lines.push(`Pickup Location: ${payload.pickup}`);
  if (payload.destination) lines.push(`Destination: ${payload.destination}`);
  if (payload.travelDate) lines.push(`Travel Date: ${payload.travelDate}`);
  if (payload.passengers) lines.push(`Passengers: ${payload.passengers}`);
  if (payload.message) lines.push(`Additional Notes: ${payload.message}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  payload: WhatsAppEnquiryPayload,
  whatsappNumber: string = siteConfig.whatsappNumber
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(formatEnquiryMessage(payload));
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoUrl(
  payload: WhatsAppEnquiryPayload,
  email: string = siteConfig.email
): string {
  const subject = encodeURIComponent(
    payload.subject ? `Aaroha Journeys Enquiry — ${payload.subject}` : 'Aaroha Journeys Travel Enquiry'
  );
  const body = encodeURIComponent(formatEnquiryMessage(payload));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
