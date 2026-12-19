'use server';

import { firstName } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';
import { type WaitlistErrors, type WaitlistValues, validateWaitlist } from '@/lib/waitlist';

export type WaitlistResult = { ok: true; firstName: string; email: string } | { ok: false; errors: WaitlistErrors; formError?: string };

export async function joinWaitlist(values: WaitlistValues, recaptchaToken?: string): Promise<WaitlistResult> {
  // Only accept the known fields, with the expected types, whatever the client sent.
  const v: WaitlistValues = {
    name: String(values?.name ?? '').slice(0, 200),
    organisation: String(values?.organisation ?? '').slice(0, 200),
    email: String(values?.email ?? '').slice(0, 254),
    phone: String(values?.phone ?? '').slice(0, 20),
    role: String(values?.role ?? ''),
    city: String(values?.city ?? '').slice(0, 100),
    teamSize: String(values?.teamSize ?? ''),
    whatsapp: values?.whatsapp === true,
  };

  const errors = validateWaitlist(v);
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  if (!(await verifyRecaptcha(recaptchaToken))) return { ok: false, errors: {}, formError: RECAPTCHA_FAILED };

  // TODO(waitlist-endpoint): no waitlist / lead endpoint exists yet. Store `v` in the real lead API (or CRM) here,
  // return the sign-up's real place in line, and return { ok: false, errors } if it fails. Until then it is only logged.
  console.info('[waitlist] new sign-up', { ...v, receivedAt: new Date().toISOString() });

  return { ok: true, firstName: firstName(v.name), email: v.email };
}
