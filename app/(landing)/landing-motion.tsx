'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { JOURNEY_LOOP_MS } from './content';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Wraps the (server-rendered) landing page and drives its motion, as landing-page.ts did:
 * - `[data-loop]` sections pause their CSS loops while off screen;
 * - `[data-reveal]` elements fade up 24px once, staggered 80ms by their index;
 * - on narrow screens the journey scene pans to keep the walking patient in view.
 * With prefers-reduced-motion only the pausing runs; nothing is hidden for a reveal.
 */
export function LandingMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stops: VoidFunction[] = [];

    // Loops pause while their section is off screen.
    root.querySelectorAll<HTMLElement>('[data-loop]').forEach((el) => {
      el.classList.add('paused');
      stops.push(
        inView(el, () => {
          el.classList.remove('paused');
          return () => el.classList.add('paused');
        }),
      );
    });

    if (!reduceMotion) {
      // On narrow screens the journey scene scrolls sideways: keep the walking patient in view.
      const stage = root.querySelector<HTMLElement>('[data-journey-stage]');
      const walker = root.querySelector<SVGElement>('.walker');
      let lastScene = -1;
      const follow = setInterval(() => {
        if (!stage || !walker || stage.scrollWidth <= stage.clientWidth) return;
        const time = Number(walker.getAnimations()[0]?.currentTime ?? 0);
        // Pan a second early, so the camera moves while the patient walks.
        const scene = Math.floor(((time + 1000) % JOURNEY_LOOP_MS) / (JOURNEY_LOOP_MS / 4));
        if (scene === lastScene) return;
        lastScene = scene;
        const sceneWidth = stage.scrollWidth / 4;
        stage.scrollTo({ left: scene * sceneWidth - (stage.clientWidth - sceneWidth) / 2, behavior: 'smooth' });
      }, 400);
      stops.push(() => clearInterval(follow));

      // Reveal on scroll: fade up 24px, once; siblings in one group stagger 80ms.
      // What is already on screen at load plays straight away instead of waiting for the observer.
      const reveal = (el: Element) => {
        const order = Number((el as HTMLElement).dataset.reveal || 0);
        animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, delay: order * 0.08, ease: REVEAL_EASE });
      };
      const all = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
      const onScreen = all.filter((el) => el.getBoundingClientRect().top < window.innerHeight);
      root.classList.add('reveal-ready');
      onScreen.forEach(reveal);
      const rest = all.filter((el) => !onScreen.includes(el));
      if (rest.length) stops.push(inView(rest, reveal, { margin: '0px 0px -10% 0px' }));
    }

    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <div ref={ref} className="landing">
      {children}
    </div>
  );
}
