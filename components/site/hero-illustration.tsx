import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** unDraw's default accent, swapped for the brand teal. */
const UNDRAW_ACCENT = /#6c63ff/gi;
const BRAND_TEAL = '#087f8c';

const fileFor = (name: string) => path.join(process.cwd(), 'public', 'illustrations', `${name}.svg`);

/** Whether public/illustrations/<name>.svg is present (read at build time). */
export const hasIllustration = (name: string) => existsSync(fileFor(name));

/**
 * A decorative unDraw illustration (public/illustrations/<name>.svg, unDraw licence: free for commercial use, no attribution),
 * recoloured to the brand at build time and inlined as an <img> data URI, so it never runs as markup.
 * Renders nothing when the file is missing.
 */
export function HeroIllustration({ name, className }: { name: string; className?: string }) {
  if (!hasIllustration(name)) return null;
  const svg = readFileSync(fileFor(name), 'utf8').replace(UNDRAW_ACCENT, BRAND_TEAL);
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  // eslint-disable-next-line @next/next/no-img-element -- inline data URI; next/image adds nothing here
  return <img src={src} alt="" aria-hidden="true" decoding="async" className={className} />;
}
