import { isValidIndianMobile, normalizeIndianPhone, normalizeXrayLabel } from './appointmentValidation.ts';

export const ENQUIRY_TOPICS = [
  'General Consultation',
  'Ultrasonography (USG)',
  'Laboratory Investigations',
  'X-ray',
  'ECG / 2D Echocardiography',
  'Pulmonary Function Test (PFT)',
  'Pharmacy',
  'Day-care Facilities',
  'Health Check-up Packages',
  'Appointment Enquiry',
  'General Information',
  'Other',
] as const;

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

export interface ContactEnquiryInput {
  fullName: string;
  mobileNumber: string;
  email: string;
  enquiryAbout: string;
  message: string;
  turnstileToken?: string;
}

export interface ContactEnquiryErrors {
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  enquiryAbout?: string;
  message?: string;
  turnstileToken?: string;
}

export interface ContactEnquiryValidationResult {
  isValid: boolean;
  errors: ContactEnquiryErrors;
  normalized: {
    fullName: string;
    mobileNumber: string;
    email: string;
    enquiryAbout: string;
    message: string;
  };
}

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function isValidEmailAddress(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 160) return false;
  return EMAIL_PATTERN.test(trimmed);
}

export function validateContactEnquiryInput(
  input: ContactEnquiryInput,
  options?: { requireTurnstile?: boolean }
): ContactEnquiryValidationResult {
  const errors: ContactEnquiryErrors = {};

  const trimmedName = input.fullName.trim().replace(/\s+/g, ' ');
  const rawMobile = input.mobileNumber.trim();
  const normalizedMobile = normalizeIndianPhone(rawMobile);
  const trimmedEmail = input.email.trim().toLowerCase();
  const trimmedTopic = normalizeXrayLabel(input.enquiryAbout);
  const trimmedMessage = input.message.trim().replace(/\s+/g, ' ');

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (trimmedName.length > 80) {
    errors.fullName = 'Name must be 80 characters or fewer.';
  }

  if (!rawMobile) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(rawMobile)) {
    errors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmailAddress(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedTopic) {
    errors.enquiryAbout = 'Please select an enquiry topic.';
  } else if (!ENQUIRY_TOPICS.includes(trimmedTopic as EnquiryTopic)) {
    errors.enquiryAbout = 'Please select a valid topic from the list.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Please provide at least 10 characters so our team can assist you.';
  } else if (trimmedMessage.length > 1500) {
    errors.message = 'Message must be 1500 characters or fewer.';
  }

  if (options?.requireTurnstile && !(input.turnstileToken && input.turnstileToken.trim().length > 0)) {
    errors.turnstileToken = 'Please complete the security verification before submitting.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      fullName: trimmedName,
      mobileNumber: normalizedMobile,
      email: trimmedEmail,
      enquiryAbout: trimmedTopic,
      message: trimmedMessage,
    },
  };
}

export function createEnquiryFingerprint(input: {
  fullName: string;
  mobileNumber: string;
  email: string;
  enquiryAbout: string;
  message: string;
}): string {
  return [
    input.fullName.trim().replace(/\s+/g, ' ').toLowerCase(),
    normalizeIndianPhone(input.mobileNumber),
    input.email.trim().toLowerCase(),
    normalizeXrayLabel(input.enquiryAbout).toLowerCase(),
    input.message.trim().replace(/\s+/g, ' ').toLowerCase().slice(0, 120),
  ].join('|');
}
