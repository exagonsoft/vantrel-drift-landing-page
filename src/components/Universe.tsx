"use client";

import { useState, type FC, type SVGProps } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MAP_EDGES, MAP_REGIONS, MAP_SYSTEMS, SEC_COLOR, TRADE_ROUTE } from "../data";
import { Corners, SectionHead } from "./ui";

/* ------- highlight icons ------- */
type IP = SVGProps<SVGSVGElement>;
const IcoExplore: FC<IP> = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2.2 5-5 2.2 2.2-5 5-2.2Z" />
    <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2" opacity="0.6" />
  </svg>
);
const IcoEconomy: FC<IP> = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
    <path d="M3 21h18" />
    <path d="M6 21v-8M11 21V7M16 21v-5M21 21V10" opacity="0" />
    <path d="M6 17v-4M11 17V9M16 17v-6" />
    <path d="m5 8 5-4 4 3 5-4" />
    <path d="M18 3h1.5v1.8" opacity="0.7" />
  </svg>
);
const IcoFaction: FC<IP> = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
    <path d="M5 21V3" />
    <path d="M5 4h13l-2.6 3.5L18 11H5" />
    <path d="M9 21v-4h5v4" opacity="0.7" />
  </svg>
);
const IcoDanger: FC<IP> = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
    <path d="M12 3 22 20H2L12 3Z" />
    <path d="M12 9.5v5" />
    <path d="M12 17.2v.3" strokeWidth="2" />
  </svg>
);

const HIGHLIGHTS = [
  { icon: IcoExplore, title: "EXPLORATION", desc: "Connected star systems, hidden locations, anomalies, and derelicts waiting off the charted lanes." },
  { icon: IcoEconomy, title: "DYNAMIC ECONOMY", desc: "Commodity prices respond to supply, demand, conflict, and the cargo you choose to move." },
  { icon: IcoFaction, title: "FACTION INFLUENCE", desc: "Four powers press their claims across the chart. Borders move — and opportunities move with them." },
  { icon: IcoDanger, title: "DANGEROUS FRONTIER", desc: "Beyond the secured lanes, security ratings fall, patrols vanish, and the odds belong to no one." },
];

const sysById = Object.fromEntries(MAP_SYSTEMS.map((s) => [s.id, s]));
const routeSet = new Set(
  TRADE_ROUTE.slice(0, -1).map((id, i) => `${id}|${TRADE_ROUTE[i + 1]}`)
);
const isRouteEdge = (a: string, b: string) => routeSet.has(`${a}|${b}`) || routeSet.has(`${b}|${a}`);

export default function Universe() {
  const [selected, setSelected] = useState("khyral");
  const [hovered, setHovered] = useState<string | null>(null);
  const sel = sysById[selected];

  return (
    <section id="universe" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
      <div aria-hidden className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-glow/[0.05] blur-[130px]" />
      <div aria-hidden className="absolute -right-40 bottom-10 h-[420px] w-[420px] rounded-full bg-vio/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="01"
          eyebrow="THE UNIVERSE"
          title={
            <>
              One galaxy.
              <br />
              <span className="text-glow">Infinite possibilities.</span>
            </>
          }
          intro="The Drift is a web of gate-linked star systems — charter lanes and contested borders, trade hubs and lawless dark. Every system breathes with its own economy, patrols, and ambitions. Chart the routes others won't. Profit where others fear to fly."
        />

        <div className="grid gap-10 xl:grid-cols-12">
          {/* highlights */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 xl:col-span-4"
          >
            {HIGHLIGHTS.map((h, i) => (
              <div
                key={h.title}
                className="group flex gap-5 border border-transparent border-l-2 border-l-line bg-hull/40 p-6 transition-all duration-300 hover:border-glow/20 hover:border-l-glow hover:bg-hull/80 hover:translate-x-1"
              >
                <h.icon className="h-8 w-8 shrink-0 text-glow/80 transition-colors duration-300 group-hover:text-glow" />
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-amberx">0{i + 1}</span>
                    <h3 className="font-display text-xl font-semibold uppercase tracking-[0.14em] text-[#EAF6FA]">{h.title}</h3>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-mist">{h.desc}</p>
                </div>
              </div>
            ))}
            <p className="mt-3 font-mono text-[9.5px] leading-relaxed tracking-[0.2em] text-faint">
              GALACTIC MAP SHOWN HERE IS A WEBSITE DEMONSTRATION — NOT A CLAIM OF IN-GAME FEATURES OR INTERFACE.
            </p>
          </motion.div>

          {/* galactic map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-glow/15 bg-deep/70 xl:col-span-8"
          >
            <Corners />
            <div className="flex items-center justify-between border-b border-glow/10 px-5 py-3.5 font-mono text-[9.5px] tracking-[0.28em] text-faint">
              <span>GALACTIC CHART // CHARTERED SPACE v0.4</span>
              <span className="hidden text-amberx/80 sm:block">47 SYSTEMS · 5 REGIONS</span>
            </div>

            <div className="relative">
              <svg viewBox="0 0 900 640" className="h-auto w-full" role="img" aria-label="Stylized map of the Vantrel Drift galaxy">
                {/* regions */}
                {MAP_REGIONS.map((r) => (
                  <g key={r.name}>
                    <path d={r.d} fill={r.color} fillOpacity="0.045" stroke={r.color} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 7" />
                    <text
                      x={r.name === "THE DRIFT" ? 480 : r.name === "CORE EXPANSE" ? 268 : r.name === "VAELOR REACH" ? 655 : r.name === "NYX VEIL" ? 162 : 705}
                      y={r.name === "THE DRIFT" ? 355 : r.name === "CORE EXPANSE" ? 262 : r.name === "VAELOR REACH" ? 165 : r.name === "NYX VEIL" ? 500 : 512}
                      textAnchor="middle"
                      fill={r.color}
                      fillOpacity="0.5"
                      fontSize="10"
                      letterSpacing="3.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {r.name}
                    </text>
                  </g>
                ))}

                {/* routes */}
                {MAP_EDGES.map(([a, b]) => {
                  const sa = sysById[a];
                  const sb = sysById[b];
                  const route = isRouteEdge(a, b);
                  const activeEdge = selected === a || selected === b;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={sa.x}
                      y1={sa.y}
                      x2={sb.x}
                      y2={sb.y}
                      stroke={route ? "#F5B45F" : activeEdge ? "#5FE7F5" : "#5FE7F5"}
                      strokeOpacity={route ? 0.55 : activeEdge ? 0.5 : 0.14}
                      strokeWidth={route ? 1.3 : activeEdge ? 1.2 : 1}
                      strokeDasharray={route ? "5 6" : undefined}
                      className={route ? "animate-dashflow" : undefined}
                    />
                  );
                })}

                {/* systems */}
                {MAP_SYSTEMS.map((s) => {
                  const c = SEC_COLOR[s.sec];
                  const isSel = selected === s.id;
                  const isHov = hovered === s.id;
                  return (
                    <g
                      key={s.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`${s.name} — ${s.sec.toLowerCase()} system, ${s.faction}`}
                      className="cursor-pointer outline-none"
                      onMouseEnter={() => setHovered(s.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(s.id)}
                      onBlur={() => setHovered(null)}
                      onClick={() => setSelected(s.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelected(s.id);
                        }
                      }}
                    >
                      <circle cx={s.x} cy={s.y} r="16" fill="transparent" />
                      {s.hub && <circle cx={s.x} cy={s.y} r="9" fill="none" stroke={c} strokeOpacity="0.6" className="ring-ping" />}
                      {s.sec === "RESTRICTED" ? (
                        <rect x={s.x - 4} y={s.y - 4} width="8" height="8" transform={`rotate(45 ${s.x} ${s.y})`} fill={c} fillOpacity={isSel || isHov ? 1 : 0.85} />
                      ) : (
                        <circle cx={s.x} cy={s.y} r={s.hub ? 5 : 3.6} fill={c} fillOpacity={isSel || isHov ? 1 : 0.85} />
                      )}
                      {(isSel || isHov) && <circle cx={s.x} cy={s.y} r="11" fill="none" stroke={c} strokeOpacity="0.9" strokeWidth="1.2" />}
                      {isSel && (
                        <>
                          <path d={`M${s.x - 17} ${s.y}h6M${s.x + 11} ${s.y}h6M${s.x} ${s.y - 17}v6M${s.x} ${s.y + 11}v6`} stroke={c} strokeWidth="1.1" />
                        </>
                      )}
                      <text
                        x={s.x + 12}
                        y={s.y + 3.5}
                        fontSize="9"
                        letterSpacing="1.2"
                        fontFamily="JetBrains Mono, monospace"
                        fill={isSel || isHov ? "#DFF6FB" : "#7BA6B8"}
                        fillOpacity={isSel || isHov ? 1 : 0.72}
                      >
                        {s.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* hover tooltip */}
              <AnimatePresence>
                {hovered && hovered !== selected && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    style={{ left: `${(sysById[hovered].x / 900) * 100}%`, top: `${(sysById[hovered].y / 640) * 100}%` }}
                    className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[140%] whitespace-nowrap border border-glow/30 bg-abyss/95 px-3 py-2 font-mono text-[10px] tracking-[0.18em]"
                  >
                    <span className="text-[#EAF6FA]">{sysById[hovered].name}</span>
                    <span className="mx-2 text-faint">/</span>
                    <span style={{ color: SEC_COLOR[sysById[hovered].sec] }}>{sysById[hovered].sec}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* legend */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-glow/10 px-5 py-3.5 font-mono text-[9px] tracking-[0.24em] text-faint">
              {(["SECURED", "CONTESTED", "FRONTIER", "LAWLESS"] as const).map((k) => (
                <span key={k} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: SEC_COLOR[k] }} />
                  {k}
                </span>
              ))}
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45" style={{ background: SEC_COLOR.RESTRICTED }} />
                RESTRICTED ◇
              </span>
              <span className="ml-auto hidden items-center gap-2 md:flex">
                <span className="h-px w-6 bg-amberx/70" style={{ borderTop: "1px dashed" }} />
                TRADE SPINE
              </span>
            </div>

            {/* selected system detail */}
            <div className="border-t border-glow/10 bg-abyss/50 px-5 py-5 md:px-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sel.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end"
                >
                  <div>
                    <div className="font-mono text-[9.5px] tracking-[0.3em] text-faint">
                      SYS {String(MAP_SYSTEMS.indexOf(sel) + 1).padStart(2, "0")} // {sel.kind.toUpperCase()}
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold uppercase tracking-[0.12em] text-[#EAF6FA]">
                      {sel.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-mist">{sel.desc}</p>
                  </div>
                  <div className="flex gap-6 font-mono text-[10px] tracking-[0.2em]">
                    <div>
                      <div className="text-faint">SECURITY</div>
                      <div className="mt-1.5" style={{ color: SEC_COLOR[sel.sec] }}>
                        {sel.sec}
                      </div>
                    </div>
                    <div>
                      <div className="text-faint">CONTROL</div>
                      <div className="mt-1.5 text-[#DFF6FB]">{sel.faction.toUpperCase()}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
