import type { Metadata } from 'next';
import { keywordsFor } from './keywords';
import { SITE_NAME } from './site';

/** Social preview: the brand kit's horizontal logo (with slogan) centred on white, 1200 × 630. */
const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: `${SITE_NAME} — Your Complete Healthcare Partner.` };

/**
 * Per-page metadata: title, description, keywords (from lib/keywords), canonical, Open Graph and Twitter tags for that path.
 * `ownImage`: the route has its own opengraph-image file, which Next uses only when no picture is set here.
 * Every page needs its own title and description: search results show them, and repeated ones get ignored.
 */
export function pageMetadata(title: string, path: string, description: string, { ownImage = false } = {}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords: keywordsFor(path),
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', url: path, title, description, ...(ownImage ? {} : { images: [OG_IMAGE] }) },
    twitter: { card: 'summary_large_image', title, description, ...(ownImage ? {} : { images: [OG_IMAGE.url] }) },
  };
}
