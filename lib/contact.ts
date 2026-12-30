/** Contact form fields and validation, shared by the client form and the server action. */

export const ROLES = ['Doctor', 'Clinic', 'Hospital', 'Other'] as const;
export const TOPICS = ['Booking a demo', 'Pricing', 'Support with my account', 'Something else'] as const;

export interface ContactValues {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  role: string;
  topic: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const EMPTY_CONTACT: ContactValues = {
  name: '',
  organisation: '',
  email: '',
  phone: '',
  role: ROLES[0],
  topic: TOPICS[0],
  message: '',
};

/** 10-digit Indian mobile, optionally prefixed with +91; "98765 43210" and "9876543210" both pass. */
export const MOBILE = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
/** A number that passed MOBILE, as the backend stores it: +919876543210. */
export const toE164 = (phone: string) => `+91${phone.replace(/\D/g, '').slice(-10)}`;
/** The pattern Angular's Validators.email uses. */
export const EMAIL =
  /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const REQUIRED_TEXT: Partial<Record<ContactField, string>> = {
  name: 'Enter your name.',
  organisation: 'Enter your hospital or clinic name.',
  email: 'Enter your email.',
  phone: 'Enter your mobile number.',
  message: 'Tell us a little about what you need.',
};

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const [field, text] of Object.entries(REQUIRED_TEXT) as [ContactField, string][]) {
    if (!v[field].trim()) errors[field] = text;
  }
  if (!errors.name && v.name.trim().length > 150) errors.name = 'Use at most 150 characters.';
  if (!errors.organisation && v.organisation.trim().length > 200) errors.organisation = 'Use at most 200 characters.';
  if (!errors.email && !EMAIL.test(v.email)) errors.email = 'Enter a valid email.';
  if (!errors.phone && !MOBILE.test(v.phone)) errors.phone = 'Check the format.';
  if (!(ROLES as readonly string[]).includes(v.role)) errors.role = 'Invalid value.';
  if (!(TOPICS as readonly string[]).includes(v.topic)) errors.topic = 'Invalid value.';
  return errors;
}

/** Titles skipped when greeting someone by first name ("Dr. Asha Rao" → "Asha"). */
const TITLES = /^(dr|mr|mrs|ms|miss|prof|shri|smt)\.?$/i;

export function firstName(name: string) {
  const words = name.trim().split(/\s+/);
  return words.find((w) => !TITLES.test(w)) ?? words[0];
}
