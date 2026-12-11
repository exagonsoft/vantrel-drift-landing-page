"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Starfield from "./components/Starfield";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Universe from "./components/Universe";
import Pillars from "./components/Pillars";
import Ships from "./components/Ships";
import Factions from "./components/Factions";
import Systems from "./components/Systems";
import Gallery from "./components/Gallery";
import Development from "./components/Development";
import { FinalCta, Footer } from "./components/Finale";
import { FollowModal } from "./components/ui";

export default function VantrelDriftSite() {
  const [followOpen, setFollowOpen] = useState(false);
  const openFollow = () => setFollowOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-glow focus:bg-abyss focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-glow"
      >
        Skip to content
      </a>

      <Starfield />
      <div aria-hidden className="noise-overlay pointer-events-none fixed inset-0 z-[6] opacity-[0.04]" />

      <div className="relative z-10">
        <Nav onFollow={openFollow} />
        <main id="main">
          <Hero />
          <Universe />
          <Pillars />
          <Ships />
          <Factions />
          <Systems />
          <Gallery />
          <Development />
          <FinalCta onFollow={openFollow} />
        </main>
        <Footer />
      </div>

      <FollowModal open={followOpen} onClose={() => setFollowOpen(false)} />
    </MotionConfig>
  );
}
