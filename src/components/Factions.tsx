"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FACTIONS } from "../data";
import { cn } from "../utils/cn";
import { Corners, SectionHead } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

function stanceTone(stance: string) {
  if (stance.includes("ACCORD")) return { color: "#5FE7F5", sym: "▲" };
  if (stance.includes("TRADE") || stance.includes("WARY")) return { color: "#7DA2FF", sym: "◆" };
  if (stance.includes("TENSION") || stance.includes("EVADES")) return { color: "#F5B45F", sym: "◇" };
  return { color: "#FF7A59", sym: "▼" };
}

export default function Factions() {
  const [idx, setIdx] = useState(0);
  const f = FACTIONS[idx];
  const Emblem = f.emblem;

  return (
    <section id="factions" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow/20 to-transparent" />
      <AnimatePresence>
        <motion.div
          key={f.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          aria-hidden
          className="absolute inset-0"
          style={{ background: `radial-gradient(1000px 560px at 82% 18%, ${f.color}12, transparent 62%)` }}
        />
      </AnimatePresence>

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="04"
          eyebrow="POWERS OF THE DRIFT"
          title={
            <>
              Power is never
              <br />
              <span style={{ color: f.color }} className="transition-colors duration-700">uncontested.</span>
            </>
          }
          intro="Four powers hold the charted galaxy in uneasy balance. None of them will hand you a future — but all of them will pay for one. Relationships develop through your actions: contracts kept, cargo moved, rivals dismantled."
        />

        {/* selector */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4" role="tablist" aria-label="Faction selector">
          {FACTIONS.map((fac, i) => {
            const FEmb = fac.emblem;
            const active = i === idx;
            return (
              <motion.button
                key={fac.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIdx(i)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease }}
                className={cn(
                  "relative flex flex-col items-start gap-4 border p-5 text-left transition-all duration-300 md:p-6",
                  active ? "bg-white/[0.03]" : "border-white/[0.08] bg-hull/40 hover:bg-hull/70"
                )}
                style={active ? { borderColor: `${fac.color}99`, boxShadow: `0 0 32px ${fac.color}1f` } : undefined}
              >
                <FEmb className="h-11 w-11 transition-transform duration-500 hover:rotate-6" style={{ color: fac.color }} />
                <span>
                  <span className={cn("block font-display text-base font-semibold uppercase tracking-[0.14em] md:text-lg", active ? "text-[#EAF6FA]" : "text-mist")}>
                    {fac.name}
                  </span>
                  <span className="mt-1 block font-mono text-[8.5px] tracking-[0.26em] text-faint">
                    {fac.domain.toUpperCase()}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[2px] transition-all duration-500"
                  style={{ width: active ? "100%" : "0%", background: fac.color }}
                />
              </motion.button>
            );
          })}
        </div>

        {/* detail panel */}
        <div className="relative mt-6 min-h-[420px] overflow-hidden border border-white/10 bg-deep/70">
          <Corners tone="border-white/40" />
          <div aria-hidden className="scanlines absolute inset-0 opacity-60" />
          <AnimatePresence mode="wait">
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease }}
              className="relative"
            >
              {/* watermark emblem */}
              <Emblem
                aria-hidden
                className="animate-floaty pointer-events-none absolute -right-10 -top-10 h-64 w-64 opacity-[0.05] md:h-80 md:w-80"
                style={{ color: f.color }}
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: `linear-gradient(120deg, ${f.color}0f, transparent 45%)` }}
              />

              <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[1.25fr_1fr]">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.32em]" style={{ color: f.color }}>
                    FACTION 0{idx + 1} // {f.domain.toUpperCase()}
                  </div>
                  <h3
                    className="mt-3 font-display text-4xl font-bold uppercase tracking-[0.06em] md:text-5xl"
                    style={{ color: f.color }}
                  >
                    {f.name}
                  </h3>
                  <div className="mt-2 font-display text-lg font-medium uppercase tracking-[0.2em] text-mist">
                    {f.epithet}
                  </div>
                  <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-[#C3D6E2]">{f.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {f.focus.map((tag) => (
                      <span
                        key={tag}
                        className="border px-3.5 py-1.5 font-mono text-[9px] tracking-[0.26em]"
                        style={{ borderColor: `${f.color}55`, color: f.color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <div>
                    <div className="mb-4 font-mono text-[10px] tracking-[0.3em] text-faint">INFLUENCE PROFILE</div>
                    <div className="flex flex-col gap-3.5">
                      {f.influence.map((inf, ii) => (
                        <div key={inf.label}>
                          <div className="flex items-baseline justify-between font-mono text-[9.5px] tracking-[0.22em]">
                            <span className="text-mist">{inf.label}</span>
                            <span style={{ color: f.color }}>{inf.value}</span>
                          </div>
                          <div className="mt-1.5 h-[3px] bg-line/80">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${inf.value}%` }}
                              transition={{ duration: 0.8, delay: ii * 0.07, ease }}
                              className="h-full"
                              style={{ background: f.color, boxShadow: `0 0 10px ${f.color}80` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-3.5 font-mono text-[10px] tracking-[0.3em] text-faint">KNOWN STANCES</div>
                    <div className="flex flex-col gap-2.5">
                      {f.relations.map((r) => {
                        const t = stanceTone(r.stance);
                        return (
                          <div key={r.target} className="flex items-center justify-between border-b border-line/60 pb-2.5 font-mono text-[10px] tracking-[0.18em]">
                            <span className="text-[#C3D6E2]">{r.target}</span>
                            <span className="flex items-center gap-2" style={{ color: t.color }}>
                              <span aria-hidden className="text-[8px]">{t.sym}</span>
                              {r.stance}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-5 font-mono text-[9.5px] tracking-[0.22em] text-faint">
          FACTION IDENTITIES SHOWN AS CURRENTLY ESTABLISHED IN DEVELOPMENT — LORE REMAINS DELIBERATELY UNWRITTEN.
        </p>
      </div>
    </section>
  );
}
