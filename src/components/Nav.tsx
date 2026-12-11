"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data";
import { cn } from "../utils/cn";
import { Cta, Emblem } from "./ui";

export default function Nav({ onFollow }: { onFollow: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500",
          scrolled ? "border-b border-glow/10 bg-abyss/75 backdrop-blur-md" : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="group flex items-center gap-3.5" aria-label="VANTREL DRIFT — back to top">
            <Emblem className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[30deg]" />
            <span className="leading-none">
              <span className="block font-display text-lg font-bold uppercase tracking-[0.28em] text-[#EAF6FA]">
                Vantrel <span className="text-glow">Drift</span>
              </span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.42em] text-faint">EXAGONSOFT</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  "relative font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors duration-300",
                  active === l.id ? "text-glow" : "text-mist hover:text-[#EAF6FA]"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-3 top-1/2 h-1 w-1 -translate-y-1/2 rotate-45 transition-opacity duration-300",
                    active === l.id ? "bg-glow opacity-100" : "opacity-0"
                  )}
                />
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Cta variant="ghost" onClick={onFollow} className="px-5 py-2.5 text-xs">
                Follow Development
              </Cta>
            </div>
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 items-center justify-center border border-glow/25 text-glow transition hover:border-glow/70 hover:bg-glow/10 lg:hidden"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-5 bg-current transition-all duration-300",
                  open ? "rotate-45" : "-translate-y-[3.5px]"
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-5 bg-current transition-all duration-300",
                  open ? "-rotate-45" : "translate-y-[3.5px]"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-abyss/95 pt-[76px] backdrop-blur-xl lg:hidden"
          >
            <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
            <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center gap-1 px-8">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-line/70 py-4"
                >
                  <span className="font-mono text-[10px] tracking-[0.3em] text-amberx">0{i + 1}</span>
                  <span className="font-display text-3xl font-semibold uppercase tracking-[0.12em] text-[#EAF6FA] transition-colors group-hover:text-glow">
                    {l.label}
                  </span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="mt-8"
              >
                <Cta onClick={() => { setOpen(false); onFollow(); }}>Follow Development</Cta>
              </motion.div>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="relative flex items-center justify-between border-t border-glow/10 px-8 py-5 font-mono text-[10px] tracking-[0.3em] text-faint"
            >
              <span>IN DEVELOPMENT</span>
              <span>PC · TARGET 2027</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
