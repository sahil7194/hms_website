'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/icon';

/** Thin bar under the header that fills as the article is read. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(total, 1))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-[72px] z-20 h-[3px] bg-transparent">
      <div className="h-full origin-left bg-linear-to-r from-primary to-brand-light" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

/** "On this page" links; the section being read is marked with aria-current. */
export function TableOfContents({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;
    // The current section is the last heading that has passed 30% down the screen.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [items]);

  return (
    <ul className="flex flex-col">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={active === i.id ? 'location' : undefined}
            className="flex min-h-10 items-center border-l-2 border-border px-3.5 py-1.5 text-sm leading-snug text-muted transition-colors hover:text-navy aria-[current]:border-primary aria-[current]:font-semibold aria-[current]:text-primary"
          >
            {i.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

const WhatsApp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
    <path d="M9.5 9.5c0 2.5 2.5 5 5 5l1-1.5-2-1-1 1c-.8-.3-1.7-1.2-2-2l1-1-1-2z" />
  </svg>
);
const LinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </svg>
);

const SHARE_BTN =
  'inline-flex size-11 items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:border-navy hover:bg-bg';

/** Share links (WhatsApp, LinkedIn, email) and a copy-link button. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(`${title} ${url}`);

  return (
    <div className="flex flex-wrap gap-2">
      <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" className={SHARE_BTN}>
        <WhatsApp />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={SHARE_BTN}
      >
        <LinkedIn />
      </a>
      <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`} aria-label="Share by email" className={SHARE_BTN}>
        <Icon name="mail" size={18} stroke={2} />
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            window.prompt('Copy this link', url);
          }
        }}
        className={`${SHARE_BTN} w-auto gap-1.5 px-3.5 text-sm font-semibold whitespace-nowrap`}
      >
        <Icon name={copied ? 'check' : 'link'} size={16} stroke={2} className={copied ? 'text-primary' : ''} />
        <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
      </button>
    </div>
  );
}
