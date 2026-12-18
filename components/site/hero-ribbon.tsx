/**
 * The teal swoosh from the AarogyaBuddy logo, enlarged as a hero decoration.
 * Place inside a `relative overflow-hidden` section.
 */
export function HeroRibbon({ animated = false, className = '' }: { animated?: boolean; className?: string }) {
  return (
    <div className={`pointer-events-none absolute -top-24 -right-36 hidden md:block ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 900 820"
        width="900"
        height="820"
        // Draws the ribbons in on load (landing page). Off elsewhere, so inner pages keep a still ribbon.
        className={
          animated
            ? '[&>path]:draw-on [&>path:nth-child(2)]:[animation-delay:0.15s] [&>path:nth-child(3)]:[animation-delay:0.35s] [&>path:nth-child(4)]:[animation-delay:0.55s]'
            : undefined
        }
      >
        <path d="M960 30 C640 60 430 250 470 470 C505 660 760 760 960 700" fill="none" className="stroke-primary-soft" strokeWidth="150" strokeLinecap="round" />
        <path d="M980 150 C720 170 560 320 590 480 C615 610 790 660 980 620" fill="none" className="stroke-brand-light" strokeWidth="56" strokeLinecap="round" opacity="0.9" />
        <path d="M990 250 C800 260 690 360 705 470 C718 560 830 585 990 560" fill="none" className="stroke-primary" strokeWidth="26" strokeLinecap="round" />
        <path d="M940 -20 C760 0 600 90 545 230" fill="none" className="stroke-sun" strokeWidth="16" strokeLinecap="round" />
      </svg>
    </div>
  );
}
