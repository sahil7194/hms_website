/** Site-wide constants and environment-derived URLs. */

export const SITE_NAME = 'AarogyaBuddy';
export const SITE_DESCRIPTION =
  'AarogyaBuddy – one connected platform to manage patient records, appointments, doctors and everyday healthcare operations.';
/** The one public contact address, for every purpose: enquiries, support and privacy requests. */
export const CONTACT_EMAIL = 'info@arogyabuddy.in';
export const THEME_COLOR = '#173B57';

/**
 * Public origin of this marketing site, used for canonical URLs, the sitemap and Open Graph.
 * Fixed on purpose: a host setting once pointed it at the app (app.arogyabuddy.in), which broke the sitemap in Google.
 */
export const SITE_URL = 'https://www.arogyabuddy.in';

/** The AarogyaBuddy app (a separate deployment). Used when no NEXT_PUBLIC_APP_URL is set at build time. */
const DEFAULT_APP_URL = 'https://app.arogyabuddy.in';

/**
 * Where the header's "Sign in" button goes: NEXT_PUBLIC_SIGN_IN_URL when set,
 * otherwise ${NEXT_PUBLIC_APP_URL}/login, otherwise the live app's login page.
 * NEXT_PUBLIC_ values are baked in at build time, so they must be set on the host that builds the site.
 */
export const SIGN_IN_URL =
  process.env.NEXT_PUBLIC_SIGN_IN_URL?.trim() ||
  `${(process.env.NEXT_PUBLIC_APP_URL?.trim() || DEFAULT_APP_URL).replace(/\/+$/, '')}/login`;

export const NAV_LINKS = [
  { href: '/', label: 'Home', updated: '2026-12-30' },
  { href: '/about', label: 'About us', updated: '2026-12-30' },
  { href: '/pricing', label: 'Pricing', updated: '2026-12-30' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact us', updated: '2026-12-30' },
] as const;

export interface SitePage {
  href: string;
  label: string;
  description: string;
  /** For sitemap.xml: the day the page's content last really changed, yyyy-mm-dd. Google stops trusting dates that move for nothing. */
  updated?: string;
  /** Left out of sitemap.xml, but still listed for visitors on /site-map. */
  hideFromSearchSitemap?: boolean;
}

/** Every public page, for sitemap.xml and the /site-map page. Blog articles are added from lib/content/blog. */
export const SITE_PAGES: SitePage[] = [
  { href: '/', label: 'Home', description: 'One connected platform for clinics and hospitals.', updated: '2026-12-30' },
  { href: '/pricing', label: 'Pricing', description: 'Plans and a price calculator for your team size.', updated: '2026-12-30' },
  { href: '/clinic-queue-management-software', label: 'Clinic queue management', description: 'Tokens, a live queue and a waiting-room TV display.', updated: '2026-12-31' },
  { href: '/clinic-software-price-india', label: 'Clinic software prices in India', description: 'What vendors publish, and what the total really includes.', updated: '2026-12-31' },
  { href: '/about', label: 'About us', description: 'Who we are and why we build AarogyaBuddy.', updated: '2026-12-30' },
  // Back in the sitemap once the offer in lib/content/waitlist.ts is final.
  { href: '/waitlist', label: 'Join the waitlist', description: 'Reserve the founding clinic offer before launch.', hideFromSearchSitemap: true },
  { href: '/blog', label: 'Blog', description: 'Guides on clinic operations, patients, billing and data safety.' },
  { href: '/contact', label: 'Contact us', description: 'Book a demo or ask us a question.', updated: '2026-12-30' },
  { href: '/privacy', label: 'Privacy policy', description: 'How we collect, use and protect data.', updated: '2026-12-30' },
  { href: '/site-map', label: 'Sitemap', description: 'Every page on this site.', hideFromSearchSitemap: true },
];
