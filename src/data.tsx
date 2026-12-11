import type { FC, SVGProps } from "react";

/* ------------------------------------------------------------------ */
/*  Distribution                                                       */
/* ------------------------------------------------------------------ */
/**
 * itch.io is the exclusive distribution channel (desktop Unity build).
 * TODO: replace with the direct game-page URL once it is shared —
 * the search link below is functional in the meantime.
 */
export const ITCHIO_URL = "https://itch.io/search?q=vantrel%20drift";

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */
export const NAV_LINKS = [
  { id: "top", label: "Overview" },
  { id: "universe", label: "The Universe" },
  { id: "gameplay", label: "Gameplay" },
  { id: "ships", label: "Ships" },
  { id: "factions", label: "Factions" },
  { id: "media", label: "Media" },
  { id: "development", label: "Development" },
];

/* ------------------------------------------------------------------ */
/*  Hero ticker                                                        */
/* ------------------------------------------------------------------ */
export type SecLevel = "SECURED" | "RESTRICTED" | "CONTESTED" | "FRONTIER" | "LAWLESS";
export const SEC_COLOR: Record<SecLevel, string> = {
  SECURED: "#5FE7F5",
  RESTRICTED: "#7DA2FF",
  CONTESTED: "#B18CFF",
  FRONTIER: "#7DA2FF",
  LAWLESS: "#F5B45F",
};

export const TICKER: { label: string; sec: SecLevel }[] = [
  { label: "VANTREL DRIFT — BUILD LIVE ON ITCH.IO", sec: "SECURED" },
  { label: "HALCYON PRIME — SEC 0.96", sec: "SECURED" },
  { label: "VANTOR GATE — SEC 0.84", sec: "SECURED" },
  { label: "AURELIA STATION — SEC 0.91", sec: "SECURED" },
  { label: "MERIDIAN'S END — CONTESTED", sec: "CONTESTED" },
  { label: "SABLE APPROACH — CONTESTED", sec: "CONTESTED" },
  { label: "OSSA VEL — CONTESTED", sec: "CONTESTED" },
  { label: "NYX THRESHOLD — RESTRICTED", sec: "RESTRICTED" },
  { label: "KHYRAL REACH — FRONTIER", sec: "FRONTIER" },
  { label: "THE HOLLOW — UNCHARTED", sec: "FRONTIER" },
  { label: "DRIFTER'S REST — FRONTIER", sec: "FRONTIER" },
  { label: "CINDER'S CRADLE — LAWLESS", sec: "LAWLESS" },
  { label: "FURNACE BELT — LAWLESS", sec: "LAWLESS" },
];

/* ------------------------------------------------------------------ */
/*  Gameplay pillars                                                   */
/* ------------------------------------------------------------------ */
export const PILLARS = [
  {
    num: "01",
    id: "explore",
    title: "EXPLORE",
    desc: "Discover connected systems, hidden locations, anomalies, and opportunities.",
    tags: ["CARTOGRAPHY", "ANOMALIES", "DERELICTS"],
    img: "/images/pillar-explore.jpg",
    span: "lg:col-span-7",
    offset: "",
    aspect: "aspect-[16/11]",
  },
  {
    num: "02",
    id: "fight",
    title: "FIGHT",
    desc: "Engage hostile ships, defend your assets, and master tactical space combat.",
    tags: ["GUNNERY", "ESCORT", "DEFENSE"],
    img: "/images/pillar-fight.jpg",
    span: "lg:col-span-5",
    offset: "lg:mt-20",
    aspect: "aspect-[4/3]",
  },
  {
    num: "03",
    id: "trade",
    title: "TRADE",
    desc: "Buy low, sell high, and navigate an economy influenced by supply and demand.",
    tags: ["COMMODITIES", "ROUTES", "MARGINS"],
    img: "/images/pillar-trade.jpg",
    span: "lg:col-span-5",
    offset: "",
    aspect: "aspect-[4/3]",
  },
  {
    num: "04",
    id: "mine",
    title: "MINE",
    desc: "Extract valuable resources from asteroid fields and remote sectors.",
    tags: ["EXTRACTION", "REFINING", "SURVEY"],
    img: "/images/pillar-mine.jpg",
    span: "lg:col-span-7",
    offset: "lg:mt-20",
    aspect: "aspect-[16/11]",
  },
  {
    num: "05",
    id: "build",
    title: "BUILD",
    desc: "Manufacture weapons, modules, equipment, and industrial assets.",
    tags: ["FABRICATION", "BLUEPRINTS", "INDUSTRY"],
    img: "/images/pillar-build.jpg",
    span: "lg:col-span-7",
    offset: "",
    aspect: "aspect-[16/11]",
  },
  {
    num: "06",
    id: "command",
    title: "COMMAND",
    desc: "Progress from small fighters to imposing capital ships and shape your own legacy.",
    tags: ["FLEET", "CAPITAL SHIPS", "LEGACY"],
    img: "/images/pillar-command.jpg",
    span: "lg:col-span-5",
    offset: "lg:mt-20",
    aspect: "aspect-[4/3]",
  },
];

/* ------------------------------------------------------------------ */
/*  Ships                                                              */
/* ------------------------------------------------------------------ */
export const SHIPS = [
  {
    id: "fighter",
    code: "CLS-01 // INTERCEPTOR",
    name: "SV-9 “KESTREL”",
    role: "Strike & Reconnaissance",
    img: "/images/ship-fighter.jpg",
    desc: "Agile, responsive, built for speed and precision. The Kestrel is where most careers in the Drift begin — a single cockpit, a pair of gimbals, and every option still open.",
    specs: [
      ["LENGTH", "24 m"],
      ["CREW", "1"],
      ["CARGO", "4 t"],
      ["ARMAMENT", "2× S1 gimbals"],
      ["SHIELD CLASS", "S1 vector"],
      ["ROLE", "Strike / Recon"],
    ],
    stats: [
      { label: "SPEED", value: 92 },
      { label: "FIREPOWER", value: 58 },
      { label: "ARMOR", value: 22 },
      { label: "UTILITY", value: 30 },
    ],
  },
  {
    id: "industrial",
    code: "CLS-02 // INDUSTRIAL",
    name: "HV-40 “BULWARK”",
    role: "Extraction & Transport",
    img: "/images/ship-industrial.jpg",
    desc: "Designed for resource extraction, transportation, and economic progression. The Bulwark trades speed for holds, mining arrays, and the kind of durability that pays for itself.",
    specs: [
      ["LENGTH", "214 m"],
      ["CREW", "16"],
      ["CARGO", "1,900 t"],
      ["ARMAMENT", "Point-defense only"],
      ["SHIELD CLASS", "M2 industrial"],
      ["ROLE", "Mining / Hauling"],
    ],
    stats: [
      { label: "SPEED", value: 34 },
      { label: "FIREPOWER", value: 18 },
      { label: "ARMOR", value: 64 },
      { label: "UTILITY", value: 96 },
    ],
  },
  {
    id: "capital",
    code: "CLS-03 // CAPITAL",
    name: "CV-AEGIS “SOVEREIGN”",
    role: "Fleet Command & Projection",
    img: "/images/hero-capital.jpg",
    desc: "Enormous hulls, powerful weapons, and commanding presence. A Sovereign-class vessel is not just a ship — it is a statement that its captain has arrived, and intends to stay.",
    specs: [
      ["LENGTH", "1,420 m"],
      ["CREW", "384"],
      ["CARGO", "12,000 t"],
      ["ARMAMENT", "Broadside batteries + hangar"],
      ["SHIELD CLASS", "C4 aegis array"],
      ["ROLE", "Command / Projection"],
    ],
    stats: [
      { label: "SPEED", value: 18 },
      { label: "FIREPOWER", value: 90 },
      { label: "ARMOR", value: 94 },
      { label: "UTILITY", value: 72 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Factions                                                           */
/* ------------------------------------------------------------------ */
type IconProps = SVGProps<SVGSVGElement>;

const MeridianEmblem: FC<IconProps> = (p) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <path d="M24 3.5 41.5 13.7v20.6L24 44.5 6.5 34.3V13.7L24 3.5Z" />
    <circle cx="24" cy="24" r="10.5" />
    <ellipse cx="24" cy="24" rx="4.8" ry="10.5" />
    <path d="M13.5 24h21" />
    <path d="M16.4 18h15.2M16.4 30h15.2" strokeWidth="1.2" opacity="0.7" />
  </svg>
);

const VaelorEmblem: FC<IconProps> = (p) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" {...p}>
    <path d="M6 30 24 11l18 19" />
    <path d="M12.5 36 24 24l11.5 12" />
    <path d="M24 24v20" />
    <path d="M18.5 44h11" />
    <path d="M24 4v4" strokeWidth="1.4" opacity="0.7" />
  </svg>
);

const NyxEmblem: FC<IconProps> = (p) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <path d="M29 5.5a18.5 18.5 0 1 0 0 37 15 15 0 1 1 0-37Z" />
    <path d="m32 17.5 6.5 6.5-6.5 6.5-6.5-6.5 6.5-6.5Z" />
    <circle cx="32" cy="24" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="42.5" cy="10" r="1" fill="currentColor" stroke="none" opacity="0.8" />
  </svg>
);

const CinderEmblem: FC<IconProps> = (p) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" {...p}>
    <path d="M24 4 35 22l-4 22H17L13 22 24 4Z" />
    <path d="m24 13-5 9 7 7-4 9" strokeWidth="1.5" opacity="0.85" />
    <path d="M13 22h7M28 22h7" strokeWidth="1.2" opacity="0.5" />
  </svg>
);

export const FACTIONS = [
  {
    id: "meridian",
    name: "MERIDIAN COMBINE",
    epithet: "The Charter of Coin & Industry",
    color: "#E8B04B",
    emblem: MeridianEmblem,
    domain: "Core Expanse",
    desc: "An industrial-trading union holding the charter lanes of the core. The Combine runs on contracts, manufacturing, and the steady flow of cargo — and it pays well for pilots who keep that flow moving.",
    focus: ["INDUSTRY", "TRADE", "CONTRACTS"],
    influence: [
      { label: "MILITARY", value: 45 },
      { label: "INDUSTRY", value: 92 },
      { label: "COVERT", value: 30 },
      { label: "REACH", value: 70 },
    ],
    relations: [
      { target: "VAELOR DOMINION", stance: "COLD ACCORD" },
      { target: "NYX COVENANT", stance: "WARY TRADE" },
      { target: "CINDER SYNDICATE", stance: "OPEN RIVALRY" },
    ],
  },
  {
    id: "vaelor",
    name: "VAELOR DOMINION",
    epithet: "Order Forged in Hull-Steel",
    color: "#7DA2FF",
    emblem: VaelorEmblem,
    domain: "Vaelor Reach",
    desc: "A militarized sovereign power whose navy patrols the Reach in formation. The Dominion offers structure, protection, and rank to those who serve — and consequences for those who don't.",
    focus: ["NAVAL POWER", "SOVEREIGNTY", "PATROLS"],
    influence: [
      { label: "MILITARY", value: 95 },
      { label: "INDUSTRY", value: 60 },
      { label: "COVERT", value: 40 },
      { label: "REACH", value: 65 },
    ],
    relations: [
      { target: "MERIDIAN COMBINE", stance: "COLD ACCORD" },
      { target: "NYX COVENANT", stance: "BORDER TENSION" },
      { target: "CINDER SYNDICATE", stance: "ACTIVE SUPPRESSION" },
    ],
  },
  {
    id: "nyx",
    name: "NYX COVENANT",
    epithet: "Keepers of the Veiled Ways",
    color: "#B18CFF",
    emblem: NyxEmblem,
    domain: "Nyx Veil",
    desc: "An insular order charting the anomaly-thick systems of the Veil. The Covenant trades in relics, research, and silence — and few outsiders ever see the far side of their border beacons.",
    focus: ["ANOMALY STUDY", "SECRECY", "RELIC TRADE"],
    influence: [
      { label: "MILITARY", value: 55 },
      { label: "INDUSTRY", value: 40 },
      { label: "COVERT", value: 90 },
      { label: "REACH", value: 35 },
    ],
    relations: [
      { target: "MERIDIAN COMBINE", stance: "WARY TRADE" },
      { target: "VAELOR DOMINION", stance: "BORDER TENSION" },
      { target: "CINDER SYNDICATE", stance: "SILENT HOSTILITY" },
    ],
  },
  {
    id: "cinder",
    name: "CINDER SYNDICATE",
    epithet: "Every Route Has a Price",
    color: "#FF7A59",
    emblem: CinderEmblem,
    domain: "Cinder Margin",
    desc: "A decentralized network of smugglers, raiders, and fixers operating out of the lawless frontier. The Syndicate answers to no charter — only opportunity, and the price of crossing it.",
    focus: ["SMUGGLING", "RAIDING", "BLACK MARKETS"],
    influence: [
      { label: "MILITARY", value: 50 },
      { label: "INDUSTRY", value: 35 },
      { label: "COVERT", value: 85 },
      { label: "REACH", value: 55 },
    ],
    relations: [
      { target: "MERIDIAN COMBINE", stance: "OPEN RIVALRY" },
      { target: "VAELOR DOMINION", stance: "EVADES PATROLS" },
      { target: "NYX COVENANT", stance: "SILENT HOSTILITY" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Galactic map                                                       */
/* ------------------------------------------------------------------ */
export type MapSystem = {
  id: string;
  name: string;
  x: number;
  y: number;
  sec: SecLevel;
  faction: string;
  kind: string;
  desc: string;
  hub?: boolean;
};

export const MAP_SYSTEMS: MapSystem[] = [
  { id: "halcyon", name: "HALCYON PRIME", x: 270, y: 232, sec: "SECURED", faction: "Meridian Combine", kind: "Capital", hub: true, desc: "Seat of the Combine charter. The busiest markets and cleanest docks in charted space." },
  { id: "vantor", name: "VANTOR GATE", x: 352, y: 300, sec: "SECURED", faction: "Meridian Combine", kind: "Gate Hub", hub: true, desc: "Primary jump nexus of the core lanes. Every major route passes through its rings." },
  { id: "aurelia", name: "AURELIA STATION", x: 218, y: 302, sec: "SECURED", faction: "Meridian Combine", kind: "Station", desc: "Free-port station where Combine law holds — barely — and cargo changes hands fast." },
  { id: "mend", name: "MERIDIAN'S END", x: 402, y: 208, sec: "CONTESTED", faction: "Contested", kind: "Border", desc: "The last Combine beacon before Dominion space. Patrols double here. So do prices." },
  { id: "vprime", name: "VAELOR PRIME", x: 652, y: 122, sec: "SECURED", faction: "Vaelor Dominion", kind: "Capital", hub: true, desc: "Throne world of the Dominion. Approach vectors are monitored, logged, and enforced." },
  { id: "khardis", name: "KHARDIS YARDS", x: 724, y: 192, sec: "SECURED", faction: "Vaelor Dominion", kind: "Shipyards", desc: "Naval yards where Dominion hulls are laid down in formation and launched in silence." },
  { id: "sable", name: "SABLE APPROACH", x: 560, y: 178, sec: "CONTESTED", faction: "Contested", kind: "Border", desc: "A dark corridor between powers. Whoever holds it taxes everything through it." },
  { id: "ossa", name: "OSSA VEL", x: 612, y: 254, sec: "CONTESTED", faction: "Contested", kind: "Debris Field", desc: "Graveyard of an older war. Salvage rights are claimed by everyone and honored by no one." },
  { id: "nyxth", name: "NYX THRESHOLD", x: 162, y: 452, sec: "RESTRICTED", faction: "Nyx Covenant", kind: "Checkpoint", desc: "The only charted approach into the Veil. Covenant beacons decide who passes." },
  { id: "sussura", name: "SUSSURA VEIL", x: 250, y: 520, sec: "RESTRICTED", faction: "Nyx Covenant", kind: "Anomaly Region", desc: "Sensor ghosts, folded signals, and Covenant stations that appear on no public chart." },
  { id: "echo", name: "ECHO OF NYX", x: 118, y: 545, sec: "RESTRICTED", faction: "Nyx Covenant", kind: "Sanctum", desc: "Rumored heart of the Covenant. No independent pilot has filed a report from here." },
  { id: "cradle", name: "CINDER'S CRADLE", x: 682, y: 470, sec: "LAWLESS", faction: "Cinder Syndicate", kind: "Haven", desc: "Syndicate haven where hulls go to be forgotten and cargo goes to be reborn." },
  { id: "furnace", name: "FURNACE BELT", x: 762, y: 540, sec: "LAWLESS", faction: "Cinder Syndicate", kind: "Raiding Grounds", desc: "Raider staging belt. Rich pickings, short odds, and no one coming to help." },
  { id: "khyral", name: "KHYRAL REACH", x: 480, y: 300, sec: "FRONTIER", faction: "Unaligned", kind: "Frontier", hub: true, desc: "Gateway to the Drift. Fuel, rumors, and last chances trade at the same counter." },
  { id: "hollow", name: "THE HOLLOW", x: 520, y: 398, sec: "FRONTIER", faction: "Unaligned", kind: "Anomaly", desc: "An uncharted dark region where nav-computers disagree about what exists." },
  { id: "drest", name: "DRIFTER'S REST", x: 428, y: 382, sec: "FRONTIER", faction: "Unaligned", kind: "Outpost", desc: "Independent rock with a dock and no questions. The Drift's unofficial capital." },
];

export const MAP_EDGES: [string, string][] = [
  ["halcyon", "vantor"],
  ["halcyon", "aurelia"],
  ["vantor", "mend"],
  ["vantor", "khyral"],
  ["mend", "sable"],
  ["sable", "vprime"],
  ["vprime", "khardis"],
  ["sable", "ossa"],
  ["ossa", "khardis"],
  ["ossa", "khyral"],
  ["khyral", "drest"],
  ["drest", "hollow"],
  ["hollow", "cradle"],
  ["cradle", "furnace"],
  ["aurelia", "nyxth"],
  ["nyxth", "sussura"],
  ["sussura", "echo"],
  ["drest", "sussura"],
  ["khyral", "cradle"],
];

export const TRADE_ROUTE = ["halcyon", "vantor", "khyral", "drest", "hollow", "cradle"];

export const MAP_REGIONS = [
  { name: "CORE EXPANSE", color: "#E8B04B", d: "M180 200 C220 148 330 148 382 200 C432 252 400 332 330 352 C250 374 148 330 160 268 C166 234 158 226 180 200 Z" },
  { name: "VAELOR REACH", color: "#7DA2FF", d: "M560 90 C620 58 722 70 762 120 C802 170 780 232 710 247 C640 262 560 230 545 175 C537 145 530 108 560 90 Z" },
  { name: "NYX VEIL", color: "#B18CFF", d: "M90 428 C130 398 220 403 260 448 C300 493 282 560 210 575 C140 590 68 555 64 500 C61 470 66 448 90 428 Z" },
  { name: "CINDER MARGIN", color: "#FF7A59", d: "M630 438 C680 408 772 420 802 470 C832 520 800 580 730 592 C660 602 608 560 604 510 C601 478 606 458 630 438 Z" },
  { name: "THE DRIFT", color: "#5FE7F5", d: "M418 298 C458 278 532 284 557 320 C582 356 560 406 505 416 C450 426 404 400 399 354 C396 328 398 310 418 298 Z" },
];

/* ------------------------------------------------------------------ */
/*  RPG systems                                                        */
/* ------------------------------------------------------------------ */
export const SYSTEMS = [
  { code: "SYS.FIT", name: "Modular ship fitting", desc: "Slot-based hull architecture. Every module earned, mounted, and balanced." },
  { code: "SYS.WPN", name: "Weapons & upgrades", desc: "Gimbals, batteries, and shielding across multiple tech tiers." },
  { code: "SYS.SKL", name: "Pilot skill development", desc: "Train Gunnery, Navigation, Industry, and Command your way." },
  { code: "SYS.CTR", name: "Contract-based progression", desc: "Work for factions, independents, or yourself. Reputation compounds." },
  { code: "SYS.IND", name: "Industrial manufacturing", desc: "Refine ore, run production lines, and fabricate your own equipment." },
  { code: "SYS.TRD", name: "Trading & cargo management", desc: "Holds, routes, and margins in a market that reacts to the galaxy." },
  { code: "SYS.NAV", name: "Exploration & navigation", desc: "Chart lanes, plot jumps, and find what isn't on anyone else's map." },
  { code: "SYS.CMP", name: "Persistent campaign progression", desc: "One career, one galaxy, one continuing story — yours." },
];

/* ------------------------------------------------------------------ */
/*  Media gallery                                                      */
/* ------------------------------------------------------------------ */
export type GalleryItem = {
  src: string;
  cat: "art" | "ships" | "env";
  title: string;
  note: string;
  tall?: boolean;
};

export const GALLERY: GalleryItem[] = [
  { src: "/images/hero-capital.jpg", cat: "art", title: "Sovereign-class over the gas giant Vael-Orun", note: "Concept key art — not in-game footage", tall: true },
  { src: "/images/ship-fighter.jpg", cat: "ships", title: "SV-9 Kestrel — interceptor profile", note: "Concept render" },
  { src: "/images/ship-industrial.jpg", cat: "ships", title: "HV-40 Bulwark — industrial profile", note: "Concept render" },
  { src: "/images/pillar-explore.jpg", cat: "art", title: "Approach to the Sussura Veil", note: "Concept environment study" },
  { src: "https://images.pexels.com/photos/36489751/pexels-photo-36489751.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", cat: "env", title: "Ember Nebula — reference plate", note: "Placeholder astrophotography — Pexels" },
  { src: "/images/pillar-fight.jpg", cat: "art", title: "Skirmish in the Furnace Belt", note: "Concept combat study" },
  { src: "/images/pillar-trade.jpg", cat: "art", title: "Aurelia Station — dock ring", note: "Concept environment study", tall: true },
  { src: "https://images.pexels.com/photos/2538107/pexels-photo-2538107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", cat: "env", title: "Galactic Core Field — reference plate", note: "Placeholder astrophotography — Pexels" },
  { src: "/images/pillar-mine.jpg", cat: "art", title: "Extraction — asteroid K-77", note: "Concept industrial study" },
  { src: "/images/pillar-build.jpg", cat: "art", title: "Khardis Yards — hull assembly", note: "Concept environment study", tall: true },
  { src: "https://images.pexels.com/photos/9160637/pexels-photo-9160637.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", cat: "env", title: "North America Nebula — reference plate", note: "Placeholder astrophotography — Pexels" },
  { src: "/images/pillar-command.jpg", cat: "art", title: "Bridge watch — fleet formation", note: "Concept cinematic study" },
  { src: "https://images.pexels.com/photos/34686777/pexels-photo-34686777.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", cat: "env", title: "Veil Nebula Study — reference plate", note: "Placeholder astrophotography — Pexels", tall: true },
  { src: "https://images.pexels.com/photos/33463038/pexels-photo-33463038.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", cat: "env", title: "Dense Galaxy Cluster — reference plate", note: "Placeholder astrophotography — Pexels" },
];

/* ------------------------------------------------------------------ */
/*  Development                                                        */
/* ------------------------------------------------------------------ */
export const DEV_ROWS = [
  { label: "CURRENT STATUS", value: "IN DEVELOPMENT", tone: "amber" },
  { label: "PLATFORM", value: "WINDOWS PC — DESKTOP", tone: "cyan" },
  { label: "ENGINE", value: "UNITY", tone: "cyan" },
  { label: "GENRE", value: "SINGLE-PLAYER SPACE RPG", tone: "cyan" },
  { label: "DEVELOPER", value: "EXAGONSOFT", tone: "cyan" },
  { label: "DISTRIBUTION", value: "ITCH.IO — EXCLUSIVE", tone: "amber" },
  { label: "TARGET RELEASE", value: "Q4 2027", tone: "amber" },
];
