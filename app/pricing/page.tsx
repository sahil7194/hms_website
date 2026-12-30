import Link from 'next/link';
import { Icon } from '@/components/icon';
import { PageHero } from '@/components/site/page-hero';
import { SectionHeading } from '@/components/site/section-heading';
import { RichText } from '@/components/site/rich-text';
import { FAQ, PLANS } from '@/lib/content/pricing';
import { pageMetadata } from '@/lib/metadata';
import { PricingCalculator } from './pricing-calculator';

export const metadata = pageMetadata(
  'Clinic software pricing & plans – AarogyaBuddy',
  '/pricing',
  `AarogyaBuddy plans for solo doctors, clinics and hospitals, from ₹${PLANS[0].rate} a month. Work out the monthly price for your team size.`,
);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        illustration="mobile-payments"
        title="Simple per-user pricing."
        lead="Pay only for the people who sign in. Every plan includes patient records, appointments and doctor management."
      />

      <PricingCalculator />

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 border-x border-dashed border-border/80 px-6 py-24 md:py-[120px]">
          <div className="min-w-0 flex-[1_1_340px]">
            <SectionHeading eyebrow="FAQ" title="Questions, answered." lead="Can’t find what you need?" />
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover">
              Contact us <Icon name="arrowRight" />
            </Link>
          </div>
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3">
            {FAQ.map((q, i) => (
              <details key={q.q} className="group rounded-2xl border border-border bg-white" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="flex-1 font-display text-lg font-semibold text-navy group-hover:text-primary">{q.q}</h3>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-navy transition-transform group-open:rotate-180">
                    <Icon name="chevronDown" />
                  </span>
                </summary>
                <p className="px-6 pb-6 text-slate-600"><RichText text={q.a} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
