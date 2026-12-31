import Link from 'next/link';
import { Icon, type IconName } from '@/components/icon';
import { FaqSection, type Faq } from '@/components/site/faq-section';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { SectionHeading } from '@/components/site/section-heading';
import { PRICES_CHECKED, VENDOR_PRICES } from '@/lib/content/clinic-software-prices';
import { breakdownFor, planFor, PLANS, totalFor } from '@/lib/content/pricing';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const PATH = '/clinic-software-price-india';

export const metadata = pageMetadata(
  'Clinic management software price in India (2026)',
  PATH,
  'What clinic management software costs in India: prices vendors publish, extra charges to ask about, and worked monthly totals for 1 to 10 users.',
);

const STARTER = PLANS[0];
const TEAMS = [
  { users: 1, who: 'A solo doctor' },
  { users: 3, who: 'Two doctors and a receptionist' },
  { users: 5, who: 'Three doctors and two staff' },
  { users: 10, who: 'Five doctors and five staff' },
];

const EXTRAS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'users', title: 'Who counts as a user', text: 'Some vendors charge only for doctors, others for every login. Count reception, nurses and admin before you compare.' },
  { icon: 'subscriptions', title: 'Yearly billing', text: 'A price shown per month is often charged for the whole year in advance. Ask whether you can pay monthly.' },
  { icon: 'invoices', title: 'GST', text: 'Most listed prices leave out GST, usually 18% on software. Ask for the total you will actually pay.' },
  { icon: 'cloudUp', title: 'Set-up and data transfer', text: 'Moving patient records from a register or old software may be free, a one-time fee or not offered.' },
  { icon: 'chat', title: 'SMS and WhatsApp', text: 'Messages are commonly billed separately, per message or as a pack.' },
  { icon: 'download', title: 'Leaving', text: 'Check that you can export your patient records, in what format, and whether it costs anything.' },
];

const QUESTIONS = [
  'What is the total for my team for one year, with GST?',
  'Which features on this page are not in the plan you are quoting?',
  'What happens to the price at renewal?',
  'Who helps us on the first day, and is training included?',
  'If we stop, how do we get our patient records out?',
];

const FAQ: Faq[] = [
  {
    q: 'How much does clinic management software cost in India?',
    a: `Among the vendors we checked, published prices work out to roughly ₹500 to ₹2,500 a month. Some of those are per user and some are per clinic, so the total depends on your team size. Many other vendors only give a price on request.`,
  },
  {
    q: 'What does AarogyaBuddy cost?',
    a: `₹${STARTER.rate} a month for a single doctor, then ₹${PLANS[1].rate} per user for 2–4 users and ₹${PLANS[2].rate} per user from 5 users. It is billed monthly, and taxes are extra. Try the [price calculator](/pricing).`,
  },
  {
    q: 'Is free clinic software good enough?',
    a: 'It can be, for a solo practice with simple needs. Check the limits on patients and users, who can see the data, how you get help, and whether you can export your records later.',
  },
  {
    q: 'Is per-user or per-clinic pricing cheaper?',
    a: 'Per-user pricing usually suits small teams, because you pay only for the people who sign in. A flat price per clinic can work out cheaper once many staff need a login.',
  },
  {
    q: 'Which features should a small clinic pay for?',
    a: 'Start with patient records, appointments and prescriptions. Add a [live queue](/clinic-queue-management-software) if you see many walk-ins. Pay for pharmacy, lab or in-patient modules only if you run those services.',
  },
];

export default function PriceGuidePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: SITE_NAME,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: SITE_URL,
          description: 'Clinic management software for clinics and hospitals in India.',
          offers: { '@type': 'Offer', price: STARTER.rate, priceCurrency: 'INR', description: `${STARTER.name} plan, per month, taxes extra`, url: `${SITE_URL}/pricing` },
        }}
      />
      <PageHero
        eyebrow="Price guide"
        title="Clinic management software price in India."
        lead="What vendors publish, and what to add."
      >
        <p className="mt-7 max-w-[640px] text-lg text-slate-600">
          Published prices start at around ₹500 a month. The real cost depends on how many people sign in, how you are billed and what is left
          out. We sell clinic software too, so we link every price to its source.
        </p>
      </PageHero>

      <section className="bg-bg">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border px-6 py-24 md:py-[120px]">
          <SectionHeading className="mb-10 max-w-[820px]" eyebrow="Published prices" title="What vendors print on their own sites." lead={`Checked on ${PRICES_CHECKED}.`} />
          <p className="mb-3 text-sm text-muted md:hidden">Swipe the table to see every column.</p>
          <div className="relative overflow-x-auto rounded-3xl border border-border bg-white" tabIndex={0} role="region" aria-label="Published clinic software prices">
            <table className="w-full min-w-[860px] text-left text-[15px]">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Vendor</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Price</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Billed</th>
                  <th scope="col" className="px-6 py-4 font-semibold">What it covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 align-top text-slate-600">
                <tr className="bg-primary-soft/40">
                  <th scope="row" className="px-6 py-4 font-semibold text-navy">
                    {SITE_NAME} <span className="block text-[13px] font-medium text-muted">That’s us</span>
                  </th>
                  <td className="px-6 py-4 font-medium text-navy">
                    ₹{STARTER.rate} a month, or ₹{PLANS[2].rate}–₹{PLANS[1].rate} per user
                  </td>
                  <td className="px-6 py-4">Monthly, taxes extra</td>
                  <td className="px-6 py-4">
                    Flat price for one doctor, per user for larger teams.{' '}
                    <Link href="/pricing" className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover">Our plans</Link>
                  </td>
                </tr>
                {VENDOR_PRICES.map((v) => (
                  <tr key={v.name}>
                    <th scope="row" className="px-6 py-4 font-semibold text-navy">{v.name}</th>
                    <td className="px-6 py-4 font-medium text-navy">{v.price}</td>
                    <td className="px-6 py-4">{v.billing}</td>
                    <td className="px-6 py-4">
                      {v.covers}{' '}
                      <a href={v.source} rel="nofollow noopener" target="_blank" className="font-medium whitespace-nowrap text-primary underline underline-offset-2 hover:text-primary-hover">
                        Source<span className="sr-only"> for {v.name} prices (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-[820px] text-[15px] text-muted">
            Plans include different features, so the lowest price is not always the best value. Prices change; confirm them with the vendor. The
            other vendors are listed alphabetically, and none of them paid to be here.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 py-24 md:py-[120px]">
          <SectionHeading className="mb-14 max-w-[820px]" eyebrow="Beyond the price tag" title="Six things that change the total." lead="Ask about each before you compare." />
          <ul className="grid border-y border-border/70 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map((e) => (
              <li key={e.title} className="flex flex-col gap-3.5 border-border/70 px-7 py-8 sm:border-l">
                <span className="inline-flex size-[52px] items-center justify-center rounded-[14px] bg-primary-soft text-primary">
                  <Icon name={e.icon} size={26} />
                </span>
                <h3 className="font-display text-[19px] font-semibold text-navy">{e.title}</h3>
                <p className="text-[15px] text-slate-600">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 border-x border-dashed border-border px-6 py-24 md:py-[120px]">
          <div className="min-w-0 flex-[1_1_340px]">
            <SectionHeading eyebrow="Worked examples" title="What AarogyaBuddy costs by team size." lead="Per month, before taxes." />
            <Link href="/pricing" className="btn-pill mt-8 bg-navy text-white hover:bg-navy-deep">
              Work out your price <Icon name="arrowRight" />
            </Link>
          </div>
          <dl className="min-w-0 flex-[1_1_560px] divide-y divide-border/70 rounded-3xl border border-border bg-white px-7">
            {TEAMS.map((t) => (
              <div key={t.users} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-6">
                <dt>
                  <span className="block font-semibold text-navy">{t.who}</span>
                  <span className="text-[15px] text-muted">
                    {planFor(t.users).perUser ? breakdownFor(t.users) : '1 user'} · {planFor(t.users).name} plan
                  </span>
                </dt>
                <dd className="font-display text-[28px] font-bold text-navy tabular-nums">₹{totalFor(t.users)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-grid-dark">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-24 md:py-[120px]">
          <SectionHeading className="min-w-0 flex-[1_1_400px]" eyebrow="Before you sign" title="Five questions for any vendor." lead="Including us." dark />
          <ol className="min-w-0 flex-[1_1_520px]">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="flex gap-[18px] border-t border-white/15 py-6 text-[17px] text-white">
                <span aria-hidden="true" className="font-display font-semibold text-mint-on-dark tabular-nums">{i + 1}</span>
                {q}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={FAQ} title="Price questions, answered." />
    </>
  );
}
