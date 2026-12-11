import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "VANTREL DRIFT — Official Website | A Single-Player Space RPG by ExagonSoft",
  description:
    "Explore distant systems, build your fleet, and forge your legacy in a living single-player universe. VANTREL DRIFT is an upcoming space RPG from ExagonSoft — in development for Windows PC, targeting Q4 2027.",
  applicationName: "VANTREL DRIFT",
  keywords: [
    "Vantrel Drift",
    "ExagonSoft",
    "space RPG",
    "single-player",
    "exploration",
    "trading",
    "capital ships",
    "PC game",
  ],
  openGraph: {
    type: "website",
    siteName: "VANTREL DRIFT",
    title: "VANTREL DRIFT — The Galaxy Is Yours To Shape",
    description:
      "Explore distant systems. Build your fleet. Forge your legacy in a living single-player universe. In development for Windows PC — target Q4 2027.",
    images: [{ url: "/images/hero-capital.jpg", width: 1920, height: 1080, alt: "VANTREL DRIFT key art" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VANTREL DRIFT — Official Website",
    description: "A single-player space RPG by ExagonSoft. In development for PC — target Q4 2027.",
    images: ["/images/hero-capital.jpg"],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%2304070D'/%3E%3Cpath d='M32 6 55 19v26L32 58 9 45V19z' fill='none' stroke='%235FE7F5' stroke-width='3'/%3E%3Cpath d='M20 22l12 22 12-22' fill='none' stroke='%235FE7F5' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#04070D",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
