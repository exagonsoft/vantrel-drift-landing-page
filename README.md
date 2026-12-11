# VANTREL DRIFT — Official Website

Cinematic landing page for **VANTREL DRIFT**, an upcoming single-player space
RPG by ExagonSoft.

## Stack

- **Next.js 15 (App Router)** + React 19 + TypeScript
- **Tailwind CSS v4** — theme tokens, custom utilities and keyframe animations
  live in `src/index.css` (`@theme` / `@utility`); compiled by
  `@tailwindcss/postcss`
- **Framer Motion** — scroll/mouse choreography, `prefers-reduced-motion` aware

## Scripts

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

```bash
npm install
npm run dev    # local development
npm run build  # static export → ./out (output: "export")
```

## Architecture

| Path                       | Role                                            |
| -------------------------- | ----------------------------------------------- |
| `src/app/layout.tsx`       | Root layout — Metadata API, viewport, fonts      |
| `src/app/page.tsx`         | Home route                                       |
| `src/VantrelDriftSite.tsx` | Client root — section composition, follow modal  |
| `src/components/*`         | `"use client"` section components                |
| `src/data.tsx`             | Game content: ships, factions, map, gallery      |
| `src/index.css`            | Tailwind v4 theme + custom utilities (single source of truth for CSS) |
| `public/images/*`          | Cinematic artwork                                |

> Nota: los archivos raíz `index.html`, `src/main.tsx`, `src/App.tsx` y
> `vite.config.ts` son únicamente el harness de previsualización del sandbox
> de entrega; la aplicación canónica es la de Next.js en `src/app`.
