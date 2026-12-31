'use client';

import Link from 'next/link';
import { useRef, useState, useTransition } from 'react';
import { Icon } from '@/components/icon';
import { SuccessLottie } from '@/components/lottie/success-lottie';
import {
  type ContactErrors,
  type ContactField,
  type ContactValues,
  EMPTY_CONTACT,
  ROLES,
  TOPICS,
  validateContact,
} from '@/lib/contact';
import { choosePlanUsers, useChosenPlanUsers } from '@/lib/chosen-plan';
import { planFor, totalFor } from '@/lib/content/pricing';
import { RECAPTCHA_ENABLED, RECAPTCHA_REQUIRED, RecaptchaCheckbox, type RecaptchaHandle } from '@/components/recaptcha-checkbox';
import { submitContact } from './actions';

const ALL_TOUCHED = Object.fromEntries(Object.keys(EMPTY_CONTACT).map((k) => [k, true])) as Record<ContactField, boolean>;

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-[13px] text-danger">{message}</p> : null;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [captcha, setCaptcha] = useState('');
  const captchaRef = useRef<RecaptchaHandle>(null);
  /** First name of the sender once the message is accepted. */
  const [sent, setSent] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  /** Users picked on the pricing page, or null. */
  const planUsers = useChosenPlanUsers();

  const clientErrors = validateContact(values);
  /** Like the Angular form: a field shows its error once touched; server messages win. */
  const errorFor = (f: ContactField) => serverErrors[f] ?? (touched[f] ? clientErrors[f] : undefined);

  const set = (f: ContactField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [f]: value }));
    setServerErrors((errors) => {
      if (!(f in errors)) return errors;
      const rest = { ...errors };
      delete rest[f];
      return rest;
    });
  };
  const touch = (f: ContactField) => () => setTouched((t) => ({ ...t, [f]: true }));

  /** Props shared by every text control, with the error wired to aria-invalid / aria-describedby. */
  const field = (f: ContactField, id: string) => {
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
  const errorEl = (f: ContactField, id: string) => {
    const error = errorFor(f);
    return error ? (
      <div id={`${id}-error`}>
        <FieldError message={error} />
      </div>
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
      const result = await submitContact(values, captcha, planUsers);
      captchaRef.current?.reset(); // a token can be checked only once
      if (result.ok) {
        choosePlanUsers(null);
        setSent(result.firstName);
      } else {
        setServerErrors(result.errors);
        setFormError(result.formError ?? null);
        setTouched(ALL_TOUCHED);
      }
    });
  }

  function reset() {
    setValues(EMPTY_CONTACT);
    setTouched({});
    setServerErrors({});
    setFormError(null);
    setSent(null);
  }

  if (sent !== null) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6 [&>span:first-child]:-m-2">
        <SuccessLottie size={72} />
        <h2 className="font-display text-2xl font-semibold text-navy">Thanks, {sent}!</h2>
        <p className="text-slate-600">We’ve got your message and will get back to you soon.</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href="/" className="btn-pill bg-navy text-white hover:bg-navy-deep">
            Back to home
          </Link>
          <button type="button" className="btn-pill border border-slate-300 text-navy hover:border-navy" onClick={reset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <h2 className="mb-1 font-display text-2xl font-semibold text-navy">Send us a message</h2>
        <p className="text-[15px] text-slate-600">All fields are required.</p>
      </div>
      {planUsers !== null && (
        <div className="flex items-center gap-3 rounded-xl border border-primary bg-primary-soft py-1.5 pr-1.5 pl-4 sm:col-span-2">
          <p className="min-w-0 flex-1 text-sm text-navy">
            <span className="font-semibold">{planFor(planUsers).name} plan</span> · {planUsers} {planUsers === 1 ? 'user' : 'users'} · ₹
            {totalFor(planUsers)} / month
          </p>
          <button
            type="button"
            aria-label="Remove the selected plan"
            onClick={() => choosePlanUsers(null)}
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary-ink hover:underline"
          >
            Remove
          </button>
        </div>
      )}
      <div>
        <label htmlFor="c-name" className="label">
          Full name
        </label>
        <input {...field('name', 'c-name')} autoComplete="name" className="input h-11 text-[15px]" />
        {errorEl('name', 'c-name')}
      </div>
      <div>
        <label htmlFor="c-org" className="label">
          Hospital / clinic name
        </label>
        <input {...field('organisation', 'c-org')} autoComplete="organization" className="input h-11 text-[15px]" />
        {errorEl('organisation', 'c-org')}
      </div>
      <div>
        <label htmlFor="c-email" className="label">
          Email
        </label>
        <input {...field('email', 'c-email')} type="email" autoComplete="email" className="input h-11 text-[15px]" />
        {errorEl('email', 'c-email')}
      </div>
      <div>
        <label htmlFor="c-phone" className="label">
          Mobile number
        </label>
        <input {...field('phone', 'c-phone')} type="tel" autoComplete="tel" placeholder="98765 43210" className="input h-11 text-[15px]" />
        {errorEl('phone', 'c-phone')}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="label">I am a</legend>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <label
              key={r}
              className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium text-navy transition-colors ${
                values.role === r ? 'border-primary bg-primary-soft' : 'border-slate-300 hover:border-navy'
              }`}
            >
              <input type="radio" name="role" value={r} checked={values.role === r} onChange={set('role')} className="accent-primary" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="c-topic" className="label">
          I’m interested in
        </label>
        <select id="c-topic" name="topic" value={values.topic} onChange={set('topic')} className="input h-11 text-[15px]">
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">
          Message
        </label>
        <textarea {...field('message', 'c-message')} rows={5} className="input h-auto resize-y py-2.5 text-[15px]" />
        {errorEl('message', 'c-message')}
      </div>
      <p className="text-[13px] text-muted sm:col-span-2">
        By sending this form you agree to our{' '}
        <Link href="/privacy" className="font-semibold text-primary hover:text-primary-hover">
          Privacy policy
        </Link>
        .
      </p>
      <RecaptchaCheckbox
        ref={captchaRef}
        className="sm:col-span-2"
        onChange={(t) => {
          setCaptcha(t);
          if (t) setFormError(null);
        }}
      />
      {formError && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 sm:col-span-2">
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending || undefined}
        className="btn-pill h-[52px] bg-primary text-base text-white hover:bg-primary-hover disabled:opacity-70 sm:col-span-2"
      >
        {pending ? 'Sending…' : 'Send message'} <Icon name="arrowRight" />
      </button>
    </form>
  );
}
