"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { NAV_LINKS } from "../data";
import { Cta, Emblem, StatusChip } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function FinalCta({ onFollow }: { onFollow: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  return (
    <section ref={ref} className="relative flex min-h-[92vh] items-end overflow-hidden" aria-label="Follow development">
      <motion.div style={reduced ? undefined : { y: imgY }} className="absolute inset-0" aria-hidden>
        <img
          src="/images/cta-star.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-[115%] w-full object-cover object-center"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-abyss to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#020409] via-[#020409]/70 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-abyss/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-28 pt-48 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.4em] text-glow">
            <span aria-hidden className="h-px w-12 bg-glow/60" />
            FINAL TRANSMISSION // OUTBOUND
          </div>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-bold uppercase leading-[0.95] tracking-[0.03em] text-[#EAF6FA]">
            Your journey begins
            <br />
            in the <span className="glow-text text-glow">Drift.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-mist md:text-base">
            Explore the universe. Shape your destiny. Follow the development of VANTREL DRIFT.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Cta onClick={onFollow}>Follow Development</Cta>
            <Cta
              variant="ghost"
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            >
              Back to Top
            </Cta>
          </div>
          <div className="mt-10 font-mono text-[9.5px] tracking-[0.3em] text-faint">
            NAV LOCK 47.221 / -12.084 · DRIFT BOUNDARY · SIGNAL OPEN
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const CHANNELS = [
  { name: "COMMS RELAY", tag: "X / TWITTER" },
  { name: "VIDEO FEED", tag: "YOUTUBE" },
  { name: "COMMUNITY LINK", tag: "DISCORD" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-glow/10 bg-[#020409]">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-16 md:px-14">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div>
            <a href="#top" className="flex items-center gap-3.5" aria-label="VANTREL DRIFT — back to top">
              <Emblem className="h-10 w-10" />
              <span className="leading-none">
                <span className="block font-display text-xl font-bold uppercase tracking-[0.26em] text-[#EAF6FA]">
                  Vantrel <span className="text-glow">Drift</span>
                </span>
                <span className="mt-1 block font-mono text-[9px] tracking-[0.4em] text-faint">EXAGONSOFT</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-mist">
              A single-player space RPG of exploration, trade, combat, industry, and galactic strategy. Developed by
              ExagonSoft.
            </p>
            <div className="mt-5">
              <StatusChip tone="amber">IN DEVELOPMENT · Q4 2027 TARGET</StatusChip>
            </div>
          </div>

          <nav aria-label="Footer">
            <div className="font-mono text-[10px] tracking-[0.32em] text-faint">NAVIGATE</div>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="group flex items-center gap-2.5 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-mist transition-colors hover:text-glow"
                  >
                    <span aria-hidden className="h-px w-0 bg-glow transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="font-mono text-[10px] tracking-[0.32em] text-faint">PROJECT</div>
            <dl className="mt-5 flex flex-col gap-3 font-mono text-[10.5px] tracking-[0.16em]">
              {[
                ["DEVELOPER", "EXAGONSOFT"],
                ["PLATFORM", "WINDOWS PC"],
                ["GENRE", "SINGLE-PLAYER SPACE RPG"],
                ["STATUS", "IN DEVELOPMENT"],
                ["TARGET", "Q4 2027 — SUBJECT TO CHANGE"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line/50 pb-2.5">
                  <dt className="text-faint">{k}</dt>
                  <dd className="text-right text-[#C3D6E2]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.32em] text-faint">CHANNELS</div>
            <ul className="mt-5 flex flex-col gap-3">
              {CHANNELS.map((c) => (
                <li key={c.name} className="flex items-center justify-between border border-dashed border-line bg-hull/20 px-4 py-3">
                  <span>
                    <span className="block font-display text-sm font-semibold uppercase tracking-[0.14em] text-mist">{c.name}</span>
                    <span className="mt-0.5 block font-mono text-[8.5px] tracking-[0.26em] text-faint">{c.tag}</span>
                  </span>
                  <span className="font-mono text-[8.5px] tracking-[0.26em] text-amberx/80">OFFLINE</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[8.5px] leading-relaxed tracking-[0.2em] text-faint">
              SOCIAL CHANNELS OPEN WITH THE FIRST DEVELOPMENT UPDATES. NO ACCOUNTS EXIST YET.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line/60 pt-7 font-mono text-[9.5px] tracking-[0.2em] text-faint md:flex-row md:items-center">
          <span>© 2026 EXAGONSOFT — ALL RIGHTS RESERVED</span>
          <span className="leading-relaxed">
            PRIVACY POLICY <span className="text-glow/60">[SOON]</span> · TERMS OF USE <span className="text-glow/60">[SOON]</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
