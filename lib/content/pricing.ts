import type { IconName } from '@/components/icon';

export interface Plan {
  id: 'starter' | 'clinic' | 'hospital';
  icon: IconName;
  name: string;
  lead: string;
  /** ₹ per month: flat for Starter, per user for the others. */
  rate: number;
  perUser: boolean;
  rule: string;
  /** Smallest number of users this plan is for. */
  minUsers: number;
  features: string[];
}

/** Every login (doctor, receptionist, nurse, admin) counts as one user; the plan follows the user count. */
export const PLANS: Plan[] = [
  {
    id: 'starter',
    icon: 'doctors',
    name: 'Starter',
    lead: 'For a single doctor running their own practice.',
    rate: 499,
    perUser: false,
    rule: '1 doctor',
    minUsers: 1,
    features: ['Patient registration & profiles', 'Appointment scheduling', 'Consultations & prescriptions', 'Digital medical records'],
  },
  {
    id: 'clinic',
    icon: 'users',
    name: 'Clinic',
    lead: 'For clinics with a few doctors and front-desk staff.',
    rate: 449,
    perUser: true,
    rule: 'Minimum 2 doctors',
    minUsers: 2,
    features: ['Everything in Starter', 'Live queue & vitals station', 'Billing & invoices', 'Roles & access permissions'],
  },
  {
    id: 'hospital',
    icon: 'clinics',
    name: 'Hospital',
    lead: 'For hospitals and multi-department facilities.',
    rate: 439,
    perUser: true,
    rule: '5+ doctors',
    minUsers: 5,
    features: ['Everything in Clinic', 'Multiple departments', 'Onboarding & data migration', 'Priority support'],
  },
];

export const MIN_USERS = 1;
export const MAX_USERS = 50;
/** The slider covers small teams in steps of one; past this the −/+ buttons keep counting and the slider rests at "15+". */
export const SLIDER_MAX = 15;
export const DEFAULT_USERS = 3;

export const FAQ = [
  { q: 'Who counts as a user?', a: 'Anyone with their own login — doctors, receptionists, nurses and admins. Patients never count.' },
  { q: 'What if my team grows?', a: 'Add users any time. Your plan moves up automatically at 2 and 5 users, and the per-user price drops.' },
  { q: 'Are taxes included?', a: 'No. Users are responsible for applicable taxes and charges; these are shown before purchase. See also [what clinic software costs in India](/clinic-software-price-india).' },
  {
    q: 'How do refunds and cancellations work?',
    a: 'Refunds, cancellations and renewals follow the commercial terms of your subscription or service agreement.',
  },
  {
    q: 'Is my patients’ data safe?',
    a: 'We use role-based access, secure data transmission, access logs and regular backups. See our [privacy policy](/privacy) for details.',
  },
];

const inr = (n: number) => n.toLocaleString('en-IN');

export const clampUsers = (n: number) => Math.min(MAX_USERS, Math.max(MIN_USERS, Math.round(n) || MIN_USERS));

/** The highest plan whose minimum the user count reaches. */
export const planFor = (users: number) => [...PLANS].reverse().find((p) => users >= p.minUsers)!;

export const totalFor = (users: number) => {
  const p = planFor(users);
  return inr(p.perUser ? p.rate * users : p.rate);
};

export const breakdownFor = (users: number) => {
  const p = planFor(users);
  return p.perUser ? `₹${p.rate} × ${users} users` : `${p.name} · ${p.rule}`;
};

/** Nudge when one more user changes the plan. */
export const hintFor = (users: number) => {
  const next = PLANS.find((p) => p.minUsers === users + 1);
  if (!next) return null;
  return users === 1
    ? `Adding a second doctor moves you to ${next.name} at ₹${next.rate} per user.`
    : `Add 1 more user to move to ${next.name} at ₹${next.rate} per user.`;
};

/** Move the count into the chosen plan's range, keeping it when it already fits. */
export const usersForChoice = (p: Plan, users: number) => {
  const nextMin = PLANS[PLANS.indexOf(p) + 1]?.minUsers ?? MAX_USERS + 1;
  return clampUsers(users >= p.minUsers && users < nextMin ? users : p.minUsers);
};

export const rangeLabel = (p: Plan) => {
  const nextMin = PLANS[PLANS.indexOf(p) + 1]?.minUsers;
  if (p.minUsers === 1 && nextMin === 2) return '1 user';
  return nextMin ? `${p.minUsers}–${nextMin - 1} users` : `${p.minUsers}+ users`;
};
