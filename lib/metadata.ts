import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from './site';

/** No dedicated social image exists yet; the 512px app icon stands in. */
const OG_IMAGE = { url: '/icon-512.png', width: 512, height: 512, alt: SITE_NAME };

/** Per-page metadata: the Angular route title, plus canonical, Open Graph and Twitter tags for that path. */
export function pageMetadata(title: string, path: string, description = SITE_DESCRIPTION): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary', title, description, images: [OG_IMAGE.url] },
  };
}
