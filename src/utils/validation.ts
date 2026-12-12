export interface ContactFormData {
  fullName: string;
  phone: string;
  vehicle: string;
  acPreference: string;
  pickup: string;
  destination: string;
  travelDate: string;
  passengers: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContactForm(data: ContactFormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name (at least 2 characters).';
  }

  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 8 to 15 digit phone or WhatsApp number.';
  }

  if (!data.vehicle.trim()) {
    errors.vehicle = 'Please select a vehicle option.';
  }

  if (!data.acPreference.trim()) {
    errors.acPreference = 'Please choose AC or Non-AC preference.';
  }

  if (data.pickup.trim().length < 2) {
    errors.pickup = 'Please enter your pickup location.';
  }

  if (data.destination.trim().length < 2) {
    errors.destination = 'Please enter your destination.';
  }

  if (!data.travelDate.trim()) {
    errors.travelDate = 'Please select your journey date.';
  }

  const passengerCount = Number(data.passengers);
  if (
    !data.passengers.trim() ||
    Number.isNaN(passengerCount) ||
    !Number.isInteger(passengerCount) ||
    passengerCount < 1 ||
    passengerCount > 100
  ) {
    errors.passengers = 'Please enter a valid passenger count between 1 and 100.';
  }

  return errors;
}
