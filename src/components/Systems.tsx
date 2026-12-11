"use client";

import { motion } from "framer-motion";
import { SYSTEMS } from "../data";
import { Corners, SectionHead } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

const FIT_SLOTS = [
  { slot: "HARDPOINT 1", mod: "S2 PULSE LASER", state: "ONLINE", tone: "#5FE7F5" },
  { slot: "HARDPOINT 2", mod: "S1 RAILGUN", state: "ONLINE", tone: "#5FE7F5" },
  { slot: "UTILITY", mod: "SHIELD BOOSTER II", state: "FITTED", tone: "#7DA2FF" },
  { slot: "UTILITY", mod: "EXPANDED CARGO", state: "FITTED", tone: "#7DA2FF" },
  { slot: "MODULE", mod: "EMPTY SOCKET", state: "—", tone: "#4D6A80" },
  { slot: "MODULE", mod: "EMPTY SOCKET", state: "—", tone: "#4D6A80" },
];

const CONTACTS = [
  { id: "TRK-041", label: "CORSAIR-CLASS", stance: "HOSTILE", tone: "#FF7A59" },
  { id: "TRK-042", label: "HAULER CONVOY", stance: "NEUTRAL", tone: "#5FE7F5" },
  { id: "TRK-043", label: "UNKNOWN SIGNATURE", stance: "SCANNING", tone: "#F5B45F" },
];

const CONTRACTS = [
  { name: "ESCORT — AURELIA → KHYRAL", pay: "14,200 CR", risk: "LOW", tone: "#5FE7F5" },
  { name: "HAUL — RESTRICTED CARGO", pay: "38,500 CR", risk: "HIGH", tone: "#F5B45F" },
  { name: "HUNT — FURNACE BELT RAIDERS", pay: "52,000 CR", risk: "SEVERE", tone: "#FF7A59" },
];

const SKILLS = [
  { code: "GUN", v: 62, x: 12 },
  { code: "NAV", v: 48, x: 37 },
  { code: "IND", v: 35, x: 62 },
  { code: "CMD", v: 21, x: 87 },
];

const BARS = [
  { label: "HULL", v: 86 },
  { label: "SHD", v: 64 },
  { label: "PWR", v: 71 },
  { label: "CRG", v: 42 },
];

export default function Systems() {
  return (
    <section id="systems" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow/20 to-transparent" />
      <div aria-hidden className="absolute -right-40 top-40 h-[480px] w-[480px] rounded-full bg-vio/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="05"
          eyebrow="GAME SYSTEMS"
          title={
            <>
              Every decision
              <br />
              has <span className="text-glow">weight.</span>
            </>
          }
          intro="Beneath the cockpit sits a deep simulation. Fit the ship. Train the pilot. Honor the contract. The galaxy keeps score — and nothing you do is forgotten by the market, the factions, or the void."
        />

        <div className="grid gap-10 xl:grid-cols-12">
          {/* systems list */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="xl:col-span-4"
          >
            <div className="flex flex-col">
              {SYSTEMS.map((s, i) => (
                <div
                  key={s.code}
                  className="group flex gap-4 border-b border-line/70 py-4 transition-all duration-300 hover:border-glow/30 hover:pl-2"
                >
                  <span className="pt-0.5 font-mono text-[9.5px] tracking-[0.2em] text-amberx">{s.code}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-[#EAF6FA] transition-colors group-hover:text-glow">
                      <span className="mr-2 font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                      {s.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-mist">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 font-mono text-[9.5px] leading-relaxed tracking-[0.2em] text-faint">
              THE CONSOLE SHOWN IS A CONCEPTUAL INTERFACE MOCKUP INSPIRED BY THE GAME'S UI DIRECTION — NOT FINAL IN-GAME FOOTAGE.
            </p>
          </motion.div>

          {/* tactical console */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="relative border border-glow/15 bg-abyss xl:col-span-8"
          >
            <Corners />
            <div aria-hidden className="scanlines pointer-events-none absolute inset-0 z-10 opacity-70" />
            <div aria-hidden className="animate-scanline pointer-events-none absolute inset-x-0 z-10 h-14 bg-gradient-to-b from-transparent via-glow/[0.05] to-transparent" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-glow/10 bg-deep/80 px-5 py-3.5 font-mono text-[9.5px] tracking-[0.26em]">
              <span className="text-glow">VD-OS // TACTICAL FRAMEWORK — CONCEPT 0.9</span>
              <span className="border border-amberx/40 px-2.5 py-1 text-[8.5px] text-amberx">UNVERIFIED BUILD</span>
            </div>

            <div className="grid md:grid-cols-3 md:divide-x md:divide-glow/10">
              {/* fitting */}
              <div className="p-5 md:p-6">
                <div className="font-mono text-[9px] tracking-[0.3em] text-faint">MODULE::FITTING</div>
                <div className="mt-1 font-display text-lg font-semibold tracking-[0.12em] text-[#EAF6FA]">SV-9 KESTREL</div>
                <div className="mt-4 flex flex-col gap-2.5">
                  {FIT_SLOTS.map((s, si) => (
                    <div key={`${s.slot}-${si}`} className="flex items-center gap-3 border border-line/60 bg-hull/40 px-3 py-2.5 transition-colors hover:border-glow/25">
                      <span aria-hidden className="h-2 w-2 rotate-45 border" style={{ borderColor: s.tone, background: s.state === "—" ? "transparent" : `${s.tone}30` }} />
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[8px] tracking-[0.24em] text-faint">{s.slot}</div>
                        <div className="truncate font-mono text-[10.5px] tracking-[0.1em] text-[#C3D6E2]">{s.mod}</div>
                      </div>
                      <span className="font-mono text-[8px] tracking-[0.2em]" style={{ color: s.tone }}>
                        {s.state}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between font-mono text-[8.5px] tracking-[0.22em] text-faint">
                    <span>POWER GRID</span>
                    <span className="text-glow">68 / 80 MW</span>
                  </div>
                  <div className="mt-1.5 h-[3px] bg-line">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease }}
                      className="h-full bg-glow/80"
                    />
                  </div>
                </div>
              </div>

              {/* radar */}
              <div className="border-t border-glow/10 p-5 md:border-t-0 md:p-6">
                <div className="font-mono text-[9px] tracking-[0.3em] text-faint">MODULE::SCAN</div>
                <div className="relative mx-auto mt-4 aspect-square w-full max-w-[230px]">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                    {[46, 31, 16].map((r) => (
                      <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#5FE7F5" strokeOpacity="0.18" strokeWidth="0.6" />
                    ))}
                    <path d="M50 2v96M2 50h96" stroke="#5FE7F5" strokeOpacity="0.12" strokeWidth="0.5" />
                    <path d="M16 16l6 6M84 16l-6 6M16 84l6-6M84 84l-6-6" stroke="#5FE7F5" strokeOpacity="0.25" strokeWidth="0.6" />
                    <circle cx="50" cy="50" r="1.6" fill="#5FE7F5" />
                  </svg>
                  <div
                    aria-hidden
                    className="animate-sweep absolute inset-0 rounded-full"
                    style={{ background: "conic-gradient(from 0deg, rgba(95,231,245,0.28), rgba(95,231,245,0.05) 65deg, transparent 90deg)" }}
                  />
                  <span aria-hidden className="animate-blink absolute left-[26%] top-[34%] h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,122,89,0.9)]" />
                  <span aria-hidden className="animate-blink absolute left-[68%] top-[58%] h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_8px_rgba(95,231,245,0.9)]" style={{ animationDelay: "0.4s" }} />
                  <span aria-hidden className="animate-blink absolute left-[55%] top-[22%] h-1.5 w-1.5 rounded-full bg-amberx shadow-[0_0_8px_rgba(245,180,95,0.9)]" style={{ animationDelay: "0.8s" }} />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  {CONTACTS.map((c) => (
                    <div key={c.id} className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em]">
                      <span className="text-faint">
                        {c.id} <span className="text-[#C3D6E2]">// {c.label}</span>
                      </span>
                      <span style={{ color: c.tone }}>{c.stance}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 border-t border-line/60 pt-3 font-mono text-[9.5px] tracking-[0.14em] text-glow/90">
                  <span className="animate-typelog inline-block align-bottom">» SCANNING SECTOR 7G ... 3 CONTACTS MARKED</span>
                  <span className="animate-blink text-glow">▊</span>
                </div>
              </div>

              {/* contracts + skills */}
              <div className="border-t border-glow/10 p-5 md:border-t-0 md:p-6">
                <div className="font-mono text-[9px] tracking-[0.3em] text-faint">MODULE::CONTRACTS</div>
                <div className="mt-3.5 flex flex-col gap-2.5">
                  {CONTRACTS.map((c) => (
                    <div key={c.name} className="border border-line/60 bg-hull/40 px-3 py-2.5 transition-colors hover:border-amberx/30">
                      <div className="font-mono text-[9.5px] tracking-[0.1em] text-[#C3D6E2]">{c.name}</div>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[8.5px] tracking-[0.2em]">
                        <span className="text-amberx">{c.pay}</span>
                        <span style={{ color: c.tone }}>RISK: {c.risk}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 font-mono text-[9px] tracking-[0.3em] text-faint">MODULE::APTITUDES</div>
                <svg viewBox="0 0 100 34" className="mt-3 w-full" aria-label="Pilot aptitude progression mockup">
                  <path d="M12 26 37 14 62 22 87 8" fill="none" stroke="#5FE7F5" strokeOpacity="0.35" strokeWidth="0.7" />
                  {SKILLS.map((s) => (
                    <g key={s.code}>
                      <circle cx={s.x} cy={s.code === "GUN" ? 26 : s.code === "NAV" ? 14 : s.code === "IND" ? 22 : 8} r="2.4" fill="#04070D" stroke="#5FE7F5" strokeWidth="0.9" />
                      <circle cx={s.x} cy={s.code === "GUN" ? 26 : s.code === "NAV" ? 14 : s.code === "IND" ? 22 : 8} r="0.9" fill="#5FE7F5" />
                      <text x={s.x} y="33" textAnchor="middle" fontSize="4.4" letterSpacing="0.8" fill="#8FA9BC" fontFamily="JetBrains Mono, monospace">
                        {s.code} {s.v}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* status strip */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 border-t border-glow/10 bg-deep/60 px-5 py-4 md:grid-cols-4 md:px-6">
              {BARS.map((b, i) => (
                <div key={b.label}>
                  <div className="flex justify-between font-mono text-[8.5px] tracking-[0.24em] text-faint">
                    <span>{b.label}</span>
                    <span className="text-glow">{b.v}%</span>
                  </div>
                  <div className="mt-1.5 h-[3px] bg-line">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.1, ease }}
                      className="h-full bg-gradient-to-r from-glow/60 to-glow"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
