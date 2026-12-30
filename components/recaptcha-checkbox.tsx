'use client';

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';

/** Google's widget is a fixed 304×78 iframe. */
const WIDGET_W = 304;
const WIDGET_H = 78;

interface Grecaptcha {
  render(
    el: HTMLElement,
    options: { sitekey: string; theme?: 'light' | 'dark'; callback(token: string): void; 'expired-callback'(): void; 'error-callback'(): void },
  ): number;
  reset(widgetId?: number): void;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __abRecaptchaReady?: () => void;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? '';

/** Off under `next dev` and when NEXT_PUBLIC_RECAPTCHA_DISABLED=true, matching verifyRecaptcha on the server. */
export const RECAPTCHA_ENABLED =
  process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_RECAPTCHA_DISABLED !== 'true' && SITE_KEY.length > 0;

export const RECAPTCHA_REQUIRED = 'Tick “I’m not a robot” before sending.';

let loading: Promise<Grecaptcha> | undefined;

/** Adds Google's reCAPTCHA v2 script once per page visit. */
function loadRecaptcha(): Promise<Grecaptcha> {
  loading ??= new Promise<Grecaptcha>((resolve, reject) => {
    window.__abRecaptchaReady = () => (window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error('reCAPTCHA missing')));
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?onload=__abRecaptchaReady&render=explicit';
    script.async = true;
    script.onerror = () => reject(new Error('reCAPTCHA script was blocked'));
    document.head.appendChild(script);
  }).catch((err: unknown) => {
    loading = undefined; // let the next widget try again
    throw err;
  });
  return loading;
}

export interface RecaptchaHandle {
  /** Clears the tick. Call after every submission: each token can be checked only once. */
  reset(): void;
}

/**
 * Google's "I'm not a robot" checkbox (reCAPTCHA v2). Reports the token through `onChange`
 * ('' when it expires or is reset). The script loads when the box nears the screen, so it never slows page loads.
 */
export function RecaptchaCheckbox({
  onChange,
  theme = 'light',
  className = '',
  ref,
}: {
  onChange: (token: string) => void;
  theme?: 'light' | 'dark';
  className?: string;
  ref?: Ref<RecaptchaHandle>;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const widget = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // Shrink the fixed-width widget to fit narrow forms (phones) instead of letting it overflow.
  useEffect(() => {
    const el = outer.current;
    if (!RECAPTCHA_ENABLED || !el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / WIDGET_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useImperativeHandle(ref, () => ({
    reset() {
      if (widget.current !== null) window.grecaptcha?.reset(widget.current);
      onChangeRef.current('');
    },
  }));

  useEffect(() => {
    const el = box.current;
    if (!RECAPTCHA_ENABLED || !el) return;
    let cancelled = false;

    const mount = () => {
      loadRecaptcha()
        .then((g) => {
          if (cancelled || widget.current !== null) return;
          widget.current = g.render(el, {
            sitekey: SITE_KEY,
            theme,
            callback: (token) => onChangeRef.current(token),
            'expired-callback': () => onChangeRef.current(''),
            'error-callback': () => onChangeRef.current(''),
          });
        })
        .catch(() => {
          /* blocked (ad blocker, offline): the server refuses the form and the form says why */
        });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [theme]);

  if (!RECAPTCHA_ENABLED) return null;
  // Reserve the widget's space so nothing jumps when it appears.
  return (
    <div ref={outer} className={`w-full min-w-0 overflow-hidden ${className}`} style={{ height: WIDGET_H * scale }}>
      <div ref={box} style={{ width: WIDGET_W, height: WIDGET_H, transform: `scale(${scale})`, transformOrigin: '0 0' }} />
    </div>
  );
}
