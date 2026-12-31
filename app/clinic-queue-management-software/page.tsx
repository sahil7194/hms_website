import Link from 'next/link';
import { Icon, type IconName } from '@/components/icon';
import { FaqSection, type Faq } from '@/components/site/faq-section';
import { PageHero } from '@/components/site/page-hero';
import { RichText } from '@/components/site/rich-text';
import { SectionHeading } from '@/components/site/section-heading';
import { PLANS, totalFor } from '@/lib/content/pricing';
import { pageMetadata } from '@/lib/metadata';
import { TvDisplay } from './tv-display';

export const metadata = pageMetadata(
  'Clinic queue management software – AarogyaBuddy',
  '/clinic-queue-management-software',
  'Run walk-ins and appointments in one live clinic queue: token numbers for each doctor, call next, priority patients and a waiting-room TV display.',
);

/** The first plan that includes the live queue. */
const QUEUE_PLAN = PLANS.find((p) => p.id === 'clinic')!;

/* Every claim on this page matches the app's queue (API contract §C5). Check there before adding one. */

const STEPS = [
  { title: 'Check in', text: 'Reception gives a walk-in a token, or checks in a booked patient. Both join the same queue for that doctor.' },
  { title: 'Wait', text: 'The patient sees their place on the waiting-room screen. A nurse can record vitals before the doctor starts.' },
  { title: 'Call next', text: 'One press calls the next patient. The screen changes to “Please go in” with the token number.' },
  { title: 'Consult', text: 'The doctor opens the visit from the queue. Completing the consultation closes the token.' },
];

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'queue', title: 'A queue for each doctor', text: 'Switch between doctors and see who is waiting, called, with the doctor or done.' },
  { icon: 'warning', title: 'Priority patients', text: 'Move an urgent or elderly patient ahead. Everyone else stays in token order.' },
  { icon: 'refresh', title: 'Skip and bring back', text: 'If someone has stepped out, skip them and return them to the queue when they are back.' },
  { icon: 'doctors', title: 'Move to another doctor', text: 'Send a waiting patient to a colleague. They get a new token in that doctor’s queue.' },
  { icon: 'timer', title: 'Waiting time', text: 'Reception can see how long each patient has been waiting since check-in.' },
  { icon: 'clock', title: 'Token history', text: 'Past tokens stay on record, including cancelled ones, so you can look back at any day.' },
];

const COMPARE = [
  { need: 'Who is next', paper: 'Ask reception', app: 'On screen for staff and patients' },
  { need: 'Walk-ins and appointments', paper: 'Two lists to juggle', app: 'One queue per doctor' },
  { need: 'An urgent patient', paper: 'Explained out loud', app: 'Marked as priority' },
  { need: 'Patient steps out', paper: 'Loses their place, or an argument', app: 'Skipped, then brought back' },
  { need: 'Doctor on leave', paper: 'A note on the door', app: 'Shown on the waiting-room screen' },
];

const FAQ: Faq[] = [
  {
    q: 'What is clinic queue management software?',
    a: 'It replaces the paper token or the register at reception. Each patient gets a number when they check in, staff see one live list for each doctor, and a screen in the waiting room shows whose turn it is.',
  },
  {
    q: 'What equipment do we need?',
    a: 'A computer or tablet at reception, and any TV or monitor with a web browser for the waiting room. There is no special token machine to buy.',
  },
  {
    q: 'Does the screen call patients out loud?',
    a: 'It can. With sound switched on, the screen plays a chime and reads out the token number and the doctor’s name.',
  },
  {
    q: 'Can token numbers restart every day?',
    a: 'Yes. Numbers restart daily, either separately for each doctor or as one shared sequence for the whole clinic. You choose in settings.',
  },
  {
    q: 'Do patients get an SMS or WhatsApp message when their turn is near?',
    a: 'Not today. Patients follow the queue on the waiting-room screen. If phone alerts are essential for you, [tell us](/contact) so we know.',
  },
  {
    q: 'How much does it cost?',
    a: `The live queue is part of the ${QUEUE_PLAN.name} plan, at ₹${QUEUE_PLAN.rate} per user a month plus taxes. Two users come to ₹${totalFor(2)} a month. See [all plans](/pricing) or [how prices compare in India](/clinic-software-price-india).`,
  },
];

export default function QueuePage() {
  return (
    <>
      <PageHero
        eyebrow="Live queue"
        title="Clinic queue management software."
        lead="Walk‑ins and appointments, one calm waiting room."
      >
        <p className="mt-7 max-w-[640px] text-lg text-slate-600">
          Give every patient a token, call the next one in a press, and let the waiting-room screen answer “how much longer?” for you.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-pill bg-navy text-white hover:bg-navy-deep">
            Book a free demo <Icon name="arrowRight" />
          </Link>
          <Link href="/pricing" className="btn-pill border border-slate-300 text-navy hover:border-navy">
            See pricing
          </Link>
        </div>
      </PageHero>

      <section className="bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 border-x border-dashed border-border px-6 py-24 md:py-[120px]">
          <div className="min-w-0 flex-[1_1_360px]">
            <SectionHeading eyebrow="Waiting-room screen" title="Patients can see their turn." lead="So they stop asking reception." />
            <p className="mt-6 text-lg text-slate-600">
              Open the display in the browser of any TV. For each doctor it shows the token being called with the patient’s name, the next
              three tokens and how many people are waiting. It updates by itself every few seconds.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_540px]">
            <TvDisplay />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 py-24 md:py-[120px]">
          <SectionHeading className="mb-14 max-w-[820px]" eyebrow="How it works" title="From the front door to the doctor." lead="Four steps, one list." />
          <ol className="grid border-y border-border/70 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3.5 border-border/70 px-7 py-8 sm:border-l">
                <span aria-hidden="true" className="font-display text-[32px] leading-none font-bold text-primary tabular-nums">{i + 1}</span>
                <h3 className="font-display text-[19px] font-semibold text-navy">{s.title}</h3>
                <p className="text-[15px] text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-grid-dark">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-24 md:py-[120px]">
          <SectionHeading
            className="min-w-0 flex-[1_1_340px]"
            eyebrow="For reception"
            title="Built for the messy parts of the day."
            lead="Late arrivals, urgent cases and doctors running behind."
            dark
          />
          <ul className="grid min-w-0 flex-[1_1_600px] gap-x-10 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex gap-[18px] border-t border-white/15 py-7">
                <span className="inline-flex shrink-0 text-mint-on-dark">
                  <Icon name={f.icon} size={26} />
                </span>
                <div>
                  <h3 className="mb-1.5 text-[17px] font-semibold text-white">{f.title}</h3>
                  <p className="text-[15px] text-navy-soft">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border px-6 py-24 md:py-[120px]">
          <SectionHeading className="mb-10 max-w-[820px]" eyebrow="Paper or screen" title="What changes at the front desk." />
          <p className="mb-3 text-sm text-muted md:hidden">Swipe the table to see every column.</p>
          <div className="relative overflow-x-auto rounded-3xl border border-border bg-white" tabIndex={0} role="region" aria-label="Paper tokens compared with a live queue">
            <table className="w-full min-w-[620px] text-left text-[15px]">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Situation</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Paper tokens</th>
                  <th scope="col" className="px-6 py-4 font-semibold">AarogyaBuddy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-slate-600">
                {COMPARE.map((c) => (
                  <tr key={c.need}>
                    <th scope="row" className="px-6 py-4 font-semibold text-navy">{c.need}</th>
                    <td className="px-6 py-4">{c.paper}</td>
                    <td className="px-6 py-4">{c.app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-[760px] text-lg text-slate-600">
            <RichText text="Software is only half of it. Read [five ways to shorten your waiting room](/blog/shorten-clinic-waiting-room) and [what patients want to see on a queue screen](/blog/live-queue-screens)." />
          </p>
        </div>
      </section>

      <FaqSection items={FAQ} />
    </>
  );
}
