/**
 * AarogyaBuddy logo: the mark (from the brand kit's vector master) plus the wordmark.
 * `tone="dark"` is for navy backgrounds. `wordmark={false}` draws the mark alone.
 */
interface LogoProps {
  tone?: 'light' | 'dark';
  size?: number;
  wordmark?: boolean;
}

export function Logo({ tone = 'light', size = 32, wordmark = true }: LogoProps) {
  const c =
    tone === 'dark'
      ? { body: 'fill-white', cross: 'stroke-navy', swoosh: 'stroke-brand-light' }
      : { body: 'fill-navy', cross: 'stroke-white', swoosh: 'stroke-primary' };

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 -10 500 440" width={size * 1.12} height={size} aria-hidden="true" className="shrink-0">
        <path d="M20 390 L190 28 Q204 0 232 0 L278 0 Q304 0 316 29 L474 390 L370 390 L250 116 L132 390 Z" className={c.body} />
        <path d="M251 78 v92 M205 124 h92" className={c.cross} strokeWidth="30" strokeLinecap="round" />
        <path d="M12 300 C120 455 345 422 474 260" fill="none" className={c.swoosh} strokeWidth="34" strokeLinecap="round" />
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
