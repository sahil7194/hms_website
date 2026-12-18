import type { IconName } from '@/components/icon';

/** Static data for the landing page scenes, ported from landing-page.ts. */

export interface Point {
  icon: IconName;
  title: string;
  text: string;
}

/** Seconds between "live" updates in the hero demo (stats tick, the queue token moves on). */
export const DEMO_TICK_MS = 2600;
/** Length of the patient-journey loop; must match the 16s animations in landing.css. */
export const JOURNEY_LOOP_MS = 16000;

export const DEMO_NAV: IconName[] = ['dashboard', 'queue', 'appointments', 'patients', 'consultations', 'billing'];

export const DEMO_ROWS = [
  { initials: 'AR', dept: 'General', time: '10:30', state: 'Checked in', tone: 'bg-primary-soft text-primary-ink', avatar: 'bg-primary-soft' },
  { initials: 'MK', dept: 'Paediatrics', time: '11:00', state: 'Waiting', tone: 'bg-sun-soft text-sun-ink', avatar: 'bg-sun-soft' },
  { initials: 'SP', dept: 'General', time: '11:30', state: 'Booked', tone: 'bg-slate-100 text-navy', avatar: 'bg-slate-100' },
  { initials: 'VN', dept: 'Orthopaedics', time: '12:00', state: 'Booked', tone: 'bg-slate-100 text-navy', avatar: 'bg-slate-100' },
];

/** Illustrative numbers that move so the dashboard feels alive. */
export const demoStats = (tick: number) => [
  { label: 'Appointments', value: 24 + (tick % 6), accent: false, bars: [40, 70, 55, 90] },
  { label: 'In queue', value: 6 - (tick % 4), accent: true, bars: [80, 50, 65, 45] },
  { label: 'Consults done', value: 11 + (tick % 5), accent: false, bars: [30, 50, 75, 100] },
];
export const demoToken = (tick: number) => 12 + (tick % 8);

export const ROTATING_WORDS = ['appointments.', 'patient records.', 'live queue.', 'billing.', 'appointments.'];
export const HERO_TICKS = ['Set up in a day', 'Role-based access', 'Works on any device'];

export const MADE_FOR: { label: string; icon: IconName }[] = [
  { label: 'Single-doctor clinics', icon: 'doctors' },
  { label: 'Polyclinics', icon: 'users' },
  { label: 'Multi-speciality hospitals', icon: 'clinics' },
  { label: 'Nursing homes', icon: 'vitals' },
  { label: 'Diagnostic centres', icon: 'consultations' },
];
/** Two copies side by side so the marquee loops without a gap. */
export const MARQUEE = [...MADE_FOR, ...MADE_FOR];

export const JOURNEY: Point[] = [
  { icon: 'appointments', title: 'Appointment', text: 'Booked online or at the desk; registered once.' },
  { icon: 'tv', title: 'Queue', text: 'A token on the waiting-room screen calls them in.' },
  { icon: 'doctors', title: 'Consult', text: 'History, vitals, notes and ℞ in one view.' },
  { icon: 'payments', title: 'Payment', text: 'Invoice from the visit, paid by card, cash or UPI.' },
];
export const JOURNEY_TAGS = ['Booked · Mon 10:00', 'Token A-12 · Room 2', 'Vitals + ℞ saved', 'Paid · Receipt sent'];

export const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
export const RX = ['Tablet 500 mg · 1-0-1 · 5 days', 'Tablet 10 mg · 0-0-1 · 10 days', 'Syrup · 5 ml · when needed'];
export const INVOICE = [
  { label: 'Consultation', width: 'w-12' },
  { label: 'Lab test', width: 'w-10' },
  { label: 'Medicines', width: 'w-13' },
];
export const STAFF = [
  { initials: 'Dr', role: 'Doctor', access: 'Records', tone: 'bg-primary-soft', delay: '0s' },
  { initials: 'FD', role: 'Front desk', access: 'Bookings', tone: 'bg-sun-soft', delay: '1s' },
  { initials: 'NS', role: 'Nursing', access: 'Vitals', tone: 'bg-slate-100', delay: '2s' },
];
export const RECORDS = [
  { name: 'Blood report', tone: 'bg-primary-soft text-primary', delay: '0s' },
  { name: 'X-ray', tone: 'bg-slate-100 text-navy', delay: '-1.5s' },
  { name: 'Prescription', tone: 'bg-sun-soft text-sun-ink', delay: '-3s' },
  { name: 'Discharge note', tone: 'bg-primary-soft text-primary', delay: '-4.5s' },
];

export const FOR_DOCTORS = [
  { title: 'Your day at a glance.', text: 'Appointments and walk-ins in one list.' },
  { title: 'History on hand.', text: 'Past visits, vitals, reports and prescriptions.' },
  { title: 'Faster consults.', text: 'Notes and prescriptions printed from the visit.' },
];
export const FOR_HOSPITALS = [
  { title: 'Front desk ready.', text: 'Register patients and book in seconds.' },
  { title: 'Doctors & staff.', text: 'Schedules, roles and access in one place.' },
  { title: 'Clear overview.', text: 'Today’s activity across the facility.' },
];

/** From the security measures in the privacy policy. */
export const SECURITY: Point[] = [
  { icon: 'lock', title: 'Password-protected accounts', text: 'Every user signs in with their own account.' },
  { icon: 'roles', title: 'Role-based access', text: 'Staff see only what their role needs.' },
  { icon: 'key', title: 'Secure transmission', text: 'Information is protected in transit.' },
  { icon: 'clock', title: 'Access logs', text: 'Activity is monitored and recorded.' },
  { icon: 'cloudUp', title: 'Regular backups', text: 'Records are backed up on a schedule.' },
  { icon: 'warning', title: 'Incident procedures', text: 'Defined steps to find and respond to issues.' },
];
