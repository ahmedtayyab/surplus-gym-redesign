# Surplus Gym & Fitness — Redesign & UI/UX Case Study (Nexivologics)

An independent, uncommissioned redesign of [surplusgymequipment.com](https://www.surplusgymequipment.com/) plus a portfolio case study.

> **Disclosure:** An independent website redesign and UX exploration by Nexivologics. This project was not commissioned by or affiliated with the original business and is presented as a demonstration of our design and engineering capabilities.

| Route | What it is |
|---|---|
| `/` … | Redesigned business site (home, shop, product, checkout, wish list, sell, contact, policies). **Demo:** forms and orders are simulated; pages are `noindex`. |
| `/case-study` | Nexivologics case study (indexable). |
| `/design-system` | Live component and token documentation. |

**Live:** https://surplus-gym-redesign.vercel.app/ · Case study: https://surplus-gym-redesign.vercel.app/case-study · Design system: https://surplus-gym-redesign.vercel.app/design-system

## Stack
Vite 8 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide · React Router 7. Static SPA, no backend, no paid services.

## Run locally
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build → dist/
npm run preview      # serve dist/ on http://localhost:4173
```

## Tests & QA
```bash
npm run build && npx vite preview --port 4173 &
pip install playwright && python3 tests/e2e_journeys.py   # 27 journey checks
```
Chrome path is set to `/usr/bin/google-chrome` in the scripts; change `executable_path` or remove it to use Playwright's bundled Chromium. QA scripts used for screenshots, axe and Lighthouse are summarised in `docs/QA_REPORT.md`.

## Deploy (free)
**Vercel:** import the repo → framework "Vite" → build `npm run build`, output `dist`. `vercel.json` adds SPA rewrites, `X-Robots-Tag: noindex` for every route except `/case-study`, and long-term caching for hashed assets.
**Netlify:** build `npm run build`, publish `dist`; `public/_redirects` handles SPA routing. Add the noindex header in Netlify settings if needed (pages also set `<meta name="robots">`).

**Before publishing publicly:** obtain permission to use the business name, product data and photography (see `docs/ASSETS.md`). Keep the demo banner and noindex in place.

## Project structure
```
src/
  styles/index.css         design tokens (@theme) + base styles + case-study styles
  components/ui/           Button, Field, Feedback, Disclosure, Overlay, Motion
  components/layout/       Header, footer, demo banner, business layout
  components/business/     ProductCard, SaveButton
  components/case-study/   Annotated screenshots, compare slider, device frames, video
  pages/                   Home, Shop, Product, Checkout, WishList, Sell, Info, DesignSystem, CaseStudy
  data/                    products.ts (26 real listings), site.ts (business facts), caseStudy.ts
  hooks/                   useSaved (wish list), useMeta (title + robots)
public/
  images/products/         business photos (WebP, 2 sizes)
  original-screenshots/    real captures of the original site (3 Dec 2026)
  redesigned-screenshots/  captures of this build
  case-study/              recordings, brand crops
  portfolio-assets/        thumbnail, cover, social image, annotated comparisons, recordings…
docs/                      audit, competitors, UX strategy, design system, case study, QA, portfolio summary, assets
tests/e2e_journeys.py      Playwright journey tests
portfolio.json             data for the Nexivologics website
PROJECT_PROGRESS.md        execution log
```

## Simulated functionality
Checkout/payment, "Ask about this machine", contact, item requests and the sell form validate and confirm on screen but send nothing. Saved items persist in the browser (localStorage). Inventory is a static sample of 26 listings transcribed from the original site.
