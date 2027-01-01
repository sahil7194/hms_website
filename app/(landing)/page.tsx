import Link from 'next/link';
import { Icon } from '@/components/icon';
import { SuccessLottie } from '@/components/lottie/success-lottie';
import { JsonLd } from '@/components/site/json-ld';
import { SectionHeading } from '@/components/site/section-heading';
import { pageMetadata } from '@/lib/metadata';
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import {
  DAYS,
  FOR_DOCTORS,
  FOR_HOSPITALS,
  HERO_TICKS,
  INVOICE,
  JOURNEY,
  JOURNEY_TAGS,
  MADE_FOR,
  MARQUEE,
  RECORDS,
  ROTATING_WORDS,
  RX,
  SECURITY,
  STAFF,
} from './content';
import { Hero3D } from './hero-3d';
import { HeroDemo } from './hero-demo';
import { LandingMotion } from './landing-motion';
import './landing.css';

export const metadata = pageMetadata(
  'ArogyaBuddy – Clinic & Hospital Management Software',
  '/',
  'Run your clinic or hospital from one place: appointments, patient records, live queue, prescriptions and billing, shared by front desk and doctors.',
);

/** Tells search engines the site's name and logo, and who runs it. The alternate name is our earlier spelling, which people may still search for. */
const SITE_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'AarogyaBuddy',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: 'AarogyaBuddy',
      url: `${SITE_URL}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function LandingPage() {
  return (
    <LandingMotion>
      <JsonLd data={SITE_LD} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-bg bg-dots" data-loop>
        <Hero3D />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 border-x border-dashed border-border/80 px-6 pt-16 pb-24 md:pt-20 md:pb-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Link href="/contact" data-reveal="0"
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-white py-1.5 pr-3.5 pl-1.5 text-sm text-navy hover:border-primary">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
                <span className="size-2 animate-live-pulse rounded-full bg-mint-on-dark"></span>New
              </span>
              Live queue display for your waiting room{' '}
              <Icon name="arrowRight" size={14} />
            </Link>
            <h1 data-reveal="1" className="font-display text-[38px] leading-[1.06] font-semibold tracking-[-0.03em] text-navy md:text-[60px]">
              Healthcare management, made simpler.
            </h1>
            <p data-reveal="2" className="mt-5 font-display text-[22px] leading-[1.3] font-medium text-navy-muted md:text-[26px]">
              One calm place for your{' '}
              <span className="rot text-primary" aria-hidden="true">
                <span className="rot-in">
                  {ROTATING_WORDS.map((w, i) => (
                    <span key={i}>{w}</span>
                  ))}
                </span>
              </span>
              <span className="sr-only">appointments, patient records, live queue and billing.</span>
            </p>
            <p data-reveal="3" className="mt-5 max-w-[480px] text-[17px] text-muted">
              Front desk, doctors and billing work from the same up-to-date records — from the first hello to the final invoice.
            </p>
            <div data-reveal="4" className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="sheen lift btn-pill h-[54px] bg-primary px-7 text-base text-white hover:bg-primary-hover">
                Book a free demo <Icon name="arrowRight" />
              </Link>
              <a href="#journey" className="btn-pill h-[54px] border border-slate-300 bg-white px-5 text-base text-navy hover:border-primary">
                <span className="inline-flex size-[26px] items-center justify-center rounded-full bg-primary-soft text-primary">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
                </span>
                Watch a visit flow
              </a>
            </div>
            <ul data-reveal="5" className="mt-9 flex flex-wrap gap-5 text-sm text-muted">
              {HERO_TICKS.map((t) => (
                <li key={t} className="inline-flex items-center gap-2"><span className="text-primary"><Icon name="check" size={16} stroke={2.6} /></span>{t}</li>
              ))}
            </ul>
          </div>

          <HeroDemo />
        </div>
      </section>

      {/* Made for */}
      <section className="overflow-hidden border-y border-slate-100 bg-white" aria-label="Made for" data-loop>
        <div className="mx-auto flex max-w-[1200px] items-center gap-10 border-x border-dashed border-border/80 py-6">
          <p className="shrink-0 pl-6 text-sm font-semibold text-muted">Made for</p>
          <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="flex w-max animate-marquee gap-12">
              {MARQUEE.map((m, i) => (
                <li key={i} className="inline-flex items-center gap-2.5 text-[17px] font-semibold whitespace-nowrap text-navy" aria-hidden={i >= MADE_FOR.length ? true : undefined}>
                  <span className="inline-flex size-[34px] items-center justify-center rounded-[10px] bg-primary-soft text-primary"><Icon name={m.icon} /></span>
                  {m.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Patient journey */}
      <section id="journey" className="scroll-mt-20 bg-white" data-loop>
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 py-24 md:py-[120px]">
          {/* On wide screens GSAP pins this block and scroll drives the visit (see landing-motion.tsx). */}
          <div data-journey-pin className="bg-white">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading data-reveal="0" className="max-w-[760px]" eyebrow="How it works" title="Follow one patient through the clinic."
              lead="Their details travel with them — nobody asks twice." />
            <span data-reveal="1" className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-2 text-[13px] font-semibold text-primary-ink">
              <span className="size-2 animate-live-pulse rounded-full bg-brand-light"></span>
              <span data-journey-badge>Plays on a loop · 16 s</span>
            </span>
          </div>

          <div data-reveal="2" className="overflow-hidden rounded-[28px] border border-border bg-bg">
            <div className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary" role="group" aria-label="Patient journey" data-journey-stage>
              <svg viewBox="0 0 1200 420" className="block w-full min-w-[720px]" role="img"
                aria-label="Animated illustration: a patient books an appointment on a phone, waits until their token is called, sees the doctor, and pays at the counter">
                <defs>
                  <clipPath id="journey-token"><rect x="452" y="128" width="96" height="46" /></clipPath>
                  <clipPath id="journey-receipt"><rect x="1020" y="150" width="70" height="100" /></clipPath>
                </defs>

                {[1, 2, 3, 4].map((i) => (
                  <rect key={i} className={`spot fill-primary-soft scene-${i}`} x={(i - 1) * 300 + 12} y="12" width="276" height="396" rx="24" />
                ))}
                <path d="M300 40 V380 M600 40 V380 M900 40 V380" className="stroke-slate-300" strokeWidth="2" strokeDasharray="6 8" />
                <g className="fill-navy font-display" fontSize="16" fontWeight="600" textAnchor="middle">
                  <text x="150" y="52">1 · Appointment</text><text x="450" y="52">2 · Queue</text><text x="750" y="52">3 · Consult</text><text x="1050" y="52">4 · Payment</text>
                </g>

                <rect x="0" y="358" width="1200" height="62" className="fill-slate-100" />
                <path d="M0 358 H1200" className="stroke-slate-300" strokeWidth="2" />
                <path className="road stroke-mint-on-dark" d="M40 388 H1160" strokeWidth="4" strokeDasharray="14 12" strokeLinecap="round" />

                {/* 1 · Appointment: booking on a phone */}
                <g className="bob">
                  <rect x="128" y="112" width="112" height="210" rx="20" className="fill-navy" />
                  <rect className="fill-white" x="138" y="130" width="92" height="176" rx="10" />
                  <rect x="138" y="130" width="92" height="30" rx="10" className="fill-primary" /><rect x="138" y="146" width="92" height="14" className="fill-primary" />
                  <text className="fill-white" x="184" y="150" textAnchor="middle" fontSize="11" fontWeight="600">Book a visit</text>
                  <g className="fill-primary-soft">
                    <rect x="148" y="172" width="20" height="16" rx="4" /><rect x="174" y="172" width="20" height="16" rx="4" /><rect x="200" y="172" width="20" height="16" rx="4" />
                    <rect x="148" y="194" width="20" height="16" rx="4" /><rect x="200" y="194" width="20" height="16" rx="4" />
                    <rect x="148" y="216" width="20" height="16" rx="4" /><rect x="174" y="216" width="20" height="16" rx="4" /><rect x="200" y="216" width="20" height="16" rx="4" />
                  </g>
                  <rect className="pick fill-sun" x="174" y="194" width="20" height="16" rx="4" />
                  <rect className="tap fill-primary" x="148" y="256" width="72" height="28" rx="14" />
                  <text className="fill-white" x="184" y="274" textAnchor="middle" fontSize="11" fontWeight="600">Confirm</text>
                </g>
                <g className="pop">
                  <circle cx="236" cy="118" r="22" className="fill-primary stroke-white" strokeWidth="4" />
                  <path className="stroke-white" d="M226 118 l7 7 l13 -14" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* 2 · Queue: waiting room and token screen */}
                <rect x="446" y="96" width="108" height="6" rx="3" className="fill-navy-muted" />
                <rect x="420" y="100" width="160" height="90" rx="10" className="fill-navy" />
                <text x="500" y="121" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.5" className="fill-mint-on-dark">NOW SERVING</text>
                <g clipPath="url(#journey-token)">
                  <g className="tok font-display" fontSize="34" fontWeight="700" textAnchor="middle">
                    <text className="fill-white" x="500" y="164">A-11</text><text x="500" y="210" className="fill-sun">A-12</text>
                  </g>
                </g>
                <circle className="animate-blink fill-brand-light" cx="566" cy="114" r="4" />
                <rect x="420" y="306" width="164" height="10" rx="5" className="fill-navy" />
                <rect x="430" y="316" width="8" height="42" className="fill-navy" /><rect x="566" y="316" width="8" height="42" className="fill-navy" />
                <g>
                  <circle className="fill-skin-deep" cx="458" cy="252" r="13" /><path d="M445 250 C445 232 471 232 471 250 C466 242 450 242 445 250 Z" className="fill-navy-deep" />
                  <rect x="444" y="266" width="28" height="40" rx="10" className="fill-brand-light" />
                  <rect x="448" y="300" width="34" height="9" rx="4" className="fill-navy-muted" /><rect x="474" y="300" width="9" height="56" rx="4" className="fill-navy-muted" />
                </g>
                <g>
                  <circle className="fill-skin-light" cx="540" cy="252" r="13" /><path className="fill-hair-brown" d="M527 252 C524 230 556 230 553 252 C550 240 530 240 527 252 Z" />
                  <rect x="526" y="266" width="28" height="40" rx="10" className="fill-navy-soft" />
                  <rect x="530" y="300" width="34" height="9" rx="4" className="fill-navy" /><rect x="556" y="300" width="9" height="56" rx="4" className="fill-navy" />
                  <rect className="animate-blink fill-white" x="520" y="278" width="14" height="20" rx="3" style={{ animationDelay: '0.8s' }} />
                </g>
                <rect x="324" y="326" width="22" height="32" rx="4" className="fill-primary" />
                <path d="M335 326 C326 306 320 304 316 294 M335 326 C338 306 346 300 354 294 M335 326 C332 312 334 304 336 292" fill="none" className="stroke-brand-light" strokeWidth="4" strokeLinecap="round" />

                {/* 3 · Consult: doctor at the desk */}
                <g className="breath">
                  <circle className="fill-skin-tan" cx="800" cy="214" r="17" />
                  <path d="M783 212 C783 190 817 188 817 212 C810 200 790 200 783 212 Z" className="fill-navy" />
                  <path d="M770 300 C770 254 782 236 800 236 C818 236 830 254 830 300 Z" className="stroke-slate-300 fill-white" strokeWidth="2" />
                  <path d="M792 236 L800 254 L808 236 Z" className="fill-primary" />
                  <path d="M788 240 C778 262 782 276 794 276" fill="none" className="stroke-navy" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="796" cy="276" r="4" className="fill-sun" />
                </g>
                <rect x="700" y="296" width="180" height="10" rx="5" className="fill-navy" />
                <rect x="712" y="306" width="8" height="52" className="fill-navy" /><rect x="860" y="306" width="8" height="52" className="fill-navy" />
                <rect x="830" y="236" width="56" height="44" rx="6" className="fill-navy" /><rect x="835" y="241" width="46" height="34" rx="3" className="fill-navy-deep" />
                <path className="ecg stroke-mint-on-dark" d="M837 260 H848 L851 260 L854 249 L858 270 L862 254 L865 260 H880" fill="none" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="853" y="280" width="10" height="16" className="fill-navy" />
                <g className="rx-out">
                  <rect x="712" y="230" width="52" height="64" rx="4" className="stroke-slate-300 fill-white" strokeWidth="2" />
                  <text x="722" y="252" fontSize="16" fontWeight="700" className="fill-primary font-display">℞</text>
                  <rect x="722" y="260" width="32" height="4" rx="2" className="fill-navy-soft" /><rect x="722" y="270" width="26" height="4" rx="2" className="fill-navy-soft" /><rect x="722" y="280" width="30" height="4" rx="2" className="fill-navy-soft" />
                </g>
                <g className="animate-float [animation-delay:-2s]">
                  <rect className="fill-white" x="770" y="140" width="62" height="30" rx="15" />
                  <path className="beat fill-coral" d="M801 163s-8-5-10-9.5c-1.4-3.4.8-7 4.4-7 2.2 0 3.6 1.2 5.6 3.2 2-2 3.4-3.2 5.6-3.2 3.6 0 5.8 3.6 4.4 7C809 158 801 163 801 163z" />
                </g>

                {/* 4 · Payment: billing counter */}
                <rect x="1000" y="270" width="176" height="88" rx="8" className="fill-navy" />
                <rect x="992" y="262" width="192" height="14" rx="7" className="fill-navy-muted" />
                <rect x="1060" y="300" width="56" height="8" rx="4" className="fill-primary" />
                <g clipPath="url(#journey-receipt)">
                  <g className="rcpt">
                    <rect x="1030" y="160" width="50" height="86" rx="3" className="stroke-slate-300 fill-white" strokeWidth="2" />
                    <rect x="1038" y="172" width="34" height="4" rx="2" className="fill-navy-soft" /><rect x="1038" y="182" width="26" height="4" rx="2" className="fill-navy-soft" />
                    <rect x="1038" y="192" width="30" height="4" rx="2" className="fill-navy-soft" /><rect x="1038" y="206" width="34" height="5" rx="2" className="fill-navy" />
                  </g>
                </g>
                <rect x="1020" y="232" width="70" height="34" rx="8" className="fill-navy-deep" /><rect x="1030" y="240" width="50" height="10" rx="3" className="fill-mint-on-dark" />
                <g className="paid">
                  <rect x="1026" y="176" width="58" height="26" rx="6" fill="none" className="stroke-primary" strokeWidth="3" />
                  <text x="1055" y="195" textAnchor="middle" fontSize="13" fontWeight="800" letterSpacing="1.5" className="fill-primary">PAID</text>
                </g>
                <rect x="1120" y="200" width="46" height="62" rx="6" className="stroke-slate-300 fill-white" strokeWidth="2" />
                <g className="fill-navy">
                  <rect x="1127" y="208" width="12" height="12" rx="2" /><rect x="1147" y="208" width="12" height="12" rx="2" /><rect x="1127" y="228" width="12" height="12" rx="2" />
                  <rect x="1145" y="226" width="5" height="5" /><rect x="1153" y="232" width="6" height="6" /><rect x="1145" y="236" width="5" height="5" />
                </g>
                <text x="1143" y="254" textAnchor="middle" fontSize="8" fontWeight="700" className="fill-primary">SCAN</text>
                <g className="confetti">
                  <circle cx="1000" cy="150" r="5" className="fill-sun" /><circle cx="1110" cy="130" r="4" className="fill-brand-light" />
                  <rect x="1150" y="160" width="8" height="8" rx="2" className="fill-coral" transform="rotate(20 1154 164)" />
                  <circle cx="980" cy="200" r="3" className="fill-primary" /><rect x="1090" y="110" width="7" height="7" rx="2" className="fill-sun" /><circle cx="1170" cy="120" r="4" className="fill-mint-on-dark" />
                </g>

                {/* The patient, walking scene to scene */}
                <g className="walker">
                  <rect x="-4" y="196" width="128" height="30" rx="15" className="stroke-border fill-white" strokeWidth="2" />
                  <path className="fill-white" d="M54 226 l6 7 l6 -7 z" />
                  <g fontSize="12" fontWeight="600" textAnchor="middle">
                    {JOURNEY_TAGS.map((t, i) => (
                      <text key={t} className={`tag-text scene-${i + 1} ${i === 1 ? 'fill-sun-ink' : 'fill-primary-ink'}`} x="60" y="215">{t}</text>
                    ))}
                  </g>
                  <g className="leg-a"><rect x="50" y="314" width="10" height="42" rx="5" className="fill-navy" /><rect x="48" y="350" width="16" height="8" rx="4" className="fill-navy-deep" /></g>
                  <g className="leg-b"><rect x="62" y="314" width="10" height="42" rx="5" className="fill-navy" /><rect x="60" y="350" width="16" height="8" rx="4" className="fill-navy-deep" /></g>
                  <rect x="44" y="270" width="34" height="50" rx="12" className="fill-sun" />
                  <g className="arm"><rect className="fill-sun-shade" x="76" y="274" width="9" height="36" rx="4.5" /></g>
                  <circle className="fill-skin-mid" cx="61" cy="252" r="15" />
                  <path d="M46 250 C44 228 78 228 76 250 C72 238 52 238 46 250 Z" className="fill-navy-deep" />
                </g>
              </svg>
            </div>
            <div className="h-1 bg-border"><span className="prog block h-full bg-primary"></span></div>
          </div>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((s, i) => (
              <li key={s.title} data-reveal={i} className={`cap flex gap-3.5 rounded-[20px] border border-border bg-white p-5 scene-${i + 1}`}>
                <span className={`cap-ic inline-flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-soft text-primary scene-${i + 1}`}>
                  <Icon name={s.icon} size={22} />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-primary">0{i + 1}</span>
                  <strong className="block font-display text-lg font-semibold text-navy">{s.title}</strong>
                  <span className="text-sm text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Platform bento */}
      <section className="bg-bg" data-loop>
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border px-6 py-24 md:pt-[120px] md:pb-[104px]">
          <SectionHeading data-reveal="0" className="mb-14 max-w-[820px]" eyebrow="The platform" title="One platform, alive all day."
            lead="Registration, appointments, records and billing — moving together." />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Appointments */}
            <article data-reveal="0" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7 md:col-span-2">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Appointment management.</strong>
                <span className="text-navy-muted"> Book, reschedule and see every doctor’s day — walk-ins included.</span></p>
              <div className="mt-auto flex flex-wrap gap-4 rounded-2xl border border-slate-100 bg-bg p-4" aria-hidden="true">
                <div className="flex flex-[1_1_260px] flex-col gap-2">
                  <div className="flex gap-1.5 rounded-xl border border-slate-100 bg-white p-1 text-center text-xs">
                    {DAYS.map((d) => (
                      <span key={d} className={`flex-1 rounded-[9px] py-2 ${d === 'Mon' ? 'bg-primary font-semibold text-white' : 'text-muted'}`}>{d}</span>
                    ))}
                  </div>
                  <div className="flex gap-2.5 rounded-[10px] bg-primary-soft px-3 py-2 text-[13px] text-primary-ink"><span className="w-14 text-muted">09:00</span><strong>General</strong></div>
                  <div className="flex gap-2.5 rounded-[10px] bg-primary-soft px-3 py-2 text-[13px] text-primary-ink"><span className="w-14 text-muted">09:30</span><strong>General</strong></div>
                  <div className="slot-bg flex gap-2.5 rounded-[10px] border border-dashed border-mint-on-dark px-3 py-2 text-[13px]">
                    <span className="w-14 text-muted">10:00</span>
                    <span className="relative flex-1"><span className="slot-a text-muted">Open slot</span><strong className="slot-b absolute top-0 left-0 text-primary-ink">Booked · General ✓</strong></span>
                  </div>
                  <div className="flex gap-2.5 rounded-[10px] bg-sun-soft px-3 py-2 text-[13px] text-sun-ink"><span className="w-14 text-muted">10:30</span><strong>Paediatrics</strong></div>
                </div>
                <div className="hidden flex-[1_1_180px] flex-col items-center justify-center gap-2.5 rounded-xl border border-slate-100 bg-white p-4 sm:flex">
                  <svg viewBox="0 0 160 130" width="160" height="130">
                    <rect x="20" y="22" width="120" height="98" rx="14" className="fill-primary-soft" />
                    <rect x="20" y="22" width="120" height="28" rx="14" className="fill-primary" /><rect x="20" y="36" width="120" height="14" className="fill-primary" />
                    <rect x="46" y="12" width="8" height="22" rx="4" className="fill-navy" /><rect x="106" y="12" width="8" height="22" rx="4" className="fill-navy" />
                    <g className="fill-white">
                      <rect x="34" y="62" width="18" height="14" rx="4" /><rect x="58" y="62" width="18" height="14" rx="4" /><rect x="82" y="62" width="18" height="14" rx="4" /><rect x="106" y="62" width="18" height="14" rx="4" />
                      <rect x="34" y="86" width="18" height="14" rx="4" /><rect x="82" y="86" width="18" height="14" rx="4" /><rect x="106" y="86" width="18" height="14" rx="4" />
                    </g>
                    <rect className="animate-blink fill-sun" x="58" y="86" width="18" height="14" rx="4" />
                  </svg>
                  <span className="text-xs text-muted">Slots fill as patients book</span>
                </div>
              </div>
            </article>

            {/* Live queue */}
            <article data-reveal="1" className="lift flex flex-col gap-5 rounded-3xl bg-navy p-7">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-white">Live queue.</strong>
                <span className="text-navy-soft"> A token screen for the waiting room, so patients know when it’s their turn.</span></p>
              <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-[18px] text-center" aria-hidden="true">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-mint-on-dark uppercase">
                  <span className="size-2 animate-live-pulse rounded-full bg-brand-light"></span>Now serving
                </p>
                <div className="mt-1.5 mb-3 h-16 overflow-hidden font-display text-[54px] font-bold text-white">
                  <div className="queue-roll"><span>A-12</span><span>A-13</span><span>A-14</span><span>A-15</span><span>A-12</span></div>
                </div>
                <div className="flex justify-center gap-1.5 text-[13px] text-slate-200">
                  <span className="rounded-lg bg-white/10 px-2.5 py-1">Room 1</span><span className="rounded-lg bg-white/10 px-2.5 py-1">Room 2</span>
                  <span className="rounded-lg bg-sun px-2.5 py-1 font-semibold text-navy">Your turn</span>
                </div>
              </div>
            </article>

            {/* Patients */}
            <article data-reveal="0" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Patient records.</strong>
                <span className="text-navy-muted"> Registered once, with every visit kept in one timeline.</span></p>
              <div className="mt-auto rounded-2xl border border-slate-100 bg-bg p-4 text-[13px]" aria-hidden="true">
                <div className="mb-3.5 flex items-center gap-3">
                  <span className="ring inline-flex size-[42px] items-center justify-center rounded-full bg-primary-soft text-primary"><Icon name="user" size={20} /></span>
                  <span><strong className="block text-navy">Patient profile</strong><span className="text-xs text-muted">Age · Gender · Patient ID</span></span>
                </div>
                <div className="ml-5 flex flex-col gap-2.5 border-l-2 border-dashed border-mint-on-dark pl-4 text-navy">
                  <span className="appear"><strong>Visit</strong> · General · 2 weeks ago</span>
                  <span className="appear [animation-delay:0.5s]"><strong>Report</strong> · Blood test added</span>
                  <span className="appear [animation-delay:1s]"><strong>Today</strong> · Vitals recorded</span>
                </div>
              </div>
            </article>

            {/* Consultations */}
            <article data-reveal="1" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Consultations.</strong>
                <span className="text-navy-muted"> Notes and prescriptions written from the visit, ready to print.</span></p>
              <div className="mt-auto rounded-2xl border border-slate-100 bg-bg p-4 text-[13px]" aria-hidden="true">
                <p className="mb-2 font-display text-2xl font-bold text-primary">℞</p>
                {RX.map((m, i) => (
                  <div key={m} className="border-t border-dashed border-slate-300 py-2 text-navy"><span className="rx" style={{ animationDelay: `${i * 0.8}s` }}>{m}</span></div>
                ))}
              </div>
            </article>

            {/* Billing */}
            <article data-reveal="2" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Billing.</strong>
                <span className="text-navy-muted"> Invoices straight from the visit, payments in one place.</span></p>
              <div className="relative mt-auto rounded-2xl border border-slate-100 bg-bg p-4 text-[13px]" aria-hidden="true">
                {INVOICE.map((i) => (
                  <div key={i.label} className="flex justify-between py-1.5 text-muted"><span>{i.label}</span><span className={`h-2 self-center rounded bg-border ${i.width}`}></span></div>
                ))}
                <div className="mt-1.5 flex justify-between border-t border-border pt-2.5"><strong className="text-navy">Total</strong><span className="h-2.5 w-16 self-center rounded bg-navy"></span></div>
                <span className="stamp absolute top-6 right-[18px] rounded-[10px] border-[3px] border-primary px-3.5 py-1.5 text-base font-extrabold tracking-[0.12em] text-primary">PAID</span>
              </div>
            </article>

            {/* Staff */}
            <article data-reveal="0" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Doctors &amp; staff.</strong>
                <span className="text-navy-muted"> Schedules, roles and who can see what.</span></p>
              <div className="mt-auto flex flex-col gap-3 rounded-2xl border border-slate-100 bg-bg p-4 text-[13px]" aria-hidden="true">
                {STAFF.map((s) => (
                  <div key={s.role} className="flex items-center gap-2.5">
                    <span className={`inline-flex size-[30px] items-center justify-center rounded-full text-[11px] font-bold text-navy ${s.tone}`}>{s.initials}</span>
                    <span className="flex-1 font-medium text-navy">{s.role}</span>
                    <span className="text-xs text-muted">{s.access}</span>
                    <span className="toggle relative h-5 w-9 rounded-full bg-slate-300" style={{ animationDelay: s.delay }}>
                      <span className="knob absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm" style={{ animationDelay: s.delay }}></span>
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Records */}
            <article data-reveal="1" className="lift flex flex-col gap-5 rounded-3xl border border-border bg-white p-7 md:col-span-2 lg:col-span-2">
              <p className="text-lg leading-snug"><strong className="font-display font-semibold text-navy">Digital medical records.</strong>
                <span className="text-navy-muted"> Reports, prescriptions and documents filed against each patient — not in paper folders.</span></p>
              <div className="mt-auto flex flex-col gap-3.5 rounded-2xl border border-slate-100 bg-bg p-4" aria-hidden="true">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
                  {RECORDS.map((r) => (
                    <div key={r.name} className="flex animate-float items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 text-[13px]" style={{ animationDelay: r.delay }}>
                      <span className={`inline-flex h-[38px] w-8 items-center justify-center rounded-md ${r.tone}`}><Icon name="consultations" size={16} /></span>
                      <strong className="text-navy">{r.name}</strong>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-[13px] text-muted">
                  <span className="text-primary"><Icon name="cloudUp" /></span>
                  <span className="whitespace-nowrap">Uploading X-ray…</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"><span className="upload block h-full rounded-full bg-primary"></span></span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-white" data-loop>
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 py-24 md:py-[120px]">
          <SectionHeading data-reveal="0" className="mb-14 max-w-[820px]" eyebrow="Who it’s for" title="Less paperwork."
            lead="More time for patients — in a one-doctor practice or a multi-department hospital." />

          <div className="grid gap-6 md:grid-cols-2">
            <article data-reveal="0" className="lift flex flex-col overflow-hidden rounded-[28px] border border-border bg-white">
              <div className="flex justify-center bg-primary-soft px-7 pt-7">
                <svg viewBox="0 0 440 240" className="block w-full max-w-[440px]" role="img" aria-label="Illustration: a doctor at a desk, with a heartbeat on the monitor">
                  <ellipse className="fill-mint-shadow" cx="220" cy="236" rx="200" ry="14" />
                  <rect x="40" y="150" width="360" height="12" rx="6" className="fill-navy" />
                  <rect x="70" y="162" width="10" height="74" className="fill-navy" /><rect x="360" y="162" width="10" height="74" className="fill-navy" />
                  <rect x="232" y="56" width="140" height="90" rx="10" className="fill-navy" />
                  <rect x="240" y="64" width="124" height="74" rx="6" className="fill-navy-deep" />
                  <path className="ecg stroke-mint-on-dark" d="M244 104 H272 L280 104 L286 84 L294 122 L302 92 L308 104 H330 L336 104 L342 80 L350 124 L356 104 H362" fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <rect x="294" y="146" width="16" height="6" className="fill-navy" />
                  <g className="animate-float">
                    <circle className="fill-skin-light" cx="140" cy="62" r="24" />
                    <path d="M116 58 C116 36 164 32 164 58 C158 46 124 46 116 58 Z" className="fill-navy" />
                    <path d="M92 150 C92 108 112 92 140 92 C168 92 188 108 188 150 Z" className="stroke-slate-300 fill-white" strokeWidth="2" />
                    <path d="M128 92 L140 116 L152 92 Z" className="fill-primary" />
                    <path d="M124 96 C112 118 116 134 132 134" fill="none" className="stroke-navy" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="134" cy="134" r="5" className="fill-sun" />
                  </g>
                  <rect x="56" y="118" width="22" height="32" rx="4" className="fill-primary" />
                  <path d="M67 118 C58 100 52 98 48 88 M67 118 C70 98 78 92 86 86 M67 118 C64 104 66 96 68 84" fill="none" className="stroke-brand-light" strokeWidth="4" strokeLinecap="round" />
                  <g className="animate-float [animation-delay:-2s]">
                    <rect className="fill-white" x="196" y="18" width="70" height="30" rx="15" />
                    <path className="beat fill-coral" d="M231 41s-8-5-10-9.5c-1.4-3.4.8-7 4.4-7 2.2 0 3.6 1.2 5.6 3.2 2-2 3.4-3.2 5.6-3.2 3.6 0 5.8 3.6 4.4 7C239 36 231 41 231 41z" />
                  </g>
                </svg>
              </div>
              <div className="flex flex-1 flex-col gap-[18px] p-8">
                <p className="text-[13px] font-semibold tracking-[0.09em] text-primary uppercase">For doctors</p>
                <h3 className="font-display text-[26px] leading-tight font-semibold tracking-[-0.015em] text-navy md:text-[28px]">Spend your day with patients, not registers</h3>
                <ul>
                  {FOR_DOCTORS.map((p) => (
                    <li key={p.title} className="flex gap-3 border-t border-slate-100 py-3">
                      <span className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"><Icon name="check" size={14} stroke={3} /></span>
                      <span><strong className="text-navy">{p.title}</strong> <span className="text-muted">{p.text}</span></span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-pill mt-auto self-start bg-navy text-white hover:bg-navy-deep">Book a demo <Icon name="arrowRight" /></Link>
              </div>
            </article>

            <article data-reveal="1" className="lift flex flex-col overflow-hidden rounded-[28px] bg-navy">
              <div className="flex justify-center overflow-hidden bg-navy-deep px-7 pt-7">
                <svg viewBox="0 0 440 240" className="block w-full max-w-[440px]" role="img" aria-label="Illustration: a hospital building with lit windows and an ambulance driving past">
                  <g className="animate-float fill-white" opacity="0.12"><ellipse cx="80" cy="50" rx="40" ry="14" /><ellipse cx="360" cy="36" rx="46" ry="14" /></g>
                  <rect x="110" y="48" width="220" height="180" rx="8" className="fill-navy stroke-navy-muted" strokeWidth="2" />
                  <rect x="180" y="18" width="80" height="40" rx="8" className="fill-navy stroke-navy-muted" strokeWidth="2" />
                  <path d="M220 26 v24 M208 38 h24" className="stroke-sun" strokeWidth="6" strokeLinecap="round" />
                  <g className="fill-mint-on-dark">
                    <rect className="animate-blink" x="130" y="72" width="30" height="22" rx="4" /><rect x="172" y="72" width="30" height="22" rx="4" opacity="0.35" />
                    <rect className="animate-blink" x="238" y="72" width="30" height="22" rx="4" style={{ animationDelay: '1s' }} /><rect x="280" y="72" width="30" height="22" rx="4" opacity="0.35" />
                    <rect x="130" y="108" width="30" height="22" rx="4" opacity="0.35" /><rect className="animate-blink" x="172" y="108" width="30" height="22" rx="4" style={{ animationDelay: '1.6s' }} />
                    <rect x="238" y="108" width="30" height="22" rx="4" opacity="0.35" /><rect className="animate-blink" x="280" y="108" width="30" height="22" rx="4" style={{ animationDelay: '0.5s' }} />
                    <rect className="animate-blink" x="130" y="144" width="30" height="22" rx="4" style={{ animationDelay: '2.2s' }} /><rect x="280" y="144" width="30" height="22" rx="4" opacity="0.35" />
                  </g>
                  <rect x="192" y="168" width="56" height="60" rx="6" className="fill-primary" />
                  <rect x="0" y="226" width="440" height="14" className="fill-navy" />
                  <g className="drive">
                    <rect className="fill-white" x="0" y="196" width="78" height="32" rx="6" />
                    <path className="fill-white" d="M78 206 h14 l10 12 v10 h-24 z" />
                    <rect x="82" y="209" width="10" height="8" rx="2" className="fill-navy-soft" />
                    <path d="M32 204 v16 M24 212 h16" className="stroke-coral" strokeWidth="4" strokeLinecap="round" />
                    <rect className="animate-blink fill-sun" x="30" y="190" width="14" height="6" rx="2" />
                    <circle cx="20" cy="230" r="8" className="fill-navy-deep stroke-white" strokeWidth="3" /><circle cx="84" cy="230" r="8" className="fill-navy-deep stroke-white" strokeWidth="3" />
                  </g>
                </svg>
              </div>
              <div className="flex flex-1 flex-col gap-[18px] p-8">
                <p className="text-[13px] font-semibold tracking-[0.09em] text-mint-on-dark uppercase">For hospitals &amp; clinics</p>
                <h3 className="font-display text-[26px] leading-tight font-semibold tracking-[-0.015em] text-white md:text-[28px]">Run every desk, doctor and department smoothly</h3>
                <ul>
                  {FOR_HOSPITALS.map((p) => (
                    <li key={p.title} className="flex gap-3 border-t border-white/10 py-3">
                      <span className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-full bg-white/10 text-mint-on-dark"><Icon name="check" size={14} stroke={3} /></span>
                      <span><strong className="text-white">{p.title}</strong> <span className="text-slate-300">{p.text}</span></span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-pill mt-auto self-start bg-sun text-navy hover:bg-amber-300">Book a demo <Icon name="arrowRight" /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Privacy & security */}
      <section className="bg-grid-dark" data-loop>
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-24 md:py-[120px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div data-reveal="0" className="flex justify-center">
            <svg viewBox="0 0 340 340" className="block w-full max-w-[360px]" role="img" aria-label="Illustration: a shield with a lock, circled by turning rings">
              <circle className="animate-spin-slow stroke-navy-muted [transform-box:fill-box] origin-center" cx="170" cy="170" r="150" fill="none" strokeWidth="2" strokeDasharray="4 10" />
              <g className="animate-spin-slower [transform-box:fill-box] origin-center">
                <circle cx="170" cy="170" r="118" fill="none" className="stroke-brand-light" strokeWidth="2" strokeDasharray="60 24" opacity="0.6" />
                <circle cx="288" cy="170" r="7" className="fill-sun" /><circle cx="52" cy="170" r="5" className="fill-mint-on-dark" />
              </g>
              <g className="animate-spin-slow [transform-box:fill-box] origin-center"><circle cx="170" cy="20" r="6" className="fill-mint-on-dark" /></g>
              <path d="M170 72 L246 100 V168 C246 220 208 252 170 268 C132 252 94 220 94 168 V100 Z" className="fill-primary" />
              <path d="M170 72 L246 100 V168 C246 220 208 252 170 268 Z" className="fill-primary-hover" />
              <rect className="fill-white" x="138" y="160" width="64" height="52" rx="10" />
              <path className="stroke-white" d="M150 160 v-14 a20 20 0 0 1 40 0 v14" fill="none" strokeWidth="10" strokeLinecap="round" />
              <circle cx="170" cy="182" r="7" className="fill-navy" /><rect x="167" y="184" width="6" height="14" rx="3" className="fill-navy" />
            </svg>
          </div>
          <div>
            <SectionHeading data-reveal="1" eyebrow="Privacy & security" title="Built to keep patient information safe."
              lead="We treat what you entrust to us with care." dark />
            <ul className="mt-9 grid gap-x-6 sm:grid-cols-2">
              {SECURITY.map((s, i) => (
                <li key={s.title} data-reveal={i} className="flex gap-3.5 border-t border-white/15 py-[18px]">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-mint-on-dark"><Icon name={s.icon} size={20} /></span>
                  <span><strong className="block font-semibold text-white">{s.title}</strong><span className="text-[15px] text-navy-soft">{s.text}</span></span>
                </li>
              ))}
            </ul>
            <Link href="/privacy" className="mt-8 inline-flex items-center gap-2 font-semibold text-mint-on-dark hover:text-white">
              Read our privacy policy <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pt-24 pb-24 md:pb-[120px]" data-loop>
        <div data-reveal="0" className="relative mx-auto max-w-[1152px] overflow-hidden rounded-[32px] bg-navy px-8 py-16 md:px-14 md:py-20">
          <svg viewBox="0 0 600 400" width="600" height="400" aria-hidden="true" className="pointer-events-none absolute -right-10 -bottom-28 hidden md:block">
            <path className="draw-on stroke-primary" d="M0 240 C150 420 420 400 600 150" fill="none" strokeWidth="70" strokeLinecap="round" />
            <path className="draw-on stroke-sun [animation-delay:0.35s]" d="M60 300 C200 430 430 380 560 230" fill="none" strokeWidth="14" strokeLinecap="round" />
          </svg>
          <div className="absolute top-14 right-[120px] hidden animate-float items-center gap-2.5 rounded-[14px] bg-white px-4 py-3 text-[13px] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.4)] lg:flex" aria-hidden="true">
            <SuccessLottie size={36} loop />
            <strong className="text-navy">Demo booked · Tue 11:00</strong>
          </div>
          <div className="relative max-w-[620px]">
            <SectionHeading title="Ready to make your clinic run simpler?" lead="See ArogyaBuddy with your own workflow in a short walkthrough." dark />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="sheen lift btn-pill h-[54px] bg-sun px-7 text-base text-navy hover:bg-amber-300">Book a free demo <Icon name="arrowRight" /></Link>
              <Link href="/pricing" className="btn-pill h-[54px] border border-white/30 px-7 text-base text-white hover:bg-white/10">See pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </LandingMotion>
  );
}
