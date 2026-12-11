"use client";

import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY, type GalleryItem } from "../data";
import { cn } from "../utils/cn";
import { Corners, SectionHead } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

const FILTERS = [
  { id: "all", label: "ALL" },
  { id: "art", label: "CONCEPT ART" },
  { id: "ships", label: "SHIPS" },
  { id: "env", label: "ENVIRONMENTS" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const CAT_LABEL: Record<GalleryItem["cat"], string> = {
  art: "CONCEPT ART",
  ships: "SHIP STUDY",
  env: "ENVIRONMENT",
};

export default function Gallery() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [trailerNote, setTrailerNote] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const items = useMemo(
    () =>
      filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter),
    [filter],
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + items.length) % items.length,
      );
    },
    [items.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <section id="media" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow/20 to-transparent"
      />
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 h-[440px] w-[440px] rounded-full bg-glow/[0.04] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-14">
        <SectionHead
          no="06"
          eyebrow="MEDIA ARCHIVE"
          title={
            <>
              Transmissions
              <br />
              from the <span className="text-glow">Drift.</span>
            </>
          }
          intro="A first look at the universe taking shape. In-game screenshots will be published once capture is approved — every frame on this page is clearly marked concept or placeholder artwork."
        />

        {/* Trailer feature */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          onViewportEnter={() => {
            videoRef.current?.play().catch(console.warn);
          }}
          onViewportLeave={() => {
            const video = videoRef.current;

            if (video) {
              video.pause();
              video.currentTime = 0;
            }
          }}
          className="group relative mb-14 overflow-hidden border border-glow/15"
        >
          <Corners />

          <div className="relative aspect-video max-h-[620px] w-full overflow-hidden">
            <video
              ref={videoRef}
              src="/videos/gemini-omni-1.2-flash_a_It_needs_to_be_at_le.mp4"
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/20 to-abyss/40"
            />
          </div>
        </motion.div>

        {/* filters */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Gallery filter"
        >
          {FILTERS.map((f) => {
            const count =
              f.id === "all"
                ? GALLERY.length
                : GALLERY.filter((g) => g.cat === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "border px-4 py-2 font-mono text-[10px] tracking-[0.24em] transition-all duration-300",
                  filter === f.id
                    ? "border-glow/70 bg-glow/10 text-glow shadow-[0_0_18px_rgba(95,231,245,0.15)]"
                    : "border-white/10 text-mist hover:border-glow/35 hover:text-[#EAF6FA]",
                )}
              >
                {f.label} <span className="text-faint">[{count}]</span>
              </button>
            );
          })}
          <span className="ml-auto hidden font-mono text-[9px] tracking-[0.22em] text-faint md:block">
            SCREENSHOTS PENDING IN-GAME CAPTURE
          </span>
        </div>

        {/* grid */}
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="columns-2 gap-4 md:columns-3 xl:columns-4 [column-fill:_balance]"
        >
          {items.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden border border-white/[0.07] text-left transition-colors duration-300 hover:border-glow/40"
              aria-label={`Open ${g.title}`}
            >
              <img
                src={g.src}
                alt={g.title}
                loading="lazy"
                decoding="async"
                className={cn(
                  "w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]",
                  g.tall ? "aspect-[3/4]" : "aspect-[4/3]",
                )}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95"
              />
              <span className="absolute left-3.5 top-3.5 border border-glow/30 bg-abyss/70 px-2.5 py-1 font-mono text-[8px] tracking-[0.26em] text-glow backdrop-blur-sm">
                {CAT_LABEL[g.cat]}
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-4">
                <span className="block font-display text-sm font-semibold uppercase tracking-[0.1em] text-[#EAF6FA]">
                  {g.title}
                </span>
                <span className="mt-1 block font-mono text-[8px] tracking-[0.2em] text-faint opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {g.note.toUpperCase()} — CLICK TO ENLARGE
                </span>
              </span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && items[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-abyss/95 p-5 backdrop-blur-md md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={items[lightbox].title}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-glow/30 text-glow transition hover:border-glow hover:bg-glow/10"
            >
              <svg
                viewBox="0 0 14 14"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
              >
                <path d="M1 1l12 12M13 1 1 13" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-glow/25 bg-abyss/60 text-glow transition hover:border-glow hover:bg-glow/10 md:left-8"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
              >
                <path d="M10 2 4 8l6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-glow/25 bg-abyss/60 text-glow transition hover:border-glow hover:bg-glow/10 md:right-8"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
              >
                <path d="M6 2l6 6-6 6" />
              </svg>
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={items[lightbox].src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease }}
                className="flex max-h-full max-w-6xl flex-col items-center"
              >
                <img
                  src={items[lightbox].src}
                  alt={items[lightbox].title}
                  className="max-h-[74vh] w-auto max-w-full border border-glow/20 object-contain"
                />
                <figcaption className="mt-4 flex w-full flex-wrap items-baseline justify-between gap-3">
                  <span>
                    <span className="block font-display text-lg font-semibold uppercase tracking-[0.12em] text-[#EAF6FA]">
                      {items[lightbox].title}
                    </span>
                    <span className="mt-1 block font-mono text-[9px] tracking-[0.24em] text-faint">
                      {items[lightbox].note.toUpperCase()}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-glow">
                    {String(lightbox + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
