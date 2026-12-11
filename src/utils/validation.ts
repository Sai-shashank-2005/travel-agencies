export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  requirement: string;
  pickup: string;
  destination: string;
  travelDate: string;
  passengers: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContactForm(data: ContactFormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const fullName = data.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = data.phone.replace(/[^\d+]/g, '');
  if (phoneDigits.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  const email = data.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.requirement.trim()) {
    errors.requirement = 'Please select a travel requirement.';
  }

  if (data.pickup.trim().length < 2) {
    errors.pickup = 'Please specify a pickup city or airport.';
  }

  if (data.destination.trim().length < 2) {
    errors.destination = 'Please enter your destination or circuit.';
  }

  if (!data.travelDate.trim()) {
    errors.travelDate = 'Please select an intended travel date.';
  }

  const passengerCount = Number(data.passengers);
  if (!data.passengers.trim() || Number.isNaN(passengerCount) || passengerCount < 1 || passengerCount > 100) {
    errors.passengers = 'Please enter a passenger count between 1 and 100.';
  }

  return errors;
}
