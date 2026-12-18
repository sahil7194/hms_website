/** Waitlist form fields and validation, shared by the client form and the server action. */
import { EMAIL, MOBILE, ROLES } from './contact';

export { ROLES };
export const TEAM_SIZES = ['Just me', '2–5', '6–15', '16+'] as const;

export interface WaitlistValues {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  role: string;
  city: string;
  teamSize: string;
  whatsapp: boolean;
}

export type WaitlistField = keyof WaitlistValues;
export type WaitlistErrors = Partial<Record<WaitlistField, string>>;

export const EMPTY_WAITLIST: WaitlistValues = {
  name: '',
  organisation: '',
  email: '',
  phone: '',
  role: ROLES[0],
  city: '',
  teamSize: TEAM_SIZES[0],
  whatsapp: true,
};

const REQUIRED_TEXT: Partial<Record<WaitlistField, string>> = {
  name: 'Enter your name.',
  organisation: 'Enter your hospital or clinic name.',
  email: 'Enter your email.',
  phone: 'Enter your mobile number.',
};

export function validateWaitlist(v: WaitlistValues): WaitlistErrors {
  const errors: WaitlistErrors = {};
  for (const [field, text] of Object.entries(REQUIRED_TEXT) as [WaitlistField, string][]) {
    if (!String(v[field]).trim()) errors[field] = text;
  }
  if (!errors.email && !EMAIL.test(v.email)) errors.email = 'Enter a valid email.';
  if (!errors.phone && !MOBILE.test(v.phone)) errors.phone = 'Check the format.';
  if (!(ROLES as readonly string[]).includes(v.role)) errors.role = 'Invalid value.';
  if (!(TEAM_SIZES as readonly string[]).includes(v.teamSize)) errors.teamSize = 'Invalid value.';
  return errors;
}
