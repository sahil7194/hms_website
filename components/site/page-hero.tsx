import { HeroRibbon } from './hero-ribbon';

/** Top-of-page hero for the inner site pages. Extra content (buttons, paragraphs) goes in `children`, under the heading. */
interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, lead = '', children }: PageHeroProps) {
  return (
    <div className="relative block overflow-hidden border-b border-border/70 bg-white">
      <HeroRibbon />
      <div className="relative mx-auto max-w-[1200px] border-x border-dashed border-border/80 px-6 pt-20 pb-20 md:pt-24">
        <div className="max-w-[760px]">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] text-navy md:text-[54px]">
            {title} <span className="text-navy-muted">{lead}</span>
          </h1>
          {children}
        </div>
      </div>
    </div>
  );
}
