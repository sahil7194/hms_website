import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/content/blog';
import { SITE_PAGES, SITE_URL } from '@/lib/site';

/** /sitemap.xml, website pages only (Google rejects addresses of another host, such as the app's): every public page plus each blog article, with the article's date as its last change. */
export default function sitemap(): MetadataRoute.Sitemap {
  const newestPost = POSTS[0]?.date;

  const pages: MetadataRoute.Sitemap = SITE_PAGES.map((p) => ({
    url: `${SITE_URL}${p.href === '/' ? '' : p.href}`,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
    // The blog index changes whenever an article is published.
    ...(p.href === '/blog' && newestPost ? { lastModified: newestPost } : {}),
  }));

  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.date,
    changeFrequency: 'yearly',
    priority: p.featured ? 0.7 : 0.6,
  }));

  return [...pages, ...posts];
}
