import { HeroIllustration, hasIllustration } from './hero-illustration';
import { HeroRibbon } from './hero-ribbon';

/** Top-of-page hero for the inner site pages. Extra content (buttons, paragraphs) goes in `children`, under the heading. */
interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Name of an illustration in public/illustrations, shown beside the heading on wide screens. */
  illustration?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, lead = '', illustration, children }: PageHeroProps) {
  const art = illustration && hasIllustration(illustration) ? illustration : null;
  return (
    <div className="relative block overflow-hidden border-b border-border/70 bg-white">
      {/* With an illustration, the ribbon gives way on wide screens so the two don't overlap. */}
      <HeroRibbon className={art ? 'xl:hidden' : ''} />
      <div className="relative mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 pt-20 pb-20 md:pt-24">
        <div className="max-w-[760px]">
          <p className="eyebrow">{eyebrow}</p>
          {/* One visual heading, but only the title is the h1: search engines may use the h1 as the result's title. */}
          <div className="font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-navy md:text-[54px]">
            <h1 className="inline">{title}</h1> {lead && <p className="inline text-navy-muted">{lead}</p>}
          </div>
          {children}
        </div>
        {art && (
          <HeroIllustration
            name={art}
            className="pointer-events-none absolute right-6 bottom-12 hidden w-[340px] drop-shadow-[0_24px_40px_rgba(23,59,87,0.12)] xl:block"
          />
        )}
      </div>
    </div>
  );
}
