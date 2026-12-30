import type { CoverKind } from '@/lib/content/blog';

/** Brand colours as CSS variables, so the covers follow the theme tokens. */
const C = {
  teal: 'var(--color-primary)',
  mint: 'var(--color-primary-soft)',
  light: 'var(--color-brand-light)',
  navy: 'var(--color-navy)',
  deep: 'var(--color-navy-deep)',
  sun: 'var(--color-sun)',
  border: 'var(--color-border)',
  shadow: 'var(--color-mint-shadow)',
  muted: '#98a2b3',
};

const PLUS = 'M-4-12h8v8h8v8h-8v8h-8v-8h-8v-8h8z';
const Plus = ({ x, y, fill, s = 1 }: { x: number; y: number; fill: string; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={PLUS} fill={fill} />
);

const BG: Record<CoverKind, string> = {
  wait: 'bg-mint-pale',
  queue: 'bg-sun-soft',
  remind: 'bg-[#eef3f8]',
  bill: 'bg-[#f3f6f9]',
  privacy: 'bg-[#fbf1ef]',
  digital: 'bg-mint-pale',
  product: 'bg-navy',
};

const ART: Record<CoverKind, React.ReactNode> = {
  wait: (
    <>
      <circle cx="330" cy="40" r="70" fill={C.mint} />
      <Plus x={52} y={52} fill={C.light} />
      <circle cx="360" cy="200" r="7" fill={C.sun} />
      <rect x="70" y="150" width="260" height="16" rx="8" fill={C.shadow} />
      {[
        [96, C.teal, 'var(--color-skin-tan)'],
        [150, C.sun, 'var(--color-skin-deep)'],
        [204, C.navy, 'var(--color-skin-light)'],
        [258, C.light, 'var(--color-skin-mid)'],
      ].map(([x, body, skin]) => (
        <g key={x as number}>
          <rect x={x as number} y="112" width="40" height="40" rx="10" fill={body as string} />
          <circle cx={(x as number) + 20} cy="94" r="14" fill={skin as string} />
        </g>
      ))}
      <g className="animate-float">
        <rect x="146" y="22" width="124" height="52" rx="12" fill="#fff" stroke={C.navy} strokeWidth="3" />
        <circle cx="174" cy="48" r="13" fill="none" stroke={C.teal} strokeWidth="4" />
        <path d="M174 41v7l5 3" stroke={C.teal} strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="232" y="54" textAnchor="middle" fontFamily="var(--font-poppins), sans-serif" fontSize="15" fontWeight="700" fill={C.navy}>
          On time
        </text>
      </g>
    </>
  ),
  queue: (
    <>
      <Plus x={340} y={56} fill={C.teal} s={0.9} />
      <circle cx="60" cy="190" r="8" fill={C.light} />
      <rect x="110" y="34" width="180" height="120" rx="14" fill={C.navy} />
      <rect x="122" y="46" width="156" height="96" rx="8" fill={C.deep} />
      <text x="200" y="74" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-mint-on-dark)" letterSpacing="1.5">
        NOW SERVING
      </text>
      <text x="200" y="116" textAnchor="middle" fontFamily="var(--font-poppins), sans-serif" fontSize="38" fontWeight="700" fill="#fff">
        A-12
      </text>
      <text x="200" y="134" textAnchor="middle" fontSize="10" fill="var(--color-navy-soft)">
        Room 2 · Next A-13
      </text>
      <rect x="190" y="154" width="20" height="26" fill={C.navy} />
      <rect x="160" y="178" width="80" height="10" rx="5" fill={C.navy} />
      <g className="animate-float">
        <circle cx="292" cy="40" r="12" fill={C.sun} />
        <circle cx="292" cy="40" r="20" fill="none" stroke={C.sun} strokeWidth="3" opacity=".5" />
      </g>
    </>
  ),
  remind: (
    <>
      <Plus x={60} y={60} fill={C.sun} />
      <circle cx="350" cy="196" r="7" fill={C.teal} />
      <rect x="140" y="20" width="120" height="210" rx="20" fill="#fff" stroke={C.navy} strokeWidth="3" />
      <rect x="180" y="30" width="40" height="6" rx="3" fill={C.border} />
      <rect x="154" y="56" width="84" height="34" rx="12" fill={C.mint} />
      <rect x="162" y="66" width="60" height="5" rx="2.5" fill={C.teal} />
      <rect x="162" y="76" width="40" height="5" rx="2.5" fill={C.teal} opacity=".5" />
      <rect x="172" y="100" width="74" height="28" rx="12" fill={C.teal} />
      <rect x="182" y="110" width="50" height="5" rx="2.5" fill="#fff" />
      <rect x="154" y="138" width="84" height="44" rx="12" fill={C.mint} />
      <rect x="162" y="148" width="66" height="5" rx="2.5" fill={C.teal} />
      <rect x="162" y="158" width="52" height="5" rx="2.5" fill={C.teal} opacity=".5" />
      <rect x="162" y="168" width="30" height="5" rx="2.5" fill={C.teal} opacity=".5" />
      <g className="animate-float">
        <circle cx="282" cy="62" r="26" fill={C.sun} />
        <path d="M272 62l7 7 13-14" fill="none" stroke={C.navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="70" y="120" width="56" height="56" rx="12" fill="#fff" stroke={C.navy} strokeWidth="3" />
      <path d="M70 136h56" stroke={C.navy} strokeWidth="3" />
      <text x="98" y="166" textAnchor="middle" fontFamily="var(--font-poppins), sans-serif" fontSize="20" fontWeight="700" fill={C.teal}>
        14
      </text>
    </>
  ),
  bill: (
    <>
      <Plus x={340} y={60} fill={C.light} />
      <circle cx="64" cy="70" r="7" fill={C.sun} />
      <path
        d="M130 24h140v196l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10z"
        fill="#fff"
        stroke={C.navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x="150" y="60" fontFamily="var(--font-poppins), sans-serif" fontSize="14" fontWeight="700" fill={C.navy}>
        INVOICE
      </text>
      <rect x="150" y="76" width="100" height="6" rx="3" fill={C.border} />
      <rect x="150" y="92" width="80" height="6" rx="3" fill={C.border} />
      <rect x="150" y="112" width="100" height="22" rx="6" fill="#eef3f8" />
      <text x="158" y="127" fontSize="10" fontWeight="700" fill={C.navy}>
        GST
      </text>
      <path d="M150 150h100" stroke={C.border} strokeWidth="2" strokeDasharray="4 4" />
      <text x="250" y="178" textAnchor="end" fontFamily="var(--font-poppins), sans-serif" fontSize="22" fontWeight="700" fill={C.teal}>
        ₹1,180
      </text>
      <g className="animate-float">
        <circle cx="290" cy="170" r="30" fill={C.sun} />
        <text x="290" y="181" textAnchor="middle" fontFamily="var(--font-poppins), sans-serif" fontSize="30" fontWeight="700" fill={C.navy}>
          ₹
        </text>
      </g>
    </>
  ),
  privacy: (
    <>
      <Plus x={70} y={60} fill={C.teal} />
      <circle cx="340" cy="190" r="8" fill={C.sun} />
      <circle cx="200" cy="124" r="86" fill="#fff" opacity=".7" />
      <path d="M200 36l70 26v52c0 46-32 78-70 92-38-14-70-46-70-92V62z" fill={C.teal} />
      <path d="M200 54l52 19v41c0 34-23 59-52 70z" fill={C.light} />
      <rect x="176" y="112" width="48" height="40" rx="8" fill="#fff" />
      <path d="M186 112v-10a14 14 0 0 1 28 0v10" fill="none" stroke="#fff" strokeWidth="6" />
      <circle cx="200" cy="130" r="6" fill={C.navy} />
      <rect x="197" y="132" width="6" height="11" rx="3" fill={C.navy} />
      <g className="animate-float">
        <rect x="276" y="58" width="76" height="30" rx="15" fill="#fff" stroke={C.navy} strokeWidth="3" />
        <path d="M290 73l6 6 10-11" fill="none" stroke={C.teal} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="312" y="70" width="30" height="6" rx="3" fill={C.mint} />
      </g>
    </>
  ),
  digital: (
    <>
      <Plus x={344} y={58} fill={C.sun} />
      <circle cx="60" cy="196" r="7" fill={C.navy} />
      <g transform="rotate(-8 110 130)">
        <rect x="60" y="60" width="100" height="130" rx="6" fill="#fff8e8" stroke={C.navy} strokeWidth="3" />
        <path d="M76 86h68M76 102h68M76 118h50M76 134h62M76 150h40" stroke="#c9b98f" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M176 124h40" stroke={C.teal} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M212 114l12 10-12 10" fill="none" stroke={C.teal} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="234" y="56" width="120" height="136" rx="12" fill="#fff" stroke={C.navy} strokeWidth="3" />
      <path d="M234 80h120" stroke={C.navy} strokeWidth="3" />
      <circle cx="258" cy="104" r="12" fill={C.mint} />
      <rect x="278" y="98" width="60" height="6" rx="3" fill={C.navy} />
      <rect x="278" y="108" width="40" height="5" rx="2.5" fill={C.muted} />
      <rect x="250" y="128" width="88" height="8" rx="4" fill={C.mint} />
      <rect x="250" y="144" width="70" height="8" rx="4" fill={C.mint} />
      <rect x="250" y="164" width="44" height="16" rx="8" fill={C.teal} />
    </>
  ),
  product: (
    <>
      <Plus x={60} y={56} fill={C.light} />
      <Plus x={350} y={190} fill={C.sun} s={0.8} />
      <circle cx="340" cy="50" r="6" fill="var(--color-mint-on-dark)" />
      <rect x="90" y="40" width="220" height="150" rx="14" fill="#fff" />
      <path d="M90 64h220" stroke={C.border} strokeWidth="2" />
      <circle cx="104" cy="52" r="4" fill={C.border} />
      <circle cx="116" cy="52" r="4" fill={C.border} />
      <rect x="106" y="80" width="80" height="44" rx="8" fill={C.mint} />
      <rect x="194" y="80" width="100" height="44" rx="8" fill="var(--color-sun-soft)" />
      <rect x="106" y="132" width="188" height="44" rx="8" fill="#eef3f8" />
      <path
        d="M114 164l26-14 22 6 28-18 24 8 30-12 34-6"
        fill="none"
        stroke={C.teal}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="animate-float">
        <rect x="250" y="18" width="78" height="30" rx="15" fill={C.sun} />
        <text x="289" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.navy}>
          NEW
        </text>
      </g>
    </>
  ),
};

/** What each cover shows, for people and search engines that can't see it. */
export const COVER_ALT: Record<CoverKind, string> = {
  wait: 'Patients seated in a clinic waiting room',
  queue: 'Waiting-room screen showing token A-12 now being served in room 2',
  remind: 'Phone showing appointment reminder messages beside a calendar',
  bill: 'Clinic invoice with a GST line and a rupee coin',
  privacy: 'Shield with a padlock protecting patient records',
  digital: 'Paper register turning into a digital patient record',
  product: 'AarogyaBuddy dashboard with a “New” badge',
};

interface BlogCoverProps {
  kind: CoverKind;
  /** Describes the picture. Leave out where the cover only decorates a linked title. */
  label?: string;
  className?: string;
  /** `slice` fills the box and crops; `meet` shows the whole drawing (for very wide boxes). */
  fit?: 'slice' | 'meet';
}

/** Flat brand illustration used as an article's cover. */
export function BlogCover({ kind, label, className = '', fit = 'slice' }: BlogCoverProps) {
  return (
    <div {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} className={`relative overflow-hidden ${BG[kind]} ${className}`}>
      <svg viewBox="0 0 400 240" preserveAspectRatio={`xMidYMid ${fit}`} className="absolute inset-0 size-full font-sans">
        {ART[kind]}
      </svg>
    </div>
  );
}
