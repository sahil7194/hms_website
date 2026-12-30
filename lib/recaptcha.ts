// Server-side reCAPTCHA v2 ("I'm not a robot" checkbox) check. Import only from server actions: it reads RECAPTCHA_SECRET_KEY.

export const RECAPTCHA_FAILED = 'We couldn’t confirm you’re not a robot. Tick the box again and resend.';

/**
 * Asks Google whether a reCAPTCHA v2 token is genuine and unused.
 * Skipped under `next dev` and when NEXT_PUBLIC_RECAPTCHA_DISABLED=true (local `npm run start`), where the
 * checkbox is not shown. Otherwise a missing RECAPTCHA_SECRET_KEY
 * fails the check, so it blocks spam instead of letting everything through.
 */
export async function verifyRecaptcha(token: unknown): Promise<boolean> {
  if (process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_RECAPTCHA_DISABLED === 'true') return true;

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error('[recaptcha] RECAPTCHA_SECRET_KEY is not set; rejecting the submission.');
    return false;
  }
  if (typeof token !== 'string' || token.length === 0 || token.length > 4000) return false;

  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean; hostname?: string; 'error-codes'?: string[] };
    if (data.success !== true) console.warn('[recaptcha] rejected', { errors: data['error-codes'] });
    return data.success === true;
  } catch (err) {
    console.error('[recaptcha] verification request failed', err);
    return false;
  }
}
