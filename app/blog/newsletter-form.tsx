'use client';

import { useRef, useState, useTransition } from 'react';
import { Icon } from '@/components/icon';
import { RECAPTCHA_ENABLED, RECAPTCHA_REQUIRED, RecaptchaCheckbox, type RecaptchaHandle } from '@/components/recaptcha-checkbox';
import { subscribe } from './actions';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const [captcha, setCaptcha] = useState('');
  const captchaRef = useRef<RecaptchaHandle>(null);

  if (done) {
    return (
      <p role="status" className="flex items-center gap-2.5 text-base font-semibold text-white">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-light">
          <Icon name="check" size={18} stroke={3} />
        </span>
        Thanks! You’re on the list.
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (RECAPTCHA_ENABLED && !captcha) {
          setError(RECAPTCHA_REQUIRED);
          return;
        }
        startTransition(async () => {
          const result = await subscribe(email, captcha);
          captchaRef.current?.reset(); // a token can be checked only once
          if (result.ok) setDone(true);
          else setError(result.error);
        });
      }}
      className="flex flex-col gap-2"
    >
      <div className="flex flex-wrap gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Work email
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@clinic.in"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="h-12 min-w-0 flex-[1_1_200px] rounded-full border border-transparent bg-white px-[18px] text-base text-navy placeholder:text-muted/80 focus:border-primary focus:ring-3 focus:ring-mint-on-dark/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="btn-pill flex-[1_1_100%] bg-sun font-bold text-navy hover:bg-sun-shade disabled:opacity-70 sm:flex-none"
        >
          {pending ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className="px-2 text-[13px] text-[#ffb4a8]">
          {error}
        </p>
      )}
      <RecaptchaCheckbox
        ref={captchaRef}
        theme="dark"
        onChange={(t) => {
          setCaptcha(t);
          if (t) setError(null);
        }}
      />
    </form>
  );
}
