/** Remembers which campaign link brought a visitor, so a contact message can say so. */

export const CAMPAIGN_COOKIE = 'ab_campaign';

/**
 * Lasts until the browser closes; only the server can read it. HTTPS-only when the visitor is on HTTPS:
 * browsers drop such a cookie on plain http (a phone opening http://192.168.…, or Safari on localhost).
 */
export const campaignCookieOptions = (request: Request) =>
  ({
    httpOnly: true,
    sameSite: 'lax',
    secure: (request.headers.get('x-forwarded-proto') ?? new URL(request.url).protocol).startsWith('https'),
    path: '/',
  }) as const;

export interface CampaignVisit {
  /** Set by a short link (/c/<slug>). A full link has only its tags. */
  slug?: string;
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  /** The page the link opened: "/pricing". */
  landingPage?: string;
}

const clean = (v: unknown, max = 60) => (typeof v === 'string' ? v.trim().slice(0, max) || undefined : undefined);

export function readVisit(cookie: string | undefined): CampaignVisit {
  if (!cookie) return {};
  try {
    const v = JSON.parse(cookie) as Record<string, unknown>;
    return {
      slug: clean(v.slug),
      source: clean(v.source),
      medium: clean(v.medium),
      campaign: clean(v.campaign),
      term: clean(v.term),
      content: clean(v.content),
      landingPage: clean(v.landingPage, 100),
    };
  } catch {
    return {}; // visitors can edit cookies
  }
}

export function visitFromTags(params: URLSearchParams, landingPage?: string): CampaignVisit {
  return {
    source: clean(params.get('utm_source')),
    medium: clean(params.get('utm_medium')),
    campaign: clean(params.get('utm_campaign')),
    term: clean(params.get('utm_term')),
    content: clean(params.get('utm_content')),
    landingPage: clean(landingPage, 100),
  };
}

/** The same link, whether or not the slug is known. */
export const sameTags = (a: CampaignVisit, b: CampaignVisit) =>
  a.source === b.source && a.medium === b.medium && a.campaign === b.campaign && a.term === b.term && a.content === b.content;

/** The visit as the backend's lead metadata. Undefined when the visitor came without a campaign link. */
export function campaignMetadata(v: CampaignVisit) {
  if (!v.slug && !v.source) return undefined;
  return {
    campaign_slug: v.slug,
    utm_source: v.source,
    utm_medium: v.medium,
    utm_campaign: v.campaign,
    utm_term: v.term,
    utm_content: v.content,
    landing_page: v.landingPage,
  };
}

/** Search engines and the link previews of chat apps: they open links nobody clicked. */
const ROBOT = /bot\b|crawl|spider|preview|facebookexternalhit|facebookcatalog|whatsapp\/|slurp|headless|curl\/|wget\/|python-|monitor/i;
export const isRobot = (userAgent: string | null) => !userAgent || ROBOT.test(userAgent);
