"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../utils/cn";

/* ---------------- corner brackets ---------------- */
export function Corners({ className = "", tone = "border-glow/50" }: { className?: string; tone?: string }) {
  const c = cn("pointer-events-none absolute w-3.5 h-3.5", tone, className);
  return (
    <>
      <span aria-hidden className={cn(c, "top-0 left-0 border-t border-l")} />
      <span aria-hidden className={cn(c, "top-0 right-0 border-t border-r")} />
      <span aria-hidden className={cn(c, "bottom-0 left-0 border-b border-l")} />
      <span aria-hidden className={cn(c, "bottom-0 right-0 border-b border-r")} />
    </>
  );
}

/* ---------------- section header ---------------- */
export function SectionHead({
  no,
  eyebrow,
  title,
  intro,
  className,
}: {
  no: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-14 md:mb-20", className)}
    >
      <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.35em] text-glow/80">
        <span className="text-amberx">{no}</span>
        <span aria-hidden className="h-px w-10 bg-glow/40" />
        <span>{eyebrow}</span>
        <span aria-hidden className="h-1 w-1 rotate-45 bg-glow/70" />
      </div>
      <h2 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-semibold uppercase leading-[0.95] tracking-[0.04em] text-[#EAF6FA]">
        {title}
      </h2>
      {intro && <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-mist">{intro}</p>}
    </motion.div>
  );
}

/* ---------------- CTA buttons ---------------- */
export function Cta({
  children,
  variant = "primary",
  href,
  onClick,
  className,
}: {
  children: ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const base = cn(
    "clip-btn group/cta relative inline-flex items-center gap-3 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.22em] transition-all duration-300",
    variant === "primary"
      ? "bg-glow text-abyss hover:shadow-[0_0_32px_rgba(95,231,245,0.4)] hover:bg-[#8df0fa]"
      : "border border-glow/35 text-glow hover:border-glow/80 hover:bg-glow/10 hover:shadow-[0_0_24px_rgba(95,231,245,0.18)]",
    className
  );
  const arrow = (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={base}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={base}>
      {children}
      {arrow}
    </button>
  );
}

/* ---------------- follow-development modal (future integration) ---------------- */
export function FollowModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            aria-label="Close dialog"
            className="absolute inset-0 cursor-default bg-abyss/85 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="follow-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="clip-cut relative w-full max-w-lg border border-glow/25 bg-deep p-8 md:p-10"
          >
            <Corners />
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.3em] text-faint">
              <span>EXAGONSOFT // COMMS RELAY</span>
              <span className="text-amberx">CHANNEL 01</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-amberx animate-pulsedot" aria-hidden />
              <p className="font-mono text-xs tracking-[0.25em] text-amberx">TRANSMISSION CHANNEL — NOT YET ONLINE</p>
            </div>
            <h3 id="follow-title" className="mt-4 font-display text-3xl font-semibold uppercase tracking-[0.05em] text-[#EAF6FA]">
              Follow Development
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              The follow channel activates as VANTREL DRIFT moves through production. Development updates will be
              announced on this site. This preview build does not collect email addresses or personal data.
            </p>
            <div className="mt-6 border-t border-line pt-5 font-mono text-[10px] leading-relaxed tracking-[0.2em] text-faint">
              STATUS: IN DEVELOPMENT · PLATFORM: WINDOWS PC
              <br />
              TARGET WINDOW: Q4 2027 — SUBJECT TO CHANGE
            </div>
            <button
              type="button"
              onClick={onClose}
              className="clip-btn mt-8 bg-glow px-7 py-3 font-display text-sm font-semibold uppercase tracking-[0.22em] text-abyss transition hover:bg-[#8df0fa] hover:shadow-[0_0_28px_rgba(95,231,245,0.35)]"
            >
              UNDERSTOOD
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- wordmark emblem ---------------- */
export function Emblem({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path d="M20 2.5 35.5 11.4v17.2L20 37.5 4.5 28.6V11.4L20 2.5Z" stroke="#5FE7F5" strokeWidth="1.6" />
      <path d="M12.5 13.5 20 28l7.5-14.5" stroke="#5FE7F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 20h4M29 20h4" stroke="#5FE7F5" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}

/* ---------------- mono status chip ---------------- */
export function StatusChip({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "amber" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] tracking-[0.25em]",
        tone === "cyan" ? "border-glow/30 text-glow" : "border-amberx/40 text-amberx"
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", tone === "cyan" ? "bg-glow" : "bg-amberx animate-pulsedot")} aria-hidden />
      {children}
    </span>
  );
}
