"use client";

import { motion } from "framer-motion";
import { PILLARS } from "../data";
import { cn } from "../utils/cn";
import { Corners, SectionHead } from "./ui";

export default function Pillars() {
  return (
    <section id="gameplay" className="relative py-28 md:py-40">
      <div aria-hidden className="absolute right-0 top-0 h-[460px] w-[460px] rounded-full bg-electric/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="02"
          eyebrow="GAMEPLAY PILLARS"
          title={
            <>
              Choose <span className="text-glow">your path.</span>
            </>
          }
          intro="No class selection. No prescribed career. Six disciplines, one galaxy — your decisions determine which of them defines you, and which merely pay the bills."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {PILLARS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={cn("group relative overflow-hidden border border-white/[0.07] bg-hull", p.span, p.offset, p.aspect)}
            >
              <img
                src={p.img}
                alt={`${p.title} — concept artwork`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-abyss/5" />
              <div aria-hidden className="absolute inset-0 bg-glow/[0.07] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div aria-hidden className="absolute inset-0 border border-glow/0 transition-all duration-500 group-hover:border-glow/40" />
              <Corners className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* watermark index */}
              <span
                aria-hidden
                className="absolute right-4 top-2 font-display text-[5.2rem] font-bold leading-none text-white/[0.06] transition-colors duration-500 group-hover:text-glow/15"
              >
                {p.num}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.3em] text-glow/85">
                  <span aria-hidden className="h-px w-7 bg-glow/60 transition-all duration-500 group-hover:w-12" />
                  {p.tags.join("  /  ")}
                </div>
                <h3 className="mt-3 font-display text-4xl font-semibold uppercase tracking-[0.1em] text-[#EAF6FA] transition-colors duration-300 group-hover:text-glow md:text-5xl">
                  {p.title}
                </h3>
                <p className="mt-2.5 max-w-md text-[13.5px] leading-relaxed text-mist">{p.desc}</p>
                <div className="mt-4 flex items-center gap-3 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <svg viewBox="0 0 20 10" className="h-2.5 w-5 text-glow" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                    <path d="M0 5h17M13 1l4 4-4 4" />
                  </svg>
                  <span className="font-mono text-[9px] tracking-[0.3em] text-glow">DISCIPLINE {p.num} OF 06</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
