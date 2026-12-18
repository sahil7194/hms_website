/**
 * Hand-authored Lottie (bodymovin JSON): a teal disc springs in, a mint ring ripples out, and the tick draws itself.
 * 120 × 120, 60 fps, 72 frames (1.2 s). Brand colours as 0–1 RGBA.
 */
const TEAL = [0.031, 0.498, 0.549, 1];
const MINT = [0.624, 0.89, 0.839, 1];
const WHITE = [1, 1, 1, 1];

const still = <T>(k: T) => ({ a: 0, k });
const transform = (scale: unknown = still([100, 100, 100]), opacity: unknown = still(100)) => ({
  o: opacity,
  r: still(0),
  p: still([60, 60, 0]),
  a: still([0, 0, 0]),
  s: scale,
});
const groupTransform = { ty: 'tr', p: still([0, 0]), a: still([0, 0]), s: still([100, 100]), r: still(0), o: still(100) };
const layer = (ind: number, nm: string, ks: unknown, shapes: unknown[]) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm,
  sr: 1,
  ks,
  ao: 0,
  shapes,
  ip: 0,
  op: 72,
  st: 0,
  bm: 0,
});

export const successCheck = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 72,
  w: 120,
  h: 120,
  nm: 'success-check',
  ddd: 0,
  assets: [],
  layers: [
    // Tick: stroke trimmed from 0 to 100% after the disc lands.
    layer(1, 'tick', transform(), [
      {
        ty: 'gr',
        nm: 'tick',
        it: [
          { ty: 'sh', ks: still({ i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]], v: [[-17, 1], [-6, 12], [18, -12]], c: false }) },
          { ty: 'st', c: still(WHITE), o: still(100), w: still(7), lc: 2, lj: 2, ml: 4 },
          {
            ty: 'tm',
            s: still(0),
            e: { a: 1, k: [{ t: 22, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.4], y: [0] } }, { t: 42, s: [100] }] },
            o: still(0),
            m: 1,
          },
          groupTransform,
        ],
      },
    ]),
    // Disc: springs from 0 to 100% with a small overshoot.
    layer(
      2,
      'disc',
      transform({
        a: 1,
        k: [
          { t: 0, s: [0, 0, 100], i: { x: [0.3, 0.3, 0.3], y: [1, 1, 1] }, o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] } },
          { t: 16, s: [112, 112, 100], i: { x: [0.4, 0.4, 0.4], y: [1, 1, 1] }, o: { x: [0.6, 0.6, 0.6], y: [0, 0, 0] } },
          { t: 26, s: [100, 100, 100] },
        ],
      }),
      [{ ty: 'gr', nm: 'disc', it: [{ ty: 'el', p: still([0, 0]), s: still([84, 84]) }, { ty: 'fl', c: still(TEAL), o: still(100), r: 1 }, groupTransform] }],
    ),
    // Ripple: a mint ring that grows and fades behind the disc.
    layer(
      3,
      'ripple',
      transform(
        { a: 1, k: [{ t: 12, s: [80, 80, 100], i: { x: [0.2, 0.2, 0.2], y: [1, 1, 1] }, o: { x: [0.4, 0.4, 0.4], y: [0, 0, 0] } }, { t: 60, s: [138, 138, 100] }] },
        { a: 1, k: [{ t: 12, s: [0], i: { x: [0.3], y: [1] }, o: { x: [0.5], y: [0] } }, { t: 20, s: [100], i: { x: [0.3], y: [1] }, o: { x: [0.5], y: [0] } }, { t: 60, s: [0] }] },
      ),
      [{ ty: 'gr', nm: 'ring', it: [{ ty: 'el', p: still([0, 0]), s: still([84, 84]) }, { ty: 'st', c: still(MINT), o: still(100), w: still(4), lc: 2, lj: 2, ml: 4 }, groupTransform] }],
    ),
  ],
};
