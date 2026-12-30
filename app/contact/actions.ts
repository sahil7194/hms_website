'use server';

import { cookies } from 'next/headers';
import { postToBackend } from '@/lib/backend';
import { CAMPAIGN_COOKIE, readVisit } from '@/lib/campaign';
import { type ContactErrors, type ContactValues, firstName, toE164, validateContact } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';

const NOT_SENT = 'We couldn’t send your message. Please try again in a few minutes.';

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

  const visit = readVisit((await cookies()).get(CAMPAIGN_COOKIE)?.value);
  const saved = await postToBackend('/leads', {
    ...v,
    phone: toE164(v.phone),
    campaign_slug: visit.slug,
    utm_source: visit.source,
    utm_medium: visit.medium,
    utm_campaign: visit.campaign,
  });
  if (!saved) return { ok: false, errors: {}, formError: NOT_SENT };

  return { ok: true, firstName: firstName(v.name) };
}
