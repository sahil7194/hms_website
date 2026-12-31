import { FaqSection } from '@/components/site/faq-section';
import { PageHero } from '@/components/site/page-hero';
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

      <FaqSection items={FAQ} />
    </>
  );
}
