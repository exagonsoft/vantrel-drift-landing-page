"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHIPS } from "../data";
import { cn } from "../utils/cn";
import { Corners, SectionHead } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Ships() {
  const [idx, setIdx] = useState(0);
  const ship = SHIPS[idx];

  return (
    <section id="ships" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-glow/25 to-transparent" />
      <div aria-hidden className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-glow/[0.045] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="03"
          eyebrow="SHIPS & FLEET"
          title={
            <>
              From a single fighter
              <br />
              to a <span className="text-glow">capital fleet.</span>
            </>
          }
          intro="Every hull tells a story of how you chose to fly. Begin with a cockpit and a pair of gimbals — end with a bridge, a hangar, and a name the galaxy recognizes."
        />

        <div className="grid gap-6 xl:grid-cols-12">
          {/* class selector */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="flex flex-col gap-3 xl:col-span-4"
          >
            <div className="mb-1 font-mono text-[10px] tracking-[0.3em] text-faint">SELECT HULL CLASS</div>
            {SHIPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-pressed={i === idx}
                className={cn(
                  "group relative w-full border p-5 text-left transition-all duration-300",
                  i === idx
                    ? "border-glow/60 bg-glow/[0.06] shadow-[0_0_28px_rgba(95,231,245,0.1)]"
                    : "border-white/[0.08] bg-hull/40 hover:border-glow/30 hover:bg-hull/70"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-0 h-full w-[2px] transition-all duration-300",
                    i === idx ? "bg-glow" : "bg-transparent group-hover:bg-glow/40"
                  )}
                />
                <div className="flex items-center justify-between">
                  <span className={cn("font-mono text-[9.5px] tracking-[0.28em]", i === idx ? "text-amberx" : "text-faint")}>
                    {s.code}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[8.5px] tracking-[0.3em] transition-opacity",
                      i === idx ? "text-glow opacity-100" : "opacity-0"
                    )}
                  >
                    ● ACTIVE
                  </span>
                </div>
                <div className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.1em] text-[#EAF6FA]">
                  {s.name}
                </div>
                <div className="mt-1 text-[12.5px] text-mist">{s.role}</div>
                <div className="mt-3 h-px w-full bg-line">
                  <div
                    className="h-px bg-glow/70 transition-all duration-700 ease-out"
                    style={{ width: i === idx ? "100%" : `${(i / (SHIPS.length - 1)) * 100}%` }}
                  />
                </div>
              </button>
            ))}
            <p className="mt-2 font-mono text-[9.5px] leading-relaxed tracking-[0.2em] text-faint">
              SPECIFICATIONS ARE ILLUSTRATIVE CONCEPT CONTENT — NOT CONFIRMED GAME BALANCE VALUES.
            </p>
          </motion.div>

          {/* showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="relative border border-glow/15 bg-deep/70 xl:col-span-8"
          >
            <Corners />
            <div className="relative h-[300px] overflow-hidden md:h-[430px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={ship.id}
                  src={ship.img}
                  alt={`${ship.name} — concept render`}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease }}
                  className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
                />
              </AnimatePresence>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-deep/50 via-transparent to-transparent" />
              <div className="absolute left-6 top-5 font-mono text-[9.5px] tracking-[0.3em] text-glow/85">
                HULL REGISTRY // {ship.code}
              </div>
              <div className="absolute right-6 top-5 font-mono text-[9.5px] tracking-[0.3em] text-faint">
                CONCEPT RENDER
              </div>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ship.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-[#F2FBFD] md:text-4xl">
                      {ship.name}
                    </div>
                    <div className="mt-1 font-mono text-[10px] tracking-[0.28em] text-glow">{ship.role.toUpperCase()}</div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="grid gap-8 border-t border-glow/10 p-6 md:grid-cols-2 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ship.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-[14px] leading-relaxed text-mist">{ship.desc}</p>
                  <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3.5">
                    {ship.specs.map(([k, v]) => (
                      <div key={k} className="border-b border-line/70 pb-2.5">
                        <div className="font-mono text-[8.5px] tracking-[0.28em] text-faint">{k}</div>
                        <div className="mt-1 font-mono text-[12px] tracking-[0.08em] text-[#DFF6FB]">{v}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div>
                <div className="mb-4 font-mono text-[10px] tracking-[0.3em] text-faint">PERFORMANCE PROFILE — ILLUSTRATIVE</div>
                <div className="flex flex-col gap-4">
                  {ship.stats.map((st, si) => (
                    <div key={st.label}>
                      <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.24em]">
                        <span className="text-mist">{st.label}</span>
                        <span className="text-glow">{st.value}</span>
                      </div>
                      <div className="mt-1.5 h-[3px] w-full bg-line/80">
                        <motion.div
                          key={`${ship.id}-${st.label}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${st.value}%` }}
                          transition={{ duration: 0.9, delay: si * 0.08, ease }}
                          className="h-full bg-gradient-to-r from-glow/70 to-glow shadow-[0_0_10px_rgba(95,231,245,0.5)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-2.5 border border-amberx/25 bg-amberx/[0.05] px-4 py-3 font-mono text-[9px] tracking-[0.22em] text-amberx/90">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                    <path d="M8 1.5 15 14H1L8 1.5Z" />
                    <path d="M8 6.5v3.5M8 12v.2" strokeWidth="1.5" />
                  </svg>
                  CONCEPT DATA — FINAL VALUES SET DURING DEVELOPMENT
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
