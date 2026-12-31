'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, inView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { JOURNEY_LOOP_MS } from './content';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
/** Wide screens tall enough to hold the pinned block under the header, without reduced motion, get the scroll-driven journey. */
/** Height of the sticky site header: the pinned block centres in the space below it. */
const HEADER_PX = 66;
const SCRUB_MEDIA = '(min-width: 1024px) and (min-height: 860px) and (prefers-reduced-motion: no-preference)';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pins the patient journey and lets scroll drive it: every 16 s CSS loop in the section (walker, scenes, captions,
 * progress bar) is paused and its time set from scroll progress, so the visit plays forward and back with the page.
 */
function scrollDrivenJourney(root: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add(SCRUB_MEDIA, () => {
    const section = root.querySelector<HTMLElement>('#journey');
    const pin = section?.querySelector<HTMLElement>('[data-journey-pin]');
    const badge = section?.querySelector<HTMLElement>('[data-journey-badge]');
    if (!section || !pin) return;

    const loops = () =>
      section
        .getAnimations({ subtree: true })
        .filter((a): a is CSSAnimation => a instanceof CSSAnimation && a.effect?.getTiming().duration === JOURNEY_LOOP_MS);
    const seek = (progress: number) =>
      loops().forEach((a) => {
        a.pause();
        a.currentTime = progress * (JOURNEY_LOOP_MS - 1);
      });

    const badgeText = badge?.textContent;
    if (badge) badge.textContent = 'Scroll to walk through the visit';
    seek(0);

    const state = { progress: 0 };
    const tween = gsap.to(state, {
      progress: 1,
      ease: 'none',
      onUpdate: () => seek(state.progress),
      scrollTrigger: { trigger: pin, start: () => `center ${(window.innerHeight + HEADER_PX) / 2}px`, end: '+=220%', pin: true, scrub: 0.8 },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      loops().forEach((a) => a.play());
      if (badge && badgeText) badge.textContent = badgeText;
    };
  });
  return () => mm.revert();
}

/**
 * Wraps the (server-rendered) landing page and drives its motion, as landing-page.ts did:
 * - `[data-loop]` sections pause their CSS loops while off screen;
 * - `[data-reveal]` elements fade up 24px once, staggered 80ms by their index;
 * - on narrow screens the journey scene pans to keep the walking patient in view;
 * - on wide screens GSAP pins the journey and scroll drives it.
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

    // Where the journey scene scrolls sideways, keyboards can focus and scroll it too.
    const stage = root.querySelector<HTMLElement>('[data-journey-stage]');
    if (stage) {
      const resize = new ResizeObserver(() => {
        if (stage.scrollWidth > stage.clientWidth) stage.tabIndex = 0;
        else stage.removeAttribute('tabindex');
      });
      resize.observe(stage);
      stops.push(() => resize.disconnect());
    }

    if (!reduceMotion) {
      // On narrow screens the journey scene scrolls sideways: keep the walking patient in view.
      const walker = root.querySelector<SVGElement>('.walker');
      let lastScene = -1;
      const follow = setInterval(() => {
        if (!stage || !walker || stage.scrollWidth <= stage.clientWidth) return;
        if (document.activeElement === stage) return; // someone is scrolling it by keyboard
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

    stops.push(scrollDrivenJourney(root));

    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <div ref={ref} className="landing">
      {children}
    </div>
  );
}
