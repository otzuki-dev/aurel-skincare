# AUREL — Haute Derma-Botanique

**Concept e-commerce for a fictional Parisian skincare house.** Next.js 16 · React 19 · TypeScript · CSS Modules.

**Live:** https://otzuki-dev.github.io/aurel-skincare/

> **This is a concept.** AUREL is a fictional brand: formulations, clinical data, prices and reviews are invented. The cart, checkout and order tracking are browser-side simulations — there is no backend, no payment and no public site.

![AUREL storefront](docs/preview-hero.jpg)

## What it is

A portfolio case study built as a product surface, not a poster: an editorial storefront, statically generated product dossiers, a bespoke ritual builder, a persistent cart drawer, a four-step validated checkout and an order dossier — all assembled from one data module and one semantic token layer.

| Route | What is there |
| --- | --- |
| `/` | Hero with the flagship formula, three standards, bestsellers, ritual builder, molecule lab, press and clinical blocks, service privileges, newsletter |
| `/products/[slug]` | Gallery, presentation selector, protocol accordions, clinical metrics, reviews, related formulas — four pages, statically generated |
| `/checkout` | Four steps: recipient → delivery → payment → confirmation; validation, demo promo mechanic, live order summary, gift wrap |
| `/order/confirmed` | Order dossier with item breakdown, totals, status and a tracking timeline |

The bag lives in `localStorage` (`aurel:bag`) and survives reloads; the ritual builder assembles a multi-step protocol from a skin concern; search filters by name, category and tagline with diacritic normalisation.

## Design system

One token layer in `app/globals.css` drives every screen.

- **Palette** — warm alabaster, sage for structure, champagne for accents; one deep black band as a pause before the footer.
- **Type** — EB Garamond for headings, Inter for interface; uppercase micro-labels at 0.13–0.17em tracking.
- **Background** — layered gradient with three radial glows and a fixed SVG noise layer (5.5% alpha, 180 px tile). The grain is not decoration: it removes 8-bit colour banding across the gradient.
- **Depth** — cards use a gradient surface plus a two-layer shadow; a single `--card` token updates all card surfaces.

## Responsive

Verified from 320 to 1920 px on every route — `scrollWidth − innerWidth = 0` at 320 / 360 / 390 / 414 / 768 / 1024 / 1280 / 1920.

<img src="docs/preview-mobile.jpg" width="300" alt="Mobile storefront" /> <img src="docs/preview-bag.jpg" width="520" alt="Bag drawer" />

This pass fixed seven dead selectors in CSS modules (global classes were being hashed, so the rules never applied), made hero actions full-width on mobile, centred the flagship card on tablet, raised footer tap targets to 40 px, stopped ritual step names from truncating, and replaced the translucent sticky header that let page text show through.

## Run

```bash
bun install
bun run dev     # http://localhost:3100
bun run build && bun run start
```

## Deploy

The site is exported as static files and served by GitHub Pages from the `gh-pages` branch under `/aurel-skincare`:

```bash
npm run deploy:pages
```

The script builds with `GITHUB_PAGES=1` (which enables `output: export` and the base path in `next.config.ts`), flattens Next's RSC prefetch payloads for static hosting, and force-pushes `out/` to `gh-pages`.

## Structure

```
app/                  layout, tokens, home, product dossier, checkout, order
components/           header, footer, bag drawer, cards, ritual builder, checkout, order
lib/data.ts           products, rituals, press, ingredients
portfolio/            case study, screenshots, video, presentation sources
public/images/        photography
```

## Portfolio assets

- [`portfolio/README.md`](portfolio/README.md) — full case study (RU + EN)
- [`portfolio/screenshots`](portfolio/screenshots) — 13 desktop + 4 mobile screens
- [`portfolio/video/aurel-showcase-16x9.mp4`](portfolio/video/aurel-showcase-16x9.mp4) — 48 s showcase, mockups and feature callouts
- [`portfolio/video/aurel-reel-9x16.mp4`](portfolio/video/aurel-reel-9x16.mp4) — 35 s vertical reel
- [`portfolio/presentation`](portfolio/presentation) — frame-by-frame HTML sources for both videos

## Author

**OTZUKI** — design and build. Concept project, 2026.
