'use server';

import { cookies } from 'next/headers';
import { postToBackend } from '@/lib/backend';
import { CAMPAIGN_COOKIE, campaignMetadata, readVisit } from '@/lib/campaign';
import { type ContactErrors, type ContactValues, firstName, toE164, validateContact } from '@/lib/contact';
import { MAX_USERS, MIN_USERS, planFor } from '@/lib/content/pricing';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';

const NOT_SENT = 'We couldn’t send your message. Please try again in a few minutes.';

export type ContactResult = { ok: true; firstName: string } | { ok: false; errors: ContactErrors; formError?: string };

export async function submitContact(values: ContactValues, recaptchaToken?: string, planUsers?: number | null): Promise<ContactResult> {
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
  // The plan is worked out here from the user count, so a visitor can't send one that doesn't exist.
  const users = Number.isInteger(planUsers) && planUsers! >= MIN_USERS && planUsers! <= MAX_USERS ? planUsers! : null;
  const saved = await postToBackend('/leads', {
    ...v,
    phone: toE164(v.phone),
    // Top-level tags are what the backend matches to a campaign; metadata is the full record of the link.
    campaign_slug: visit.slug,
    utm_source: visit.source,
    utm_medium: visit.medium,
    utm_campaign: visit.campaign,
    metadata: campaignMetadata(visit),
    ...(users === null ? {} : { plan: planFor(users).id, plan_users: users }),
  });
  if (!saved) return { ok: false, errors: {}, formError: NOT_SENT };

  return { ok: true, firstName: firstName(v.name) };
}
