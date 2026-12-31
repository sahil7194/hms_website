import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/content/blog';
import { SITE_PAGES, SITE_URL } from '@/lib/site';

/**
 * /sitemap.xml: the website pages worth finding in search, plus each blog article, with the day each last changed.
 * Website pages only: Google rejects addresses of another host, such as the app's. It also ignores changefreq and priority.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const newestPost = POSTS[0]?.date;

  const pages = SITE_PAGES.filter((p) => !p.hideFromSearchSitemap).map((p) => ({
    url: `${SITE_URL}${p.href === '/' ? '' : p.href}`,
    // The blog index changes whenever an article is published.
    lastModified: p.href === '/blog' ? newestPost : p.updated,
  }));

  return [...pages, ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date }))];
}
