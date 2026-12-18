import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { LOGO_MARK } from '@/components/logo';
import { RedirectCountdown } from '@/components/site/redirect-countdown';

export const metadata: Metadata = {
  title: { absolute: 'Page not found – AarogyaBuddy' },
  robots: { index: false },
};

const PLUS = 'M-4-12h8v8h8v8h-8v8h-8v-8h-8v-8h8z';

/** "4 [logo] 4" above a signpost (Home / Pricing / Waitlist), a dotted trail and a bobbing map pin. */
function LostIllustration() {
  return (
    <svg viewBox="0 0 560 440" aria-hidden="true" className="h-auto w-full max-w-[300px] md:max-w-[560px]">
      <circle cx="280" cy="250" r="196" className="fill-primary-soft" opacity=".55" />
      <g className="origin-center animate-spin-slow [transform-box:fill-box]">
        <path transform="translate(70 230)" d={PLUS} className="fill-brand-light" />
      </g>
      <path transform="translate(500 150) scale(.8)" d={PLUS} className="fill-sun" />
      <path transform="translate(470 40) scale(.6)" d={PLUS} className="fill-primary" />
      <circle cx="96" cy="120" r="6" className="fill-sun" />
      <circle cx="520" cy="250" r="5" className="fill-navy" />
      <text x="150" y="176" textAnchor="middle" className="fill-navy font-display text-[150px] font-bold">
        4
      </text>
      <text x="410" y="176" textAnchor="middle" className="fill-navy font-display text-[150px] font-bold">
        4
      </text>
      <circle cx="280" cy="122" r="66" className="fill-white stroke-primary-soft" strokeWidth="10" />
      <svg x="232" y="83" width="96" height="79" viewBox={LOGO_MARK.viewBox}>
        <path d={LOGO_MARK.body} className="fill-navy" />
        <path d={LOGO_MARK.cross} className="fill-white" />
        <path d={LOGO_MARK.arc} fill="none" className="stroke-primary" strokeWidth={LOGO_MARK.arcWidth} />
      </svg>
      <ellipse cx="280" cy="408" rx="236" ry="18" className="fill-mint-shadow" />
      <path
        d="M54 402C134 340 196 424 278 372S432 300 500 346"
        fill="none"
        className="stroke-primary"
        strokeWidth="4"
        strokeDasharray="2 11"
        strokeLinecap="round"
      />
      <circle cx="118" cy="392" r="24" className="fill-brand-light" />
      <circle cx="146" cy="386" r="30" className="fill-primary" />
      <circle cx="424" cy="396" r="20" className="fill-brand-light" />
      <circle cx="448" cy="390" r="26" className="fill-primary" />
      <rect x="273" y="214" width="14" height="196" rx="5" className="fill-navy" />
      <path d="M176 250l20-22h108v44H196z" className="fill-primary" />
      <text x="248" y="257" textAnchor="middle" className="fill-white font-display text-[17px] font-bold">
        HOME
      </text>
      <path d="M256 284h112l20 22-20 22H256z" className="fill-navy" />
      <text x="316" y="312" textAnchor="middle" className="fill-white font-display text-[14px] font-bold">
        PRICING
      </text>
      <path d="M190 356l16-18h98v36h-98z" className="fill-sun" />
      <text x="254" y="362" textAnchor="middle" className="fill-navy font-display text-[13px] font-bold">
        WAITLIST
      </text>
      <circle cx="280" cy="210" r="11" className="fill-navy" />
      <g className="animate-float">
        <path d="M500 286a20 20 0 0 1 20 20c0 16-20 34-20 34s-20-18-20-34a20 20 0 0 1 20-20z" className="fill-sun stroke-navy" strokeWidth="3" />
        <circle cx="500" cy="306" r="7" className="fill-white stroke-navy" strokeWidth="3" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="relative overflow-clip bg-bg bg-dots">
      <div className="mx-auto flex max-w-[1200px] flex-wrap-reverse items-center gap-6 px-6 pt-6 pb-14 md:gap-12 md:pt-14 md:pb-[72px]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col items-start gap-4 md:gap-[22px]">
          <p className="eyebrow mb-0!">Error 404 · Page not found</p>
          <h1 className="font-display text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-balance text-navy md:text-[52px] md:leading-[1.08]">
            This page took a <span className="text-primary">wrong turn.</span>
          </h1>
          <p className="max-w-[480px] text-base leading-relaxed text-pretty text-muted md:text-lg">
            The link may be old, or the page may have moved. Don’t worry, we’re taking you back to the home page.
          </p>
          <RedirectCountdown href="/" seconds={2} />
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-pill bg-navy text-white hover:bg-navy-deep">
              <Icon name="home" /> Go to home now
            </Link>
            <Link href="/contact" className="btn-pill border border-slate-300 bg-white text-navy hover:border-navy">
              Contact us
            </Link>
          </div>
          <nav aria-label="Popular pages" className="flex flex-wrap items-center gap-x-5 text-[14.5px] text-muted">
            <span>Or try:</span>
            <Link href="/pricing" className="inline-flex min-h-11 items-center font-semibold text-primary hover:text-primary-hover">
              Pricing
            </Link>
            <Link href="/about" className="inline-flex min-h-11 items-center font-semibold text-primary hover:text-primary-hover">
              About us
            </Link>
            <Link href="/waitlist" className="inline-flex min-h-11 items-center font-semibold text-primary hover:text-primary-hover">
              Join the waitlist
            </Link>
          </nav>
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] justify-center">
          <LostIllustration />
        </div>
      </div>
    </section>
  );
}
