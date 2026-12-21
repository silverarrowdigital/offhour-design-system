# Offhour — Brand Design System & Visual Library

> *"Bedtime starts when your shift ends."* · **Goodnight at 08:00.**

Interactive brand guidelines, asset library, layering compositor, and shift-planner UI prototype for **Offhour** — a fictional circadian-wellness and sleep brand designed for night-shift workers (nurses, pilots, drivers, logistics, and ops developers).

## Core System

- **Palette Tokens**
  - Night Shift `#070B14`
  - Deep Hour `#0E2A5C`
  - Blue Hour `#1E4FB0`
  - Foil `#C3CBD3`
  - Daylight `#ECEFF3`
- **Flagship Packaging:** *The Shift Monolith* (bead-blasted Foil sliding-drawer sleeve, velvet-flocked Night Shift tray with anodized Blue Hour detent, milled aluminum *Magnesium Strips* case, contoured 3D silk *Blackout Mask*, and thick-base frosted glass *Sleep Gummies* cylinder).
- **Assets (`./assets/`):** 15 raster visual assets (studio macros, shift environments, transit OOH, human/UGC shots, tactile textures, and screen-blend overlays) + 6 downloadable vector SVGs.

## Local Preview

Open `index.html` directly in any browser (all paths are relative `./assets/...`), or run any static HTTP server from the repository root:

```bash
npx serve .
```

## Deploy to Cloudflare Pages

Static site with zero build step required:

- **Framework preset:** None
- **Build command:** *(empty)*
- **Build output directory:** `/`

Or deploy directly via Wrangler CLI:

```bash
npx wrangler pages deploy . --project-name offhour-design-system
```
