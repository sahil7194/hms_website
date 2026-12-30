import { type NextRequest, NextResponse } from 'next/server';
import { CAMPAIGN_COOKIE, CAMPAIGN_COOKIE_OPTIONS, readVisit, sameTags, visitFromTags } from '@/lib/campaign';

/** Runs only for links that carry utm_source: remembers the tags for the contact form. */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const visit = visitFromTags(request.nextUrl.searchParams);
  // A short link has just stored the same tags together with its slug: keep that.
  if (visit.source && !sameTags(visit, readVisit(request.cookies.get(CAMPAIGN_COOKIE)?.value))) {
    response.cookies.set(CAMPAIGN_COOKIE, JSON.stringify(visit), CAMPAIGN_COOKIE_OPTIONS);
  }
  return response;
}

export const config = {
  matcher: [{ source: '/((?!_next/|c/).*)', has: [{ type: 'query', key: 'utm_source' }] }],
};
