import { Icon, type IconName } from '@/components/icon';
import { Logo } from '@/components/logo';
import { SectionHeading } from '@/components/site/section-heading';
import { OFFER, PERKS, WAITLIST_FAQS, WAITLIST_STEPS } from '@/lib/content/waitlist';
import { pageMetadata } from '@/lib/metadata';
import { WaitlistForm } from './waitlist-form';

export const metadata = pageMetadata(
  'Join the waitlist – AarogyaBuddy',
  '/waitlist',
  'Join the AarogyaBuddy waitlist to lock in the founding clinic offer and get early access to our clinic management software before launch.',
);

const AVATARS = [
  { initials: 'AR', className: 'bg-primary text-white' },
  { initials: 'MK', className: 'bg-sun text-navy' },
  { initials: 'SP', className: 'bg-navy text-white' },
  { initials: 'VN', className: 'bg-primary-soft text-primary-ink' },
  { initials: '+', className: 'bg-brand-light text-white' },
];

const CROSS = 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z';

/** Teal and mint arcs, a dotted sun ring and floating crosses behind the hero (decorative). */
function HeroDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 720 720" className="absolute -top-[150px] -right-[150px] size-[300px] md:-top-[260px] md:-right-[220px] md:size-[720px]">
        <circle cx="360" cy="360" r="300" fill="none" className="stroke-primary-soft" strokeWidth="56" />
        <path d="M60 360a300 300 0 0 1 300-300" fill="none" className="stroke-primary" strokeWidth="56" strokeLinecap="round" />
        <circle cx="360" cy="360" r="220" fill="none" className="stroke-sun" strokeWidth="10" strokeDasharray="4 22" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 420 420" className="absolute -bottom-[230px] -left-[180px] hidden size-[420px] md:block">
        <circle cx="210" cy="210" r="170" fill="none" className="stroke-primary-soft" strokeWidth="40" />
        <path d="M380 210a170 170 0 0 1-170 170" fill="none" className="stroke-brand-light" strokeWidth="40" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="absolute top-16 right-6 hidden size-[30px] animate-float sm:block lg:top-16 lg:right-auto lg:left-[47%] lg:size-[46px]">
        <path d={CROSS} className="fill-brand-light" />
      </svg>
      <svg viewBox="0 0 64 30" className="absolute bottom-7 left-[46%] hidden w-16 -rotate-[24deg] animate-float [animation-delay:-3s] lg:block">
        <rect x="1" y="1" width="62" height="28" rx="14" className="fill-white stroke-navy" strokeWidth="2" />
        <path d="M32 1h17a14 14 0 0 1 0 28H32z" className="fill-sun stroke-navy" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 24 24" className="absolute top-[210px] right-[3%] hidden size-[26px] animate-float [animation-delay:-2s] lg:block">
        <path d={CROSS} className="fill-sun" />
      </svg>
    </div>
  );
}

/** Tilted "Founding pass" ticket pinned to the offer card (decorative). */
function FoundingPass() {
  return (
    <div
      aria-hidden="true"
      className="absolute -top-[26px] -right-2 flex w-[132px] rotate-6 flex-col gap-1.5 rounded-2xl bg-white p-[11px] text-navy shadow-[0_24px_40px_-16px_rgb(0_0_0/0.45)] md:-top-[34px] md:-right-3.5 md:w-[172px] md:p-3.5"
    >
      <div className="flex items-center gap-1.5">
        <Logo size={18} wordmark={false} />
        <span className="text-[8.5px] font-bold tracking-[0.1em] text-primary md:text-[10px]">FOUNDING PASS</span>
      </div>
      <p className="font-display text-[19px] leading-none font-bold md:text-2xl">No. {OFFER.passNumber}</p>
      <p className="text-[11px] text-muted">Valid from launch day</p>
      <div className="-mx-[11px] mt-1 border-t-2 border-dashed border-border px-[11px] pt-2 md:-mx-3.5 md:px-3.5">
        <div className="h-5 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_2px,transparent_2px_4px,var(--color-navy)_4px_5px,transparent_5px_8px,var(--color-navy)_8px_11px,transparent_11px_13px)] md:h-[26px]" />
      </div>
    </div>
  );
}

function OfferCard() {
  const pct = Math.round((OFFER.spotsTaken / OFFER.spotsTotal) * 100);
  return (
    <div className="relative mt-3 flex flex-col gap-5 rounded-[20px] bg-navy p-6 text-white shadow-[0_40px_80px_-32px_rgb(23_59_87/0.45)] md:gap-[22px] md:rounded-3xl md:p-8">
      <FoundingPass />
      <div className="pr-[116px] md:pr-[170px]">
        <p className="text-[13px] font-semibold tracking-[0.09em] text-mint-on-dark uppercase">Founding clinic offer</p>
        <p className="mt-2 font-display text-[30px] leading-[1.1] font-bold md:text-[40px]">{OFFER.headline}</p>
        <p className="mt-1.5 text-[15px] text-primary-soft md:text-base">
          then <b className="text-sun">{OFFER.discount}</b> for your first year
        </p>
      </div>
      <ul className="grid gap-x-5 gap-y-3.5 text-[15px] leading-snug sm:grid-cols-2">
        {PERKS.map((p) => (
          <li key={p.text} className="flex items-center gap-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-mint-on-dark/15 text-mint-on-dark">
              <Icon name={p.icon as IconName} size={20} stroke={2} />
            </span>
            {p.text}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-5">
        <div className="min-w-0 flex-[1_1_240px]">
          <p className="text-sm text-primary-soft">
            <b className="text-white tabular-nums">
              {OFFER.spotsTaken} of {OFFER.spotsTotal}
            </b>{' '}
            founding spots taken
          </p>
          <div
            role="progressbar"
            aria-label="Founding spots taken"
            aria-valuenow={OFFER.spotsTaken}
            aria-valuemin={0}
            aria-valuemax={OFFER.spotsTotal}
            className="mt-2 h-2 rounded-full bg-white/15"
          >
            <div className="h-full rounded-full bg-linear-to-r from-brand-light to-sun" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <p className="flex items-center gap-2 text-sm text-primary-soft">
          <Icon name="timer" size={18} stroke={2} className="text-sun" />
          Closes <b className="text-white">{OFFER.closes}</b>
        </p>
      </div>
    </div>
  );
}

/** One drawing per "How the waitlist works" step (decorative). */
const STEP_ART = [
  <svg key="1" viewBox="0 0 240 120" className="h-auto w-[220px] md:w-[240px]">
    <path d="M52 36h6v6h6v6h-6v6h-6v-6h-6v-6h6z" className="fill-brand-light" />
    <circle cx="188" cy="92" r="6" className="fill-sun" />
    <rect x="90" y="8" width="60" height="104" rx="12" className="fill-white stroke-navy" strokeWidth="3" />
    <rect x="100" y="26" width="40" height="7" rx="3.5" className="fill-primary-soft" />
    <rect x="100" y="41" width="40" height="7" rx="3.5" className="fill-primary-soft" />
    <rect x="100" y="56" width="28" height="7" rx="3.5" className="fill-primary-soft" />
    <rect x="100" y="78" width="40" height="14" rx="7" className="fill-primary" />
    <circle cx="150" cy="18" r="15" className="fill-sun" />
    <path d="M143 18l5 5 9-10" fill="none" className="stroke-navy" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="2" viewBox="0 0 240 120" className="h-auto w-[220px] md:w-[240px]">
    <circle cx="46" cy="92" r="6" className="fill-brand-light" />
    <rect x="62" y="42" width="96" height="64" rx="8" className="fill-white stroke-navy" strokeWidth="3" />
    <path d="M64 46l46 33 46-33" fill="none" className="stroke-navy" strokeWidth="3" strokeLinejoin="round" />
    <rect x="138" y="10" width="68" height="38" rx="14" className="fill-primary" />
    <path d="M152 47l-4 13 15-13z" className="fill-primary" />
    <circle cx="157" cy="29" r="4" className="fill-white" />
    <circle cx="172" cy="29" r="4" className="fill-white" />
    <circle cx="187" cy="29" r="4" className="fill-white" />
    <circle cx="72" cy="36" r="12" className="fill-sun" />
    <text x="72" y="41" textAnchor="middle" className="fill-navy font-display text-[13px] font-bold">
      1
    </text>
  </svg>,
  <svg key="3" viewBox="0 0 240 120" className="h-auto w-[220px] md:w-[240px]">
    <rect x="40" y="12" width="160" height="96" rx="10" className="fill-white stroke-navy" strokeWidth="3" />
    <path d="M40 30h160" className="stroke-navy" strokeWidth="3" />
    <circle cx="52" cy="21" r="3" className="fill-border" />
    <circle cx="62" cy="21" r="3" className="fill-border" />
    <rect x="58" y="78" width="16" height="20" rx="3" className="fill-primary-soft" />
    <rect x="82" y="64" width="16" height="34" rx="3" className="fill-brand-light" />
    <rect x="106" y="52" width="16" height="46" rx="3" className="fill-primary" />
    <rect x="130" y="40" width="16" height="58" rx="3" className="fill-navy" />
    <rect x="154" y="42" width="38" height="18" rx="9" className="fill-sun" />
    <text x="173" y="55" textAnchor="middle" className="fill-navy text-[10px] font-bold">
      LIVE
    </text>
    <path d="M60 64l24-12 24 6 26-20" fill="none" className="stroke-sun" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export default function WaitlistPage() {
  return (
    <>
      <section className="relative overflow-clip bg-bg bg-dots">
        <HeroDecor />
        <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-start gap-10 px-5 pt-10 pb-16 md:gap-14 md:px-6 md:pt-[72px] md:pb-24">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5 md:gap-[26px]">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-sun-soft px-3.5 py-2 text-[13px] font-semibold text-sun-ink">
              <span className="size-2 rounded-full bg-sun" />
              Founding clinics offer · limited spots
            </span>
            <h1 className="font-display text-[36px] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-navy md:text-[56px] md:leading-[1.06]">
              Be first in line for <span className="text-primary">AarogyaBuddy.</span>
            </h1>
            <p className="max-w-[520px] text-base leading-relaxed text-pretty text-muted md:text-lg">
              We’re opening to clinics and hospitals in batches. Join the waitlist today and lock in our founding offer before we launch.
            </p>
            <div className="flex items-center gap-3.5">
              <div aria-hidden="true" className="flex">
                {AVATARS.map((a, i) => (
                  <span
                    key={a.initials}
                    className={`inline-flex size-[38px] items-center justify-center rounded-full border-[3px] border-white text-[13px] font-bold ${a.className} ${i ? '-ml-2.5' : ''}`}
                  >
                    {a.initials}
                  </span>
                ))}
              </div>
              <p className="text-[14.5px] text-muted">
                <b className="text-navy">{OFFER.waiting}</b> are already waiting
              </p>
            </div>
            <OfferCard />
          </div>

          <div className="relative min-w-0 flex-[1_1_420px] overflow-clip rounded-3xl border border-border bg-white p-6 shadow-[0_40px_80px_-24px_rgb(23_59_87/0.22)] md:p-8">
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-16 md:px-6 md:py-[88px]">
          <SectionHeading eyebrow="How the waitlist works" title="Three steps from sign-up to your first patient." />
          <ol className="grid gap-5 md:grid-cols-3">
            {WAITLIST_STEPS.map((s, i) => (
              <li key={s.title} className="lift flex flex-col gap-2.5 rounded-[20px] border border-border p-3 pb-6 md:p-3.5 md:pb-[26px]">
                <div aria-hidden="true" className={`relative flex h-32 items-center justify-center rounded-[14px] md:h-[150px] ${s.tint}`}>
                  <span className="absolute top-3 left-3 inline-flex size-[30px] items-center justify-center rounded-[9px] bg-white font-display text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  {STEP_ART[i]}
                </div>
                <h3 className="mx-3 mt-1.5 font-display text-[19px] font-semibold text-navy">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mx-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <dl className="grid gap-6 border-t border-border pt-8 md:grid-cols-3 md:gap-5">
            {WAITLIST_FAQS.map((f) => (
              <div key={f.q}>
                <dt className="mb-1.5 font-semibold text-navy">{f.q}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
