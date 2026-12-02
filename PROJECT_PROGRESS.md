# Project Progress — Surplus Gym & Fitness redesign (Nexivologics)

_Last updated: 3 Dec 2026 — all phases complete._

| # | Phase | Status | Output |
|---|---|---|---|
| 1 | Tooling check | ✅ | Workspace can't reach the original domain; original captured through the desktop-app browser pane (real screenshots; desktop ≈800 px wide). Product photos captured at native 800×600. |
| 2 | Explore original | ✅ | 9 page types + 30 product pages (DOM + text) |
| 3 | Original screenshots | ✅ | `public/original-screenshots/` (20) |
| 4 | Audit + competitors | ✅ | `docs/ORIGINAL_WEBSITE_AUDIT.md`, `COMPETITOR_ANALYSIS.md`, `UX_STRATEGY.md` |
| 5–6 | Objectives, design direction, system | ✅ | Tokens `src/styles/index.css`; `docs/DESIGN_SYSTEM.md`; `/design-system` |
| 7 | Components | ✅ | `src/components/**` (26 component types) |
| 8–10 | Pages, responsive, interactions | ✅ | 10 business templates; search/filters/sort, gallery, delivery totals, modal, drawers, toasts, checkout, sell flow, wish list |
| 11 | QA | ✅ | 27/27 journeys; axe 0 violations on 16 routes; 0 overflow at 8 widths; Lighthouse — `docs/QA_REPORT.md` |
| 12–13 | Redesign screenshots + comparisons | ✅ | `public/redesigned-screenshots/` (33), 13 comparisons in `src/data/caseStudy.ts` with DOM-measured markers |
| 14 | Case study | ✅ | `/case-study` (14 sections) + `docs/CASE_STUDY.md` |
| 15 | Portfolio assets + data | ✅ | `public/portfolio-assets/` (cover, thumbnail, social, 13 annotated, 10 before/after, desktop, mobile, full-page, recordings incl. GIFs, design system), `portfolio.json`, `PORTFOLIO_SUMMARY.md` |
| 16–17 | Final QA, docs, deployment | ✅ | `README.md`, `vercel.json`, `public/_redirects`, `public/robots.txt`, `docs/ASSETS.md` |

## Key decisions
- Vite + React 19 + TS + Tailwind v4 + Motion; static SPA for free hosting.
- Brand evolution, not replacement: monochrome + Montserrat + serif wordmark kept; Barlow Condensed and one accent (`#C2361A`) added.
- Real data only (26 listings from product pages). Source inconsistencies documented per item.
- "Wish list" kept as a label but split into Saved / Request.
- Business pages noindex + demo banner; only `/case-study` indexable.

## Open items / next steps
- ✅ Deployed to Vercel: https://surplus-gym-redesign.vercel.app (auto-deploys from GitHub `main`). Verified 3 Dec 2026: all routes and assets 200; noindex on business pages, index on /case-study.
- Get permission for the business's photos and data before public publication (`docs/ASSETS.md`).
- Optional: prerender routes to cut mobile LCP (business pages 3.2–3.5 s, case study 5.3 s under Lighthouse throttling).
- Optional: re-capture original screenshots at full resolution if the domain is allow-listed for the workspace.
- QA scripts in `tests/qa/` use absolute paths from the build environment — adjust before reuse.
