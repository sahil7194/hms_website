import { Icon, type IconName } from '@/components/icon';
import { HeroRibbon } from '@/components/site/hero-ribbon';
import { pageMetadata } from '@/lib/metadata';
import { ContactForm } from './contact-form';

export const metadata = pageMetadata('Contact us – AarogyaBuddy', '/contact');

// Contact details and reply time are placeholders until the business confirms them.
const CHANNELS: { icon: IconName; title: string; value: string }[] = [
  { icon: 'mail', title: 'Email', value: '[support@aarogyabuddy.com]' },
  { icon: 'phoneCall', title: 'Phone', value: '[+91 00000 00000] · [Mon–Sat, 9 AM–7 PM]' },
  { icon: 'mapPin', title: 'Registered office', value: '[Legal Company Name], [Registered Office Address]' },
];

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
          <h1 className="mb-8 font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-navy md:text-[52px]">
            Let’s talk about your clinic. <span className="text-navy-muted">Questions, a demo or help with your account — we’re here.</span>
          </h1>
          <ul>
            {CHANNELS.map((c) => (
              <li key={c.title} className="flex gap-4 border-t border-border/70 py-[22px]">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={c.icon} size={22} />
                </span>
                <div>
                  <p className="font-semibold text-navy">{c.title}</p>
                  <p className="text-[15px] text-slate-600">{c.value}</p>
                </div>
              </li>
            ))}
          </ul>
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
