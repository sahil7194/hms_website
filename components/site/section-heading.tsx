/**
 * Two-tone heading used across the public site: the key phrase in navy, the rest muted.
 * <SectionHeading eyebrow="How it works" title="One visit, one connected workflow." lead="Every step…" />
 */
interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, lead = '', dark = false, className, ...rest }: SectionHeadingProps) {
  return (
    <div className={className ? `block ${className}` : 'block'} {...rest}>
      {eyebrow && <p className={dark ? 'eyebrow text-mint-on-dark!' : 'eyebrow'}>{eyebrow}</p>}
      <h2
        className={`font-display text-[32px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-[42px] ${dark ? 'text-white' : 'text-navy'}`}
      >
        {title} <span className={dark ? 'text-navy-soft' : 'text-navy-muted'}>{lead}</span>
      </h2>
    </div>
  );
}
