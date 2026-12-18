'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/lib/use-media-query';

const RING = 2 * Math.PI * 19; // circumference of the r=19 ring

/**
 * "Taking you home in 2 seconds…" with a ring that fills, then replaces the URL with `href`.
 * With reduced motion the ring steps once a second instead of filling smoothly.
 * "Stay on this page" cancels the redirect (WCAG 2.2.1, timing adjustable).
 */
export function RedirectCountdown({ href = '/', seconds = 2 }: { href?: string; seconds?: number }) {
  const router = useRouter();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [elapsed, setElapsed] = useState(0);
  const [cancelled, setCancelled] = useState(false);
  const total = seconds * 1000;
  const done = elapsed >= total;

  useEffect(() => {
    router.prefetch(href);
  }, [router, href]);

  useEffect(() => {
    if (cancelled) return;
    const start = performance.now();
    const step = reduced ? 1000 : 50;
    const id = window.setInterval(() => {
      const t = Math.min(total, performance.now() - start);
      setElapsed(reduced ? Math.floor(t / 1000) * 1000 : t);
      if (t >= total) {
        window.clearInterval(id);
        router.replace(href);
      }
    }, step);
    return () => window.clearInterval(id);
  }, [cancelled, reduced, total, href, router]);

  const left = Math.ceil((total - elapsed) / 1000);
  const offset = RING * (1 - elapsed / total);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="inline-flex items-center gap-3.5 rounded-full border border-border bg-white py-2 pr-5 pl-2 shadow-[0_8px_24px_-12px_rgb(23_59_87/0.25)]">
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="-rotate-90">
          <circle cx="22" cy="22" r="19" fill="none" className="stroke-primary-soft" strokeWidth="4" />
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            className="stroke-primary"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={RING}
            strokeDashoffset={cancelled ? RING : offset}
          />
        </svg>
        <p role="status" className="text-[15px] font-medium text-navy tabular-nums">
          {cancelled ? 'Redirect stopped.' : done ? 'Taking you home…' : `Taking you home in ${left} second${left === 1 ? '' : 's'}…`}
        </p>
      </div>
      {!cancelled && !done && (
        <button
          type="button"
          onClick={() => setCancelled(true)}
          className="min-h-11 text-sm font-semibold text-muted underline-offset-4 hover:text-navy hover:underline"
        >
          Stay on this page
        </button>
      )}
    </div>
  );
}
