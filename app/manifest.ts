import type { MetadataRoute } from 'next';
import { SITE_NAME, THEME_COLOR } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
    theme_color: THEME_COLOR,
    background_color: '#F7FAFC',
    display: 'standalone',
    start_url: '/',
  };
}
