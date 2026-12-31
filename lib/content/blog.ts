/**
 * Blog articles, written as typed blocks so the post page can lay out tips, checklists and charts consistently.
 * These are launch drafts by the AarogyaBuddy team; review before publishing (the GST guide especially).
 */

export const CATEGORIES = ['Clinic operations', 'Patient experience', 'Billing & GST', 'Data & privacy', 'Product updates'] as const;
export type Category = (typeof CATEGORIES)[number];

export type CoverKind = 'wait' | 'queue' | 'remind' | 'bill' | 'privacy' | 'digital' | 'product';

export type Block =
  /** `[link text](/path)` in the text becomes a link. */
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'tip'; title: string; text: string }
  | { type: 'checklist'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'note'; text: string }
  | { type: 'bars'; caption: string; parts: { label: string; value: number }[] };

export interface Post {
  slug: string;
  title: string;
  /** Shown on the cards and under the title. */
  excerpt: string;
  /** For search results, about 150 characters. Falls back to the excerpt. */
  description?: string;
  category: Category;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  cover: CoverKind;
  featured?: boolean;
  tags: Category[];
  body: Block[];
}

const POSTS_DATA: Post[] = [
  {
    slug: 'shorten-clinic-waiting-room',
    title: 'Five ways to shorten your clinic’s waiting room',
    excerpt:
      'Long waits frustrate patients and tire your front desk. Here are five changes small clinics can make this week, from staggered bookings to a live queue screen.',
    category: 'Clinic operations',
    date: '2026-12-12',
    cover: 'wait',
    featured: true,
    tags: ['Clinic operations', 'Patient experience'],
    body: [
      {
        type: 'p',
        text: 'A full waiting room can look like a busy, successful clinic. To patients it feels like a long morning, and to your front desk it means constant questions. The good news: most of the wait comes from a few fixable habits.',
      },
      {
        type: 'bars',
        caption: 'Where a typical 40-minute wait goes (illustrative)',
        parts: [
          { label: 'Overbooked slots', value: 30 },
          { label: 'Desk check-in', value: 25 },
          { label: 'Finding records', value: 25 },
          { label: 'Walk-ins', value: 20 },
        ],
      },
      { type: 'h2', id: 'measure', text: 'Measure your real wait first' },
      {
        type: 'p',
        text: 'Before changing anything, find out how long patients actually wait. For one week, note the check-in time and the time each patient walks into the consult room. Most clinics are surprised: the average is often fine, but a few peak hours push waits past 45 minutes.',
      },
      { type: 'p', text: 'Those peaks are where small changes make the biggest difference.' },
      { type: 'h2', id: 'stagger', text: 'Stagger bookings by visit type' },
      {
        type: 'p',
        text: 'A follow-up takes five minutes; a new patient with old reports can take twenty. Booking both into identical 10-minute slots is what builds the queue. Give each visit type its own slot length, and keep one or two buffer slots each session for walk-ins and emergencies.',
      },
      {
        type: 'tip',
        title: 'Quick win',
        text: 'Block the first 15 minutes after lunch as a buffer. It absorbs the morning’s overrun before the afternoon starts.',
      },
      { type: 'h2', id: 'check-in', text: 'Check patients in before they arrive' },
      {
        type: 'p',
        text: 'Collecting name, age, contact number and the reason for the visit at the desk takes two to three minutes per patient. Ask returning patients to confirm details in an [appointment reminder](/blog/appointment-reminders-no-shows) the day before, so arrival is a single tap for your receptionist.',
      },
      {
        type: 'checklist',
        items: [
          'Send a reminder with the time and token the evening before',
          'Let patients confirm or reschedule in one tap',
          'Pre-fill returning patients’ details from their last visit',
        ],
      },
      { type: 'h2', id: 'show-queue', text: 'Show the queue, not just the wait' },
      {
        type: 'p',
        text: 'Uncertainty makes waiting feel longer. A [live queue screen](/blog/live-queue-screens) with the token now being served, the room and who’s next lets patients step out for tea without fear of missing their turn, and stops the front desk being asked “how much longer?” every few minutes.',
      },
      { type: 'quote', text: 'Uncertainty makes waiting feel longer. Let patients see the line moving.' },
      { type: 'h2', id: 'notes', text: 'Keep consult notes in one place' },
      {
        type: 'p',
        text: 'Every minute a doctor spends looking for last month’s prescription or a lab report is a minute added to everyone behind. When history, vitals and past prescriptions open from [digital patient records](/blog/paper-registers-to-digital-records), consults stay on time.',
      },
      { type: 'h2', id: 'start', text: 'Start with one change' },
      {
        type: 'p',
        text: 'You don’t need all five at once. Pick the one that matches your biggest peak, try it for two weeks, and measure again. Small, steady changes are what keep a waiting room calm.',
      },
    ],
  },
  {
    slug: 'live-queue-screens',
    title: 'Live queue screens: what patients actually want to see',
    excerpt: 'Token number, room and who’s next. Why less information on the screen works better.',
    description:
      'What to show on a clinic queue screen: the token now serving, the room or doctor and who’s next. Plus what to leave off, and where to mount it.',
    category: 'Patient experience',
    date: '2026-12-08',
    cover: 'queue',
    tags: ['Patient experience'],
    body: [
      {
        type: 'p',
        text: 'A queue screen has one job: answer “when is it my turn?” from across the room. Every extra line of text makes that answer harder to find.',
      },
      { type: 'h2', id: 'three-things', text: 'Show three things, large' },
      {
        type: 'p',
        text: 'The token being served now, the room or doctor, and the next two tokens. That is enough for patients to plan a short walk or a phone call without worrying, and it is one of the simplest ways to [shorten the wait in your clinic](/blog/shorten-clinic-waiting-room).',
      },
      {
        type: 'checklist',
        items: ['Token now serving, as large as the screen allows', 'Room or doctor name', 'The next one or two tokens'],
      },
      { type: 'h2', id: 'leave-off', text: 'What to leave off' },
      {
        type: 'p',
        text: 'Patient names, ages and reasons for the visit never belong on a shared screen. Neither do estimated times: they are rarely right, and a missed estimate creates more questions than no estimate at all.',
      },
      { type: 'tip', title: 'Privacy first', text: 'Use tokens, not names. A token protects privacy and is easier to read from a distance.' },
      { type: 'h2', id: 'placement', text: 'Where to put it' },
      {
        type: 'p',
        text: 'Mount the screen where it can be seen from every seat and from the doorway. If you have two waiting areas, a second inexpensive TV showing the same page works well.',
      },
    ],
  },
  {
    slug: 'appointment-reminders-no-shows',
    title: 'Cut no-shows with simple appointment reminders',
    excerpt: 'When to send them, what to say, and why a one-tap reschedule matters.',
    description:
      'Reduce missed appointments at your clinic: when to send reminders, what to write in them, and how a one-tap reschedule helps you refill the slot.',
    category: 'Patient experience',
    date: '2026-12-02',
    cover: 'remind',
    tags: ['Patient experience', 'Clinic operations'],
    body: [
      {
        type: 'p',
        text: 'Most missed appointments are not deliberate. Patients forget, or something comes up and calling the clinic to cancel feels like effort. A good reminder solves both.',
      },
      { type: 'h2', id: 'timing', text: 'Send it the evening before' },
      {
        type: 'p',
        text: 'A reminder around 6 PM the day before gives patients time to arrange travel or a day off, and is close enough to stay top of mind. For early-morning slots, a second short reminder two hours before helps.',
      },
      { type: 'h2', id: 'wording', text: 'Keep the message short' },
      {
        type: 'p',
        text: 'Doctor, date, time, token and the clinic’s address with a map link. Nothing else. Long messages get skimmed, and the important line gets missed.',
      },
      { type: 'quote', text: 'Make cancelling easy, and patients will tell you instead of simply not coming.' },
      { type: 'h2', id: 'reschedule', text: 'Offer a one-tap reschedule' },
      {
        type: 'p',
        text: 'When rescheduling is a single tap, patients use it. You get the slot back in time to offer it to a walk-in or someone on the waiting list, which also helps [keep the waiting room moving](/blog/shorten-clinic-waiting-room).',
      },
      {
        type: 'checklist',
        items: ['Doctor, date, time and token', 'Address with a map link', 'Confirm and reschedule buttons', 'Your clinic’s phone number'],
      },
    ],
  },
  {
    slug: 'whats-new-december-2026',
    title: 'What’s new in AarogyaBuddy: December 2026',
    excerpt: 'Faster check-in, printable prescriptions and a refreshed queue display.',
    description:
      'New in AarogyaBuddy for December 2026: two-tap check-in for returning patients, prescriptions on your letterhead and a clearer waiting-room display.',
    category: 'Product updates',
    date: '2026-12-01',
    cover: 'product',
    tags: ['Product updates'],
    body: [
      { type: 'p', text: 'Here is what changed this month, based on feedback from the clinics using AarogyaBuddy every day.' },
      { type: 'h2', id: 'check-in', text: 'Faster check-in' },
      {
        type: 'p',
        text: 'Returning patients can now be checked in from the search box in two taps. Their details, last visit and pending follow-ups appear as soon as the token is created.',
      },
      { type: 'h2', id: 'prescriptions', text: 'Printable prescriptions' },
      {
        type: 'p',
        text: 'Prescriptions print on your clinic letterhead with the doctor’s registration number, and can be shared with the patient as a PDF.',
      },
      { type: 'h2', id: 'queue', text: 'A refreshed queue display' },
      {
        type: 'p',
        text: 'The waiting-room display has larger tokens, a calmer colour scheme and a gentle chime when the token changes. See [what patients want from a queue screen](/blog/live-queue-screens).',
      },
      { type: 'note', text: 'Product updates are drafts until the features ship. Release dates may change.' },
    ],
  },
  {
    slug: 'gst-on-clinic-services',
    title: 'GST on clinic services: a plain-English guide',
    excerpt: 'Which services are usually exempt, when GST can apply and what to check with your accountant.',
    description:
      'Is GST charged on clinic services in India? See which healthcare services are usually exempt, where GST can apply and what to show on your invoices.',
    category: 'Billing & GST',
    date: '2026-11-26',
    cover: 'bill',
    tags: ['Billing & GST'],
    body: [
      {
        type: 'note',
        text: 'This guide is general information, not tax advice. GST rules change, so confirm your situation with a chartered accountant.',
      },
      {
        type: 'p',
        text: 'Billing questions come up in almost every clinic we speak to. The short version: most healthcare services are exempt, but not everything a clinic sells is a healthcare service.',
      },
      { type: 'h2', id: 'exempt', text: 'Healthcare services are generally exempt' },
      {
        type: 'p',
        text: 'Diagnosis, treatment and care provided by a clinical establishment or an authorised medical practitioner are generally exempt from GST. Consultations, procedures and in-patient care usually fall here.',
      },
      { type: 'h2', id: 'taxable', text: 'Where GST can apply' },
      {
        type: 'p',
        text: 'Cosmetic procedures that are not medically needed, medicines and products sold over the counter, and some non-medical services such as certain room or food charges can attract GST.',
      },
      {
        type: 'checklist',
        items: [
          'Separate exempt and taxable items on the invoice',
          'Show the GST rate and amount for each taxable item',
          'Keep your GSTIN on invoices if you are registered',
        ],
      },
      {
        type: 'tip',
        title: 'Ask your accountant',
        text: 'Whether you need to register depends on your taxable turnover and what you sell. Your CA can confirm this in one conversation.',
      },
    ],
  },
  {
    slug: 'patient-records-safety-checklist',
    title: 'Keeping patient records safe: a checklist for small clinics',
    excerpt: 'Practical steps, from staff logins to backups, that protect your patients’ data.',
    description:
      'A patient data safety checklist for small clinics: separate staff logins, role-based access, secure devices, and backups you have actually tested.',
    category: 'Data & privacy',
    date: '2026-11-19',
    cover: 'privacy',
    tags: ['Data & privacy', 'Clinic operations'],
    body: [
      {
        type: 'p',
        text: 'Patients trust you with some of the most personal information they have. Protecting it doesn’t need an IT team, just a few habits applied every day.',
      },
      { type: 'h2', id: 'logins', text: 'Give everyone their own login' },
      {
        type: 'p',
        text: 'Shared passwords make it impossible to know who changed a record. Individual logins, with access limited to what each role needs, fix that.',
      },
      {
        type: 'checklist',
        items: [
          'One login per person, never shared',
          'Receptionists see bookings, not clinical notes',
          'Remove access the day someone leaves',
          'Lock screens when you step away',
        ],
      },
      { type: 'h2', id: 'devices', text: 'Look after your devices' },
      {
        type: 'p',
        text: 'Keep phones and computers updated, use a screen lock, and avoid saving patient files to personal devices or chat apps. Still on paper? Here is how to [move to digital records](/blog/paper-registers-to-digital-records) in stages.',
      },
      { type: 'h2', id: 'backups', text: 'Back up, and test the backup' },
      {
        type: 'p',
        text: 'A backup you have never restored is a hope, not a plan. Check every few months that you can actually get your records back.',
      },
      { type: 'quote', text: 'Good privacy is mostly good habits, repeated every day.' },
    ],
  },
  {
    slug: 'paper-registers-to-digital-records',
    title: 'Moving from paper registers to digital records',
    excerpt: 'A step-by-step plan to switch without disrupting a single day of OPD.',
    description:
      'How to move your clinic from paper registers to digital patient records in stages: new patients first, then returning ones, without disrupting OPD.',
    category: 'Clinic operations',
    date: '2026-11-12',
    cover: 'digital',
    tags: ['Clinic operations'],
    body: [
      {
        type: 'p',
        text: 'Switching from paper feels like a big project, so many clinics keep putting it off. Done in stages, it can happen without a single disrupted OPD day.',
      },
      { type: 'h2', id: 'new-first', text: 'Start with new patients only' },
      {
        type: 'p',
        text: 'For the first two weeks, register only new patients digitally. Your team learns the system on simple cases while the paper register keeps working for everyone else.',
      },
      { type: 'h2', id: 'returning', text: 'Add returning patients as they visit' },
      {
        type: 'p',
        text: 'When a returning patient comes in, create their record then, with their last prescription and key history. Within a few months, most active patients are digital. Set up logins and backups early with our [patient records safety checklist](/blog/patient-records-safety-checklist).',
      },
      {
        type: 'tip',
        title: 'Don’t back-fill everything',
        text: 'Copying years of old registers is slow and rarely needed. Scan the old registers and keep them for reference instead.',
      },
      { type: 'h2', id: 'retire', text: 'Retire the register' },
      {
        type: 'checklist',
        items: ['Pick a date to stop new paper entries', 'Scan old registers and store them safely', 'Ask the team what still feels slow, and fix it'],
      },
    ],
  },
];

const WORDS_PER_MINUTE = 200;

function blockText(b: Block): string {
  switch (b.type) {
    case 'checklist':
      return b.items.join(' ');
    case 'bars':
      return b.caption;
    case 'tip':
      return `${b.title} ${b.text}`;
    default:
      return b.text;
  }
}

/** Drops the address from `[link text](/path)`, so only words people read are counted. */
const withoutLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

export const wordCount = (post: Post) => withoutLinks([post.title, post.excerpt, ...post.body.map(blockText)].join(' ')).split(/\s+/).length;

/** Reading time from the article's own words, rounded up, at least 1 minute. */
export const readMinutes = (post: Post) => Math.max(1, Math.ceil(wordCount(post) / WORDS_PER_MINUTE));

/** Newest first. */
export const POSTS: Post[] = [...POSTS_DATA].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export function relatedPosts(post: Post, count = 3) {
  const others = POSTS.filter((p) => p.slug !== post.slug);
  const shared = (p: Post) => p.tags.filter((t) => post.tags.includes(t)).length + (p.category === post.category ? 2 : 0);
  return [...others].sort((a, b) => shared(b) - shared(a) || b.date.localeCompare(a.date)).slice(0, count);
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const tocOf = (post: Post) => post.body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2');
