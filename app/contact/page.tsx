import { Icon } from '@/components/icon';
import { HeroRibbon } from '@/components/site/hero-ribbon';
import { pageMetadata } from '@/lib/metadata';
import { CONTACT_EMAIL } from '@/lib/site';
import { ContactForm } from './contact-form';

export const metadata = pageMetadata(
  'Book a demo or contact us – AarogyaBuddy',
  '/contact',
  'Book a free AarogyaBuddy demo built around your clinic’s workflow, or ask a question about plans, setup or your account. Email or send us a message.',
);

// The reply time is a placeholder until the business confirms it.
const NEXT_STEPS = [
  { title: 'Reply', text: 'We get back to you within [1 business day].' },
  { title: 'Walkthrough', text: 'A short demo built around your clinic’s workflow.' },
  { title: 'Set up', text: 'We help you add doctors, staff and your first patients.' },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-white">
      <HeroRibbon />
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap gap-14 border-x border-dashed border-border/80 px-6 pt-20 pb-24 md:pt-24 md:pb-[120px]">
        <div className="min-w-0 flex-[1_1_400px]">
          <p className="eyebrow">Contact us</p>
          <div className="mb-8 font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-navy md:text-[52px]">
            <h1 className="inline">Let’s talk about your clinic.</h1>{' '}
            <p className="inline text-navy-muted">Questions, a demo or help with your account — we’re here.</p>
          </div>
          <div className="flex gap-4 border-t border-border/70 py-[22px]">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon name="mail" size={22} />
            </span>
            <div>
              <p className="font-semibold text-navy">Email</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-[15px] font-medium text-primary hover:text-primary-hover hover:underline">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-border/70 bg-bg p-6">
            <p className="mb-3.5 font-semibold text-navy">What happens next</p>
            <ol className="flex flex-col gap-3 text-[15px]">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="text-navy">{s.title}.</strong> <span className="text-slate-600">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="min-w-0 flex-[1_1_520px] self-start rounded-3xl border border-border bg-white p-7 shadow-[0_40px_80px_-24px_rgba(23,59,87,0.22)] md:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
