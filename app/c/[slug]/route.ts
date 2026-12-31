import { type NextRequest, NextResponse } from 'next/server';
import { postToBackend } from '@/lib/backend';
import { CAMPAIGN_COOKIE, campaignCookieOptions, type CampaignVisit, isRobot } from '@/lib/campaign';

interface LinkTarget {
  path: string;
  /** Null when the campaign is paused, not started or over: the page opens without tags. */
  slug: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
}

/** Short campaign links: /c/<slug> counts the visit and opens the campaign's page with its utm tags. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug.toLowerCase();
  const count = request.method === 'GET' && !isRobot(request.headers.get('user-agent'));
  const link = /^[a-z0-9]{2,4}$/.test(slug) ? await postToBackend<LinkTarget>(`/campaigns/${slug}/open?count=${count}`) : null;

  // An unknown slug, or a backend that is down, still gets the visitor to the site.
  const target = link?.data;
  if (!target?.slug) return redirectTo(target?.path ?? '/');

  const tags = new URLSearchParams();
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const) {
    if (target[key]) tags.set(key, target[key]);
  }
  const response = redirectTo(`${target.path}?${tags}`);
  const visit: CampaignVisit = {
    slug: target.slug,
    source: target.utm_source ?? undefined,
    medium: target.utm_medium ?? undefined,
    campaign: target.utm_campaign ?? undefined,
    term: target.utm_term ?? undefined,
    content: target.utm_content ?? undefined,
    landingPage: target.path,
  };
  response.cookies.set(CAMPAIGN_COOKIE, JSON.stringify(visit), campaignCookieOptions(request));
  return response;
}

/** A relative address keeps the visitor on the host they came to, also behind a reverse proxy. */
function redirectTo(location: string) {
  return new NextResponse(null, { status: 307, headers: { Location: location, 'Cache-Control': 'no-store' } });
}
