/** Site-wide constants and environment-derived URLs. */

export const SITE_NAME = 'AarogyaBuddy';
export const SITE_DESCRIPTION =
  'AarogyaBuddy – one connected platform to manage patient records, appointments, doctors and everyday healthcare operations.';
export const THEME_COLOR = '#173B57';

/** Public origin of this marketing site, used for canonical URLs, the sitemap and Open Graph. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

/**
 * Where the header's "Sign in" button goes: NEXT_PUBLIC_SIGN_IN_URL when set,
 * otherwise ${NEXT_PUBLIC_APP_URL}/login (the AarogyaBuddy app is a separate deployment).
 */
export const SIGN_IN_URL =
  process.env.NEXT_PUBLIC_SIGN_IN_URL?.trim() || `${(process.env.NEXT_PUBLIC_APP_URL || '').replace(/\/+$/, '')}/login`;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About us' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact us' },
] as const;

/** Every public route, for the sitemap. */
export const ROUTES = ['/', '/about', '/pricing', '/waitlist', '/contact', '/privacy'] as const;
