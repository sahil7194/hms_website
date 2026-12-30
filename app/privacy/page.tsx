import Link from 'next/link';
import { Fragment } from 'react';
import { Icon, type IconName } from '@/components/icon';
import { HeroIllustration, hasIllustration } from '@/components/site/hero-illustration';
import { PRIVACY_EFFECTIVE, PRIVACY_SECTIONS, PRIVACY_UPDATED, type PolicyBlock } from '@/lib/content/privacy';
import { pageMetadata } from '@/lib/metadata';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata = pageMetadata(
  'Privacy policy – AarogyaBuddy',
  '/privacy',
  'How AarogyaBuddy collects, uses, stores and protects personal and medical information, who can see it, and how to access, correct or delete yours.',
);

const KEY_POINTS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'roles', title: 'Never made public', text: 'We do not make patient medical information publicly available.' },
  { icon: 'lock', title: 'Access by role', text: 'Only authorised people who need the information for their work can see it.' },
  { icon: 'user', title: 'Your rights', text: 'Ask to access, correct or delete your information, as the law allows.' },
];

function Block({ block: b }: { block: PolicyBlock }) {
  switch (b.kind) {
    case 'h':
      return <h4 className="mt-2 font-display text-base font-semibold text-navy">{b.text}</h4>;
    case 'p':
      return <p>{b.text}</p>;
    case 'ul':
      return (
        <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-primary">
          {b.items.map((it, i) => (
            <li key={i}>
              {it.label && <strong className="text-navy">{it.label}:</strong>}
              {it.text}
            </li>
          ))}
        </ul>
      );
    case 'contact':
      return (
        <dl className="grid gap-x-4 gap-y-1.5 rounded-xl bg-primary-soft p-5 text-navy sm:grid-cols-[auto_1fr]">
          <dt className="font-semibold sm:col-span-2">AarogyaBuddy</dt>
          {b.items.map((it, i) => (
            <Fragment key={i}>
              <dt className="text-primary-ink">{it.label}</dt>
              <dd>
                {it.text === CONTACT_EMAIL ? (
                  <a href={`mailto:${it.text}`} className="font-semibold text-primary-ink underline underline-offset-2 hover:text-navy">
                    {it.text}
                  </a>
                ) : (
                  it.text
                )}
              </dd>
            </Fragment>
          ))}
        </dl>
      );
  }
}

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-grid-dark">
        <div className="relative mx-auto max-w-[960px] px-6 pt-20 pb-[120px] md:pt-24">
          {hasIllustration('secure-server') && (
            <div className="absolute top-24 right-6 hidden w-[250px] rotate-2 rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] xl:block">
              <HeroIllustration name="secure-server" className="w-full" />
            </div>
          )}
          <p className="eyebrow text-mint-on-dark!">Legal</p>
          <div className="mb-5 font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-white md:text-[54px] xl:max-w-[600px]">
            <h1 className="inline">Privacy Policy.</h1>{' '}
            <p className="inline text-navy-soft">Medical information is private — here is how we handle it.</p>
          </div>
          <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-mint-on-dark">
                <Icon name="appointments" size={16} />
              </span>
              Effective {PRIVACY_EFFECTIVE}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-mint-on-dark">
                <Icon name="clock" size={16} />
              </span>
              Last updated {PRIVACY_UPDATED}
            </span>
          </p>
        </div>
      </section>

      <div className="bg-bg">
        <div className="relative -top-12 mx-auto flex max-w-[960px] flex-col gap-8 px-6 pb-12">
          <ul className="flex flex-wrap gap-4">
            {KEY_POINTS.map((k) => (
              <li key={k.title} className="flex min-w-0 flex-[1_1_260px] gap-3.5 rounded-2xl border border-border bg-white p-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={k.icon} size={22} />
                </span>
                <div>
                  <p className="mb-1 font-semibold text-navy">{k.title}</p>
                  <p className="text-sm text-slate-600">{k.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-navy">Full policy</h2>
            <p className="text-sm text-muted">{PRIVACY_SECTIONS.length} sections · select one to expand</p>
          </div>

          <div className="flex flex-col gap-3 leading-relaxed">
            {PRIVACY_SECTIONS.map((s, i) => (
              <details key={s.title} className="group rounded-2xl border border-border bg-white" open={i === 0} id={`section-${i + 1}`}>
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 md:px-6 [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary-soft font-display text-[15px] font-bold text-primary-ink">
                    {i + 1}
                  </span>
                  <h3 className="flex-1 font-display text-lg font-semibold text-navy group-hover:text-primary">{s.title}</h3>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-navy transition-transform group-open:rotate-180">
                    <Icon name="chevronDown" />
                  </span>
                </summary>
                <div className="flex flex-col gap-3 px-5 pb-6 text-slate-600 md:pr-6 md:pl-[76px]">
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </div>
              </details>
            ))}
          </div>

          <p className="text-[15px]">
            Questions about this policy?{' '}
            <Link href="/contact" className="font-semibold text-primary hover:text-primary-hover">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
