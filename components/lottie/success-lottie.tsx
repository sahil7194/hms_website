'use client';

import { type DotLottie, DotLottieReact, setWasmUrl } from '@lottiefiles/dotlottie-react';
import { inView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icon';
import { useHydrated, useMediaQuery } from '@/lib/use-media-query';
import { successCheck } from './success-check';

// The player's WASM is served from this site (scripts/copy-lottie-wasm.mjs), never from a CDN.
setWasmUrl('/lottie/dotlottie-player.wasm');

const DATA = JSON.stringify(successCheck);
const REPLAY_PAUSE_MS = 3200;

interface SuccessLottieProps {
  /** Rendered size in px. */
  size: number;
  /** Replay after a pause (decorative chips) instead of playing once (confirmations). */
  loop?: boolean;
}

/**
 * Animated success tick (hand-authored Lottie). With reduced motion it is the static check icon in the same teal disc.
 * Always decorative: the surrounding text carries the meaning.
 */
export function SuccessLottie({ size, loop = false }: SuccessLottieProps) {
  const hydrated = useHydrated();
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [player, setPlayer] = useState<DotLottie | null>(null);
  // The player (and its WASM) loads only once the tick is on screen; hidden chips never load it.
  const box = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    return inView(box.current, () => setSeen(true));
  }, []);

  // Looping chips replay the tick every few seconds rather than spinning continuously.
  useEffect(() => {
    if (!loop || !player) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onComplete = () => {
      timer = setTimeout(() => {
        player.stop();
        player.play();
      }, REPLAY_PAUSE_MS);
    };
    player.addEventListener('complete', onComplete);
    return () => {
      clearTimeout(timer);
      player.removeEventListener('complete', onComplete);
    };
  }, [loop, player]);

  // Server render, reduced motion, and until it scrolls into view: the static tick.
  if (!hydrated || reduceMotion || !seen) {
    return (
      <span
        ref={box}
        aria-hidden="true"
        className="inline-flex items-center justify-center rounded-full bg-primary text-white"
        style={{ width: size * 0.7, height: size * 0.7, margin: size * 0.15 }}
      >
        <Icon name="check" size={Math.round(size * 0.34)} stroke={2.6} />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="inline-block shrink-0" style={{ width: size, height: size }}>
      <DotLottieReact data={DATA} autoplay dotLottieRefCallback={setPlayer} style={{ width: size, height: size }} />
    </span>
  );
}
