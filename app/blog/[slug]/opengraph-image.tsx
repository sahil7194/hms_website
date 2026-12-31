import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { getPost, POSTS } from '@/lib/content/blog';

export const alt = 'AarogyaBuddy blog article';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

/** The picture shown when an article is shared: its topic and title beside the brand arcs. Drawn when asked for. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const logo = await readFile(path.join(process.cwd(), 'assets', 'og-logo.png'), 'base64');

  // ImageResponse knows no Tailwind classes or CSS variables, so the brand colours are written out.
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '64px 72px',
          background: '#eef9f7',
          color: '#173b57',
        }}
      >
        <svg width="620" height="620" viewBox="0 0 720 720" style={{ position: 'absolute', top: 150, left: 830 }}>
          <circle cx="360" cy="360" r="300" fill="none" stroke="#d9f2ed" strokeWidth="56" />
          <path d="M60 360a300 300 0 0 1 300-300" fill="none" stroke="#087f8c" strokeWidth="56" strokeLinecap="round" />
          <circle cx="360" cy="360" r="190" fill="none" stroke="#19a99a" strokeWidth="36" />
        </svg>
        <svg width="48" height="48" viewBox="0 0 24 24" style={{ position: 'absolute', top: 72, left: 1080 }}>
          <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#f4b942" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: 840 }}>
          <div style={{ display: 'flex', padding: '10px 24px', borderRadius: 999, background: '#087f8c', color: '#ffffff', fontSize: 28 }}>
            {post.category}
          </div>
          <div style={{ display: 'flex', marginTop: 32, fontSize: 68, lineHeight: 1.12, letterSpacing: '-0.03em' }}>{post.title}</div>
        </div>
        <img src={`data:image/png;base64,${logo}`} alt="" height={104} style={{ marginLeft: -16 }} />
      </div>
    ),
    size,
  );
}
