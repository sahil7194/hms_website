import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from './site';

/** Social preview: the brand kit's horizontal logo (with slogan) centred on white, 1200 × 630. */
const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: `${SITE_NAME} — Your Complete Healthcare Partner.` };

/** Per-page metadata: the Angular route title, plus canonical, Open Graph and Twitter tags for that path. */
export function pageMetadata(title: string, path: string, description = SITE_DESCRIPTION): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
