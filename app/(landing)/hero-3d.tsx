'use client';

import { inView } from 'motion/react';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HeroRibbon } from '@/components/site/hero-ribbon';
import { useMediaQuery } from '@/lib/use-media-query';

/** three.js + R3F only load in the browser, and only when this component decides to show the scene. */
const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false });

/** Matches the `hd` breakpoint (globals.css). Below 1440px the product demo leaves no room for the mark, so narrower screens keep the 2D ribbon. */
const WIDE = '(min-width: 1440px)';

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Landing hero decoration. On screens 1440px and wider, with WebGL: the 3D logo scene behind the product demo.
 * Everywhere else (phones, tablets, small laptops, no WebGL): the drawn-in 2D ribbon, as before.
 * The scene renders only while the hero is on screen; with reduced motion it is drawn once and holds still.
 */
export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery(WIDE);
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  // Only probed in the browser once the screen is wide (the server snapshot is never wide).
  const show3d = useMemo(() => wide && webglAvailable(), [wide]);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!show3d || !el) return;
    return inView(el, () => {
      setActive(true);
      return () => setActive(false);
    });
  }, [show3d]);

  return (
    <>
      {/* Server render and small screens: the 2D ribbon. Hidden on wide screens once the 3D scene is up. */}
      <HeroRibbon animated className={show3d && ready ? 'hd:hidden' : ''} />
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] transition-opacity duration-1000 hd:block ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {show3d && <HeroScene active={active} still={still} onReady={() => setReady(true)} />}
      </div>
    </>
  );
}
