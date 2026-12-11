"use client";

import { motion } from "framer-motion";
import { DEV_ROWS } from "../data";
import { cn } from "../utils/cn";
import { Corners, SectionHead, StatusChip } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

const SIGNALS = [
  { id: "SIGNAL 01", label: "PRODUCTION UPDATE" },
  { id: "SIGNAL 02", label: "SYSTEMS DEEP-DIVE" },
  { id: "SIGNAL 03", label: "FIRST CAPTURE REVEAL" },
];

export default function Development() {
  return (
    <section id="development" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-0 bg-deep/50" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow/20 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="07"
          eyebrow="DEVELOPMENT"
          title={
            <>
              An universe
              <br />
              in the <span className="text-glow">making.</span>
            </>
          }
          intro="VANTREL DRIFT is being built deliberately, in the open where it matters. This page is the project's public face — and it will grow as the game does."
        />

        <div className="grid gap-10 xl:grid-cols-12">
          {/* status sheet */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="xl:col-span-5"
          >
            <div className="relative border border-glow/15 bg-abyss/70 p-7 md:p-9">
              <Corners />
              <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.3em] text-faint">
                <span>PROJECT SHEET // VD-001</span>
                <span className="text-glow">LIVE</span>
              </div>
              <dl className="mt-6">
                {DEV_ROWS.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-line/70 py-4 last:border-b-0">
                    <dt className="font-mono text-[10px] tracking-[0.26em] text-faint">{r.label}</dt>
                    <dd
                      className={cn(
                        "text-right font-display text-base font-semibold uppercase tracking-[0.14em] md:text-lg",
                        r.tone === "amber" ? "text-amberx" : "text-[#EAF6FA]"
                      )}
                    >
                      {r.label === "CURRENT STATUS" && (
                        <span aria-hidden className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-amberx align-middle animate-pulsedot" />
                      )}
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <StatusChip tone="amber">IN DEVELOPMENT</StatusChip>
                <StatusChip>WINDOWS PC</StatusChip>
                <StatusChip>TARGET Q4 2027</StatusChip>
              </div>
            </div>
            <p className="mt-5 border-l-2 border-amberx/50 bg-amberx/[0.04] py-3 pl-4 pr-3 text-[12.5px] leading-relaxed text-mist">
              Features, systems, artwork, and release timing may evolve during development. The Q4 2027 window is a
              target, not a commitment — nothing on this page represents final product specification.
            </p>
          </motion.div>

          {/* dev log */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="xl:col-span-7"
          >
            <div className="relative border border-glow/15 bg-deep/60">
              <Corners />
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-glow/10 px-6 py-4 font-mono text-[9.5px] tracking-[0.28em]">
                <span className="text-glow">DEV LOG // TRANSMISSION QUEUE</span>
                <span className="flex items-center gap-2 text-amberx">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amberx animate-pulsedot" />
                  CHANNEL 01 — STANDBY
                </span>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-col items-center border border-dashed border-glow/25 bg-abyss/40 px-6 py-12 text-center">
                  <svg viewBox="0 0 48 48" className="h-12 w-12 text-glow/60" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                    <circle cx="24" cy="24" r="20" strokeDasharray="4 6" />
                    <path d="M24 10v14l9 6" />
                  </svg>
                  <div className="mt-5 font-display text-2xl font-semibold uppercase tracking-[0.16em] text-[#EAF6FA]">
                    No entries queued
                  </div>
                  <p className="mt-3 max-w-md text-[13px] leading-relaxed text-mist">
                    Development updates will be broadcast here as production reaches shareable milestones. The channel
                    opens when ExagonSoft is ready to show you the Drift.
                  </p>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {SIGNALS.map((s) => (
                    <div key={s.id} className="group border border-dashed border-line bg-hull/30 px-4 py-4 transition-colors duration-300 hover:border-glow/30">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8.5px] tracking-[0.26em] text-faint">{s.id}</span>
                        <svg viewBox="0 0 14 16" className="h-3.5 w-3.5 text-faint transition-colors group-hover:text-amberx" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                          <rect x="2" y="7" width="10" height="7.5" />
                          <path d="M4.5 7V4.8a2.5 2.5 0 0 1 5 0V7" />
                        </svg>
                      </div>
                      <div className="mt-2 font-mono text-[10px] tracking-[0.18em] text-mist">{s.label}</div>
                      <div className="mt-1.5 font-mono text-[8.5px] tracking-[0.24em] text-amberx/70">ENCRYPTED // PENDING</div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[9px] leading-relaxed tracking-[0.22em] text-faint">
                  NO MILESTONES, QUOTES, OR STATISTICS ARE PUBLISHED UNTIL THEY ARE REAL.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
