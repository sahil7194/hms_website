'use server';

import { type ContactErrors, type ContactValues, firstName, validateContact } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';

export type ContactResult = { ok: true; firstName: string } | { ok: false; errors: ContactErrors; formError?: string };

export async function submitContact(values: ContactValues, recaptchaToken?: string): Promise<ContactResult> {
  // Only accept the known fields, as strings, whatever the client sent.
  const v: ContactValues = {
    name: String(values?.name ?? ''),
    organisation: String(values?.organisation ?? ''),
    email: String(values?.email ?? ''),
    phone: String(values?.phone ?? ''),
    role: String(values?.role ?? ''),
    topic: String(values?.topic ?? ''),
    message: String(values?.message ?? '').slice(0, 5000),
  };

  const errors = validateContact(v);
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  if (!(await verifyRecaptcha(recaptchaToken))) return { ok: false, errors: {}, formError: RECAPTCHA_FAILED };

  // TODO(lead-endpoint): no contact / lead endpoint exists yet. Send `v` to the real lead API (or CRM) here,
  // and return { ok: false, errors } with a form-level message if it fails. Until then the lead is only logged.
  console.info('[contact] new lead', { ...v, receivedAt: new Date().toISOString() });

  return { ok: true, firstName: firstName(v.name) };
}
