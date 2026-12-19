'use server';

import { EMAIL } from '@/lib/contact';
import { RECAPTCHA_FAILED, verifyRecaptcha } from '@/lib/recaptcha';

export type SubscribeResult = { ok: true } | { ok: false; error: string };

export async function subscribe(email: unknown, recaptchaToken?: string): Promise<SubscribeResult> {
  const value = String(email ?? '').trim().slice(0, 254);
  if (!value) return { ok: false, error: 'Enter your email.' };
  if (!EMAIL.test(value)) return { ok: false, error: 'Enter a valid email.' };
  if (!(await verifyRecaptcha(recaptchaToken))) return { ok: false, error: RECAPTCHA_FAILED };

  // TODO(newsletter-endpoint): no mailing-list provider is connected yet. Add `value` to the real list here
  // (with double opt-in), and return { ok: false, error } if it fails. Until then the sign-up is only logged.
  console.info('[newsletter] new subscriber', { email: value, receivedAt: new Date().toISOString() });
  return { ok: true };
}
