'use server';

import { postToBackend } from '@/lib/backend';
import { EMAIL } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';

const NOT_SAVED = 'We couldn’t sign you up. Please try again in a few minutes.';

export type SubscribeResult = { ok: true } | { ok: false; error: string };

export async function subscribe(email: unknown, recaptchaToken?: string): Promise<SubscribeResult> {
  const value = String(email ?? '').trim().slice(0, 254);
  if (!value) return { ok: false, error: 'Enter your email.' };
  if (!EMAIL.test(value)) return { ok: false, error: 'Enter a valid email.' };
  if (!(await verifyRecaptcha(recaptchaToken))) return { ok: false, error: RECAPTCHA_FAILED };

  if (!(await postToBackend('/subscribers', { email: value }))) return { ok: false, error: NOT_SAVED };
  return { ok: true };
}
