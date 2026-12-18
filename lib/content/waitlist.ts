/**
 * Founding-clinic offer shown on /waitlist.
 * Every [bracketed] value is a placeholder until the business confirms the real offer.
 */
export const OFFER = {
  headline: '[3 months free]',
  discount: '[20% off]',
  lockMonths: '[12 months]',
  spotsTaken: 68,
  spotsTotal: 100,
  closes: '[31 Jan 2027]',
  waiting: '[240]+ clinics',
  passNumber: '[069]',
} as const;

export const PERKS = [
  { icon: 'headset', text: 'Priority onboarding with our team' },
  { icon: 'download', text: 'Free import of your current records' },
  { icon: 'lock', text: `Founding price locked for ${OFFER.lockMonths}` },
  { icon: 'chat', text: 'Your say in what we build next' },
] as const;

export const WAITLIST_STEPS = [
  { title: 'Join the list', text: 'Tell us about your clinic. Your founding offer is reserved straight away.', tint: 'bg-mint-pale' },
  { title: 'Get your invite', text: 'We open in batches, in list order. You’ll get an email and a WhatsApp message.', tint: 'bg-sun-soft' },
  { title: 'Go live with help', text: 'Our team sets you up and imports your records, then the offer starts.', tint: 'bg-[#eef3f8]' },
] as const;

export const WAITLIST_FAQS = [
  { q: 'Do I pay anything now?', a: 'No. Joining is free, and you can leave the list at any time.' },
  { q: 'When does the offer start?', a: 'On the day your clinic goes live, not the day you join.' },
  { q: 'What if the spots run out?', a: 'You stay on the list and still get early access, at the standard price.' },
] as const;
