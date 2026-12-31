'use server';

import { cookies } from 'next/headers';
import { postToBackend } from '@/lib/backend';
import { CAMPAIGN_COOKIE, campaignMetadata, readVisit } from '@/lib/campaign';
import { firstName, toE164 } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';
import { type WaitlistErrors, type WaitlistValues, validateWaitlist } from '@/lib/waitlist';

const NOT_SAVED = 'We couldn’t add you to the waitlist. Please try again in a few minutes.';

export type WaitlistResult = { ok: true; firstName: string; email: string } | { ok: false; errors: WaitlistErrors; formError?: string };

export async function joinWaitlist(values: WaitlistValues, recaptchaToken?: string): Promise<WaitlistResult> {
  // Only accept the known fields, with the expected types, whatever the client sent.
  const v: WaitlistValues = {
    name: String(values?.name ?? '').slice(0, 150),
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

  // A sign-up is a lead with its own topic, so staff find it on the admin's Leads page. The fields only this form has go in the message.
  const visit = readVisit((await cookies()).get(CAMPAIGN_COOKIE)?.value);
  const saved = await postToBackend('/leads', {
    name: v.name,
    organisation: v.organisation,
    email: v.email.trim(),
    phone: toE164(v.phone),
    role: v.role,
    topic: 'Waitlist',
    message: [`Team size: ${v.teamSize}`, `City: ${v.city.trim() || 'not given'}`, `WhatsApp updates: ${v.whatsapp ? 'yes' : 'no'}`].join('\n'),
    campaign_slug: visit.slug,
    utm_source: visit.source,
    utm_medium: visit.medium,
    utm_campaign: visit.campaign,
    metadata: campaignMetadata(visit),
  });
  if (!saved) return { ok: false, errors: {}, formError: NOT_SAVED };

  return { ok: true, firstName: firstName(v.name), email: v.email };
}
