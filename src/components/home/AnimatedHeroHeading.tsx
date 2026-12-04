'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Configurable animation timings & text constants.
 * Adjust these values to customize animation speed or phrases.
 */
const HERO_NAME = 'Melese Muche';
const HERO_PHRASES = ['Software Engineer', 'Fullstack Developer'] as const;

const LETTER_STAGGER_SECONDS = 0.05; // 50ms delay between each letter
const FLIP_INTERVAL_MS = 5000; // 3D flip on first/last letters every 5 seconds
const PHRASE_INTERVAL_MS = 3000; // Rotate phrases every 3 seconds
const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

interface AnimatedHeroHeadingProps {
  align?: 'left' | 'center';
}

export function AnimatedHeroHeading({ align = 'center' }: AnimatedHeroHeadingProps) {
  const prefersReduced = useReducedMotion();
  const letters = HERO_NAME.split('');
  const isLeft = align === 'left';

  // Increments every 5s (and on hover) to trigger one clean 360deg rotateY flip on "M" and "e"
  const [flipCount, setFlipCount] = useState(0);
  // Tracks the active rotating phrase index (0 -> "Software Engineer", 1 -> "Fullstack Developer")
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    const flipTimer = window.setInterval(() => {
      setFlipCount((prev) => prev + 1);
    }, FLIP_INTERVAL_MS);

    const phraseTimer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, PHRASE_INTERVAL_MS);

    return () => {
      window.clearInterval(flipTimer);
      window.clearInterval(phraseTimer);
    };
  }, [prefersReduced]);

  const triggerManualFlip = () => {
    if (!prefersReduced) {
      setFlipCount((prev) => prev + 1);
    }
  };

  // Reduced-motion fallback: renders full name and both phrases clearly without movement
  if (prefersReduced) {
    return (
      <div className={isLeft ? 'flex flex-col items-start text-left' : 'flex flex-col items-center text-center'}>
        <h1 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-[#3730A3] to-[#0E7490] bg-clip-text text-transparent dark:from-[#4F46E5] dark:to-[#06B6D4]">
            M
          </span>
          elese Much
          <span className="bg-gradient-to-r from-[#3730A3] to-[#0E7490] bg-clip-text text-transparent dark:from-[#4F46E5] dark:to-[#06B6D4]">
            e
          </span>
        </h1>
        <p className="mt-4 font-[family-name:var(--font-inter)] text-lg font-semibold text-[var(--primary)] sm:text-2xl">
          Software Engineer · Fullstack Developer
        </p>
      </div>
    );
  }

  return (
    <div className={isLeft ? 'flex flex-col items-start text-left' : 'flex flex-col items-center text-center'}>
      {/* Main Hero Heading with Screen-Reader Accessible Normal Text */}
      <h1
        onMouseEnter={triggerManualFlip}
        className={`mt-4 flex flex-wrap items-center font-[family-name:var(--font-display)] text-[2.15rem] font-bold tracking-tight text-[var(--text-primary)] select-none sm:text-5xl md:text-6xl lg:text-[4rem] ${
          isLeft ? 'justify-start' : 'justify-center'
        }`}
        style={{ perspective: 900 }}
      >
        {/* Screen readers read this exact continuous phrase naturally */}
        <span className="sr-only">
          Melese Muche, Software Engineer and Fullstack Developer
        </span>

        {/* Visual split letters hidden from screen readers so it isn't spelled letter-by-letter */}
        <span aria-hidden="true" className="inline-flex items-baseline whitespace-nowrap">
          {letters.map((char, index) => {
            if (char === ' ') {
              return (
                <span key={`space-${index}`} className="inline-block w-3 sm:w-4" />
              );
            }
            const isFirst = index === 0;
            const isLast = index === letters.length - 1;
            const isEdge = isFirst || isLast;
            const delay = index * LETTER_STAGGER_SECONDS;

            // Edge letters ("M" and "e"): fly in from left/right with 360deg roll, then flip on 5s timer & hover
            if (isEdge) {
              const entryX = isFirst ? -56 : 56;
              const entryRotate = isFirst ? -360 : 360;

              return (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ opacity: 0, x: entryX, rotate: entryRotate }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotate: 0,
                    rotateY: flipCount * 360,
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay, ease: SMOOTH_EASE },
                    x: { duration: 0.65, delay, ease: SMOOTH_EASE },
                    rotate: { duration: 0.7, delay, ease: SMOOTH_EASE },
                    rotateY: { duration: 0.75, ease: SMOOTH_EASE },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="inline-block bg-gradient-to-r from-[#3730A3] to-[#0E7490] bg-clip-text text-transparent dark:from-[#4F46E5] dark:to-[#06B6D4]"
                >
                  {char}
                </motion.span>
              );
            }

            // Middle letters: subtle fade & rise staggered by 50ms each
            return (
              <motion.span
                key={`${char}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay,
                  ease: SMOOTH_EASE,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      </h1>

      {/* Fixed-height, fixed-width container prevents layout shift while phrases rotate in 3D */}
      <div
        aria-hidden="true"
        className={`relative mt-4 flex h-14 w-full max-w-md items-center overflow-hidden ${
          isLeft ? 'justify-start' : 'justify-center'
        }`}
        style={{ perspective: 900 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={HERO_PHRASES[phraseIndex]}
            initial={{ opacity: 0, y: 16, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -16, rotateX: 90 }}
            transition={{ duration: 0.5, ease: SMOOTH_EASE }}
            style={{ transformStyle: 'preserve-3d' }}
            className={`inline-flex flex-col ${isLeft ? 'items-start' : 'items-center'}`}
          >
            <span className="animate-gradient-flow bg-gradient-to-r from-[#3730A3] via-[#0E7490] to-[#3730A3] bg-clip-text font-[family-name:var(--font-inter)] text-xl font-semibold tracking-tight text-transparent drop-shadow-[0_0_16px_rgba(79,70,229,0.22)] sm:text-2xl md:text-[1.75rem] dark:from-[#4F46E5] dark:via-[#22D3EE] dark:to-[#4F46E5] dark:drop-shadow-[0_0_18px_rgba(34,211,238,0.28)]">
              {HERO_PHRASES[phraseIndex]}
            </span>

            {/* Animated underline drawing left -> right using GPU scaleX */}
            <motion.span
              initial={{ scaleX: 0, opacity: 0.4 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: SMOOTH_EASE }}
              className="mt-1.5 h-[2.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#3730A3] to-[#0E7490] dark:from-[#4F46E5] dark:to-[#06B6D4]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
