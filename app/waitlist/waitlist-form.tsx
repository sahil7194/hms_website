'use client';

import Link from 'next/link';
import { useRef, useState, useTransition } from 'react';
import { Icon } from '@/components/icon';
import { SuccessLottie } from '@/components/lottie/success-lottie';
import { OFFER } from '@/lib/content/waitlist';
import {
  EMPTY_WAITLIST,
  ROLES,
  TEAM_SIZES,
  type WaitlistErrors,
  type WaitlistField,
  type WaitlistValues,
  validateWaitlist,
} from '@/lib/waitlist';
import { RECAPTCHA_ENABLED, RECAPTCHA_REQUIRED, RecaptchaCheckbox, type RecaptchaHandle } from '@/components/recaptcha-checkbox';
import { joinWaitlist } from './actions';

const ALL_TOUCHED = Object.fromEntries(Object.keys(EMPTY_WAITLIST).map((k) => [k, true])) as Record<WaitlistField, boolean>;
type TextField = Exclude<WaitlistField, 'whatsapp'>;

/** Confetti behind the success message (decorative). */
function Confetti() {
  return (
    <svg aria-hidden="true" width="230" height="120" viewBox="0 0 230 120" className="pointer-events-none absolute -top-4 -right-3">
      <rect x="20" y="20" width="10" height="5" rx="2" className="fill-sun" transform="rotate(30 25 22)" />
      <rect x="70" y="8" width="10" height="5" rx="2" className="fill-primary" transform="rotate(-20 75 10)" />
      <circle cx="110" cy="34" r="4" className="fill-brand-light" />
      <rect x="150" y="14" width="12" height="5" rx="2" className="fill-navy" transform="rotate(50 156 16)" />
      <circle cx="190" cy="50" r="5" className="fill-sun" />
      <rect x="200" y="12" width="10" height="5" rx="2" className="fill-brand-light" transform="rotate(-35 205 14)" />
      <path d="M120 64h6v6h6v6h-6v6h-6v-6h-6v-6h6z" className="fill-primary-soft" />
      <circle cx="60" cy="56" r="3" className="fill-navy" />
      <rect x="170" y="80" width="10" height="5" rx="2" className="fill-primary" transform="rotate(15 175 82)" />
    </svg>
  );
}

export function WaitlistForm() {
  const [values, setValues] = useState<WaitlistValues>(EMPTY_WAITLIST);
  const [touched, setTouched] = useState<Partial<Record<WaitlistField, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<WaitlistErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [captcha, setCaptcha] = useState('');
  const captchaRef = useRef<RecaptchaHandle>(null);
  const [joined, setJoined] = useState<{ firstName: string; email: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const clientErrors = validateWaitlist(values);
  const errorFor = (f: WaitlistField) => serverErrors[f] ?? (touched[f] ? clientErrors[f] : undefined);

  const clearServerError = (f: WaitlistField) =>
    setServerErrors((errors) => {
      if (!(f in errors)) return errors;
      const rest = { ...errors };
      delete rest[f];
      return rest;
    });
  const set = (f: TextField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [f]: value }));
    clearServerError(f);
  };
  const touch = (f: WaitlistField) => () => setTouched((t) => ({ ...t, [f]: true }));

  const field = (f: TextField, id: string) => {
    const error = errorFor(f);
    return {
      id,
      name: f,
      value: values[f],
      onChange: set(f),
      onBlur: touch(f),
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${id}-error` : undefined,
    };
  };
  const errorEl = (f: WaitlistField, id: string) => {
    const error = errorFor(f);
    return error ? (
      <p id={`${id}-error`} className="mt-1.5 text-[13px] text-danger">
        {error}
      </p>
    ) : null;
  };

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (Object.keys(clientErrors).length > 0) {
      setTouched(ALL_TOUCHED);
      return;
    }
    if (RECAPTCHA_ENABLED && !captcha) {
      setFormError(RECAPTCHA_REQUIRED);
      return;
    }
    setFormError(null);
    startTransition(async () => {
      const result = await joinWaitlist(values, captcha);
      captchaRef.current?.reset(); // a token can be checked only once
      if (result.ok) setJoined({ firstName: result.firstName, email: result.email });
      else {
        setServerErrors(result.errors);
        setFormError(result.formError ?? null);
        setTouched(ALL_TOUCHED);
      }
    });
  }

  function reset() {
    setValues(EMPTY_WAITLIST);
    setTouched({});
    setServerErrors({});
    setFormError(null);
    setJoined(null);
  }

  if (joined) {
    return (
      <div role="status" className="relative flex flex-col items-start gap-4 py-2 [&>span:nth-child(2)]:-m-2">
        <Confetti />
        <SuccessLottie size={72} />
        <h2 className="font-display text-[28px] leading-tight font-semibold text-navy">You’re on the list, {joined.firstName}!</h2>
        <p className="text-[15px] leading-relaxed text-muted">
          Your founding offer is reserved. We’ll email you at <strong className="text-navy">{joined.email}</strong>
          {values.whatsapp ? ' and message you on WhatsApp' : ''} when your batch opens.
        </p>
        <div className="grid w-full grid-cols-2 gap-3">
          <div className="rounded-2xl bg-primary-soft p-4">
            <p className="text-[13px] text-primary-ink">Your offer</p>
            <p className="mt-1.5 font-display text-lg font-bold text-navy">{OFFER.headline}</p>
          </div>
          <div className="rounded-2xl bg-sun-soft p-4">
            <p className="text-[13px] text-sun-ink">Then</p>
            <p className="mt-1.5 font-display text-lg font-bold text-navy">{OFFER.discount} first year</p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href="/" className="btn-pill bg-navy text-white hover:bg-navy-deep">
            Back to home
          </Link>
          <button type="button" className="btn-pill border border-slate-300 text-navy hover:border-navy" onClick={reset}>
            Add another clinic
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="mb-1 flex items-center gap-3.5">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-soft text-primary">
          <Icon name="clipboard" size={26} stroke={2} />
        </span>
        <div>
          <h2 className="font-display text-[26px] leading-tight font-semibold text-navy">Join the waitlist</h2>
          <p className="text-sm text-muted">Takes under a minute. No payment now.</p>
        </div>
      </div>
      <div>
        <label htmlFor="w-name" className="label">
          Full name
        </label>
        <input {...field('name', 'w-name')} autoComplete="name" placeholder="Dr. Asha Rao" className="input h-11 text-[15px]" />
        {errorEl('name', 'w-name')}
      </div>
      <div>
        <label htmlFor="w-org" className="label">
          Hospital / clinic name
        </label>
        <input {...field('organisation', 'w-org')} autoComplete="organization" placeholder="City Care Clinic" className="input h-11 text-[15px]" />
        {errorEl('organisation', 'w-org')}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
        <div>
          <label htmlFor="w-email" className="label">
            Work email
          </label>
          <input {...field('email', 'w-email')} type="email" autoComplete="email" placeholder="you@clinic.in" className="input h-11 text-[15px]" />
          {errorEl('email', 'w-email')}
        </div>
        <div>
          <label htmlFor="w-phone" className="label">
            Mobile number
          </label>
          <input {...field('phone', 'w-phone')} type="tel" autoComplete="tel" placeholder="98765 43210" className="input h-11 text-[15px]" />
          {errorEl('phone', 'w-phone')}
        </div>
      </div>
      <fieldset>
        <legend className="label">I am a</legend>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <label
              key={r}
              className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium text-navy transition-colors has-focus-visible:ring-3 has-focus-visible:ring-primary/25 ${
                values.role === r ? 'border-primary bg-primary-soft' : 'border-slate-300 hover:border-navy'
              }`}
            >
              <input type="radio" name="role" value={r} checked={values.role === r} onChange={set('role')} className="accent-primary" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="w-city" className="label">
            City <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...field('city', 'w-city')} autoComplete="address-level2" placeholder="Pune" className="input h-11 text-[15px]" />
        </div>
        <div>
          <label htmlFor="w-size" className="label">
            Doctors
          </label>
          <select id="w-size" name="teamSize" value={values.teamSize} onChange={set('teamSize')} className="input h-11 text-[15px]">
            {TEAM_SIZES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-slate">
        <input
          type="checkbox"
          name="whatsapp"
          checked={values.whatsapp}
          onChange={(e) => setValues((v) => ({ ...v, whatsapp: e.target.checked }))}
          className="size-[18px] accent-primary"
        />
        Send me launch updates on WhatsApp
      </label>
      <RecaptchaCheckbox
        ref={captchaRef}
        onChange={(t) => {
          setCaptcha(t);
          if (t) setFormError(null);
        }}
      />
      {formError && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending || undefined}
        className="btn-pill h-[52px] bg-sun text-base font-bold text-navy shadow-[0_12px_24px_-12px_rgb(244_185_66/0.9)] hover:bg-sun-shade disabled:opacity-70"
      >
        {pending ? 'Saving your spot…' : 'Claim my founding spot'} <Icon name="arrowRight" />
      </button>
      <p className="flex items-center justify-center gap-1.5 text-center text-[12.5px] text-muted">
        <Icon name="lock" size={14} stroke={2} />
        Your details stay private.{' '}
        <Link href="/privacy" className="font-semibold text-primary hover:text-primary-hover">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}
