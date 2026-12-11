"use client";

import type { MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ITCHIO_URL, SEC_COLOR, TICKER } from "../data";
import { Cta } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 42, damping: 18 });
  const sy = useSpring(my, { stiffness: 42, damping: 18 });

  const imgX = useTransform(sx, (v) => v * -34);
  const imgY = useTransform(sy, (v) => v * -20);
  const textX = useTransform(sx, (v) => v * 14);
  const textY = useTransform(sy, (v) => v * 9);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      aria-label="Vantrel Drift — introduction"
    >
      {/* cinematic backdrop */}
      <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-0" aria-hidden>
        <motion.img
          src="/images/hero-capital.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          initial={reduced ? false : { scale: 1.14 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 3.2, ease }}
          className="h-full w-full object-cover object-[72%_center]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/55 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-abyss/40 via-transparent to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-abyss to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-abyss/80 to-transparent" />

      {/* vertical registry annotation */}
      <div
        aria-hidden
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex"
      >
        <span className="h-20 w-px bg-gradient-to-b from-transparent via-glow/40 to-transparent" />
        <span className="font-mono text-[9px] tracking-[0.4em] text-faint [writing-mode:vertical-rl]">
          REGISTRY VD-001 · CONCEPT KEY ART · EXAGONSOFT
        </span>
        <span className="h-20 w-px bg-gradient-to-b from-transparent via-glow/40 to-transparent" />
      </div>

      {/* main content */}
      <motion.div style={{ x: textX, y: textY }} className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-28 pt-32 md:px-14">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="flex items-center gap-4 font-mono text-[11px] tracking-[0.45em] text-glow"
          >
            <span aria-hidden className="h-px w-12 bg-glow/60" />
            EXAGONSOFT PRESENTS
            <span aria-hidden className="h-1.5 w-1.5 animate-blink bg-glow" />
          </motion.div>

          <h1 className="mt-6 font-display font-bold uppercase leading-[0.88] tracking-[0.02em]">
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9, ease }}
              className="block text-[clamp(4rem,10.5vw,9.5rem)] text-[#EAF6FA]"
            >
              Vantrel
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9, ease }}
              className="glow-text block text-[clamp(4rem,10.5vw,9.5rem)] text-glow"
            >
              Drift
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease }}
            className="mt-7 font-display text-[clamp(1.15rem,2.2vw,1.7rem)] font-medium uppercase tracking-[0.24em] text-[#BFE9F2]"
          >
            The galaxy is yours to shape.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8, ease }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist md:text-base"
          >
            Explore distant systems. Build your fleet. Forge your legacy in a living single-player universe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Cta href="#universe">Explore the Universe</Cta>
            <Cta href="#gameplay" variant="ghost">
              View Gameplay
            </Cta>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-9 flex items-center gap-3 font-mono text-[10.5px] tracking-[0.32em] text-faint"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amberx animate-pulsedot" />
            IN DEVELOPMENT&nbsp;&nbsp;•&nbsp;&nbsp;PC&nbsp;&nbsp;•&nbsp;&nbsp;TARGET 2027
            <span aria-hidden className="text-line">|</span>
            <a
              href={ITCHIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-glow underline decoration-glow/40 underline-offset-4 transition-colors duration-300 hover:text-[#8df0fa] hover:decoration-[#8df0fa]"
            >
              GET THE BUILD ON ITCH.IO&nbsp;↗
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <div aria-hidden className="absolute bottom-20 right-12 z-10 hidden flex-col items-center gap-4 lg:flex">
        <span className="font-mono text-[9px] tracking-[0.4em] text-faint [writing-mode:vertical-rl]">SCROLL</span>
        <span className="relative h-16 w-px overflow-hidden bg-line">
          <span className="animate-scrollcue absolute inset-x-0 h-full bg-glow" />
        </span>
      </div>

      {/* sector ticker */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-glow/10 bg-abyss/65 backdrop-blur-sm">
        <div className="flex h-11 items-center overflow-hidden" aria-hidden>
          <div className="animate-marquee flex w-max">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center gap-12 pr-12">
                {TICKER.map((t, i) => (
                  <span key={i} className="flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-faint whitespace-nowrap">
                    <span className="h-1.5 w-1.5 rotate-45" style={{ background: SEC_COLOR[t.sec] }} />
                    {t.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
