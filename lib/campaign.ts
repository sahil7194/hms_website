/** Remembers which campaign link brought a visitor, so a contact message can say so. */

export const CAMPAIGN_COOKIE = 'ab_campaign';

/** Lasts until the browser closes; only the server can read it. */
export const CAMPAIGN_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
} as const;

export interface CampaignVisit {
  /** Set by a short link (/c/<slug>). A full link has only its tags. */
  slug?: string;
  source?: string;
  medium?: string;
  campaign?: string;
}

const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 60) || undefined : undefined);

export function readVisit(cookie: string | undefined): CampaignVisit {
  if (!cookie) return {};
  try {
    const v = JSON.parse(cookie) as Record<string, unknown>;
    return { slug: clean(v.slug), source: clean(v.source), medium: clean(v.medium), campaign: clean(v.campaign) };
  } catch {
    return {}; // visitors can edit cookies
  }
}

export function visitFromTags(params: URLSearchParams): CampaignVisit {
  return { source: clean(params.get('utm_source')), medium: clean(params.get('utm_medium')), campaign: clean(params.get('utm_campaign')) };
}

/** The same tags, whether or not the slug is known. */
export const sameTags = (a: CampaignVisit, b: CampaignVisit) => a.source === b.source && a.medium === b.medium && a.campaign === b.campaign;

/** Search engines and the link previews of chat apps: they open links nobody clicked. */
const ROBOT = /bot\b|crawl|spider|preview|facebookexternalhit|facebookcatalog|whatsapp\/|slurp|headless|curl\/|wget\/|python-|monitor/i;
export const isRobot = (userAgent: string | null) => !userAgent || ROBOT.test(userAgent);
