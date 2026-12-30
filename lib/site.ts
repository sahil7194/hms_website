/** Site-wide constants and environment-derived URLs. */

export const SITE_NAME = 'AarogyaBuddy';
export const SITE_DESCRIPTION =
  'AarogyaBuddy – one connected platform to manage patient records, appointments, doctors and everyday healthcare operations.';
/** The one public contact address, for every purpose: enquiries, support and privacy requests. */
export const CONTACT_EMAIL = 'info@arogyabuddy.in';
export const THEME_COLOR = '#173B57';

/**
 * Public origin of this marketing site, used for canonical URLs, the sitemap and Open Graph.
 * This is the www site, not the app at app.arogyabuddy.in, which has no sitemap.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://www.arogyabuddy.in').replace(/\/+$/, '');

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
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About us' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact us' },
] as const;

export interface SitePage {
  href: string;
  label: string;
  description: string;
  /** For sitemap.xml: how often the page changes, and its weight relative to other pages (0–1). */
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

/** Every public page, for sitemap.xml and the /site-map page. Blog articles are added from lib/content/blog. */
export const SITE_PAGES: SitePage[] = [
  { href: '/', label: 'Home', description: 'One connected platform for clinics and hospitals.', changeFrequency: 'weekly', priority: 1 },
  { href: '/pricing', label: 'Pricing', description: 'Plans and a price calculator for your team size.', changeFrequency: 'monthly', priority: 0.9 },
  { href: '/about', label: 'About us', description: 'Who we are and why we build AarogyaBuddy.', changeFrequency: 'monthly', priority: 0.7 },
  { href: '/waitlist', label: 'Join the waitlist', description: 'Reserve the founding clinic offer before launch.', changeFrequency: 'weekly', priority: 0.8 },
  { href: '/blog', label: 'Blog', description: 'Guides on clinic operations, patients, billing and data safety.', changeFrequency: 'weekly', priority: 0.8 },
  { href: '/contact', label: 'Contact us', description: 'Book a demo or ask us a question.', changeFrequency: 'monthly', priority: 0.8 },
  { href: '/privacy', label: 'Privacy policy', description: 'How we collect, use and protect data.', changeFrequency: 'yearly', priority: 0.3 },
  { href: '/site-map', label: 'Sitemap', description: 'Every page on this site.', changeFrequency: 'monthly', priority: 0.2 },
];
