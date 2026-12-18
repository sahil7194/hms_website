/**
 * The AarogyaBuddy mark, traced from the brand kit's icon PNGs (1024 × 1024 artboard; matches 99.8% of their pixels).
 * Shared with app/icon generation and the 3D hero, so the mark is drawn the same everywhere.
 */
export const LOGO_MARK = {
  /** The "A": flat top, straight legs, counter apex hidden under the cross. */
  body: 'M458 231H588L823 800H663L527 459L390 800H224Z',
  /** Rounded medical cross in the head of the A. */
  cross:
    'M511 311h26a8 8 0 0 1 8 8v50h51a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8h-51v50a8 8 0 0 1-8 8h-26a8 8 0 0 1-8-8v-50h-51a8 8 0 0 1-8-8v-28a8 8 0 0 1 8-8h51v-50a8 8 0 0 1 8-8Z',
  /** The arc across the legs, drawn as a 54-unit butt-capped stroke. */
  arc: 'M184.5 659C276.5 479 731.5 479 823.5 659',
  arcWidth: 54,
  /** Tight box around the whole mark, arc ends included. */
  viewBox: '156 229 696 573',
} as const;

/**
 * AarogyaBuddy logo: the brand-kit mark plus the wordmark.
 * `tone="dark"` is for navy backgrounds (white A, teal cross, as in the kit's dark-background logo).
 * `wordmark={false}` draws the mark alone.
 */
interface LogoProps {
  tone?: 'light' | 'dark';
  size?: number;
  wordmark?: boolean;
}

export function Logo({ tone = 'light', size = 32, wordmark = true }: LogoProps) {
  const c =
    tone === 'dark'
      ? { body: 'fill-white', cross: 'fill-primary' }
      : { body: 'fill-navy', cross: 'fill-white' };

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox={LOGO_MARK.viewBox} width={Math.round(size * 1.215)} height={size} aria-hidden="true" className="shrink-0">
        <path d={LOGO_MARK.body} className={c.body} />
        <path d={LOGO_MARK.cross} className={c.cross} />
        <path d={LOGO_MARK.arc} fill="none" className="stroke-primary" strokeWidth={LOGO_MARK.arcWidth} />
      </svg>
      {wordmark && (
        <span className="font-display font-bold tracking-[-0.01em]" style={{ fontSize: `${size * 0.66}px` }}>
          <span className={tone === 'dark' ? 'text-white' : 'text-navy'}>Aarogya</span>
          <span className="text-brand-light">Buddy</span>
        </span>
      )}
    </span>
  );
}
