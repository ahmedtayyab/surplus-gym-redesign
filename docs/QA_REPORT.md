# QA Report

**Date:** 3 December 2026 · **Build:** production (`vite build`) served by `vite preview` · **Browser:** Google Chrome (headless) via Playwright · **Tools:** axe-core 4.10, Lighthouse (npm, default mobile + `--preset=desktop`), custom Playwright scripts.

## 1. Functional journeys — `tests/e2e_journeys.py`
**27 / 27 passed.** Covers: header search → results; brand + price filters; URL persistence; clear all; show sold; empty state; save from card + toast + header counter; saved item in wish list; delivery option changes total ($2,080 → $2,373.28); card surcharge toggle; Ask modal open / validation / Escape; checkout inline errors + focus to first error; required policy confirmation; order confirmation; sell flow region validation + confirmation; request-item validation; tabs arrow keys; mobile menu open / navigate / close; mobile filter drawer; unknown product → 404; no runtime errors.

Bug found and fixed during QA: filter checkboxes briefly reverted because URL updates committed in a React transition → now `setSearchParams(..., { flushSync: true })`.

## 2. Accessibility (axe-core, WCAG 2.0/2.1/2.2 A + AA + best-practice)
14 business routes + design system + case study, at 390 and 1440 px (case study and design system also at 320): **0 violations** after fixes.
Issues found and fixed: logo label/content mismatch; demo banner outside a landmark; heading-order skips (cards, empty state, policies accordion); duplicate search landmarks; breadcrumb contrast on dark hero; case-study secondary text contrast; unfocusable scroll regions; overlapping marker targets; dark-on-dark video caption.

Original site (same tool, WCAG rules only): Home 6, View Equipment 98, Product 14, Wish List 1, Locations 2 → **121 violations**; Sell 0.

Manual checks: keyboard-only completion of search, filters, product purchase, checkout, sell and wish list; visible focus on all interactive elements; modal/drawer focus trap and return; `prefers-reduced-motion` honoured (Playwright `reduced_motion="reduce"` used for screenshots); interactive targets ≥ 24px (most ≥ 44px; inline text links exempt under SC 2.5.8).

## 3. Responsive
Widths 320, 375, 390, 768, 1024, 1280, 1440, 1920 on all routes: **0 px horizontal overflow** after fixes (header at 320, shop toolbar wrap, design-system and case-study grids).

## 4. Performance — Lighthouse (redesign)
| Page | Mobile perf | Desktop perf | A11y | Best practices | CLS |
|---|---|---|---|---|---|
| Home | 88 | 100 | 100 | 100 | 0 |
| Shop | 90 | 100 | 100 | 100 | 0 |
| Product | 88 | 100 | 100 | 100 | 0 |

Case study (`/case-study`): mobile 71 / desktop 99 performance, accessibility 100, best practices 100, SEO 100, CLS 0. Its mobile LCP (5.3 s simulated) comes from a lazily loaded route plus web-font text; prerendering the case study is the recommended next optimisation.

SEO 58 on business pages by design: pages carry `noindex` so the demo never competes with the real business. Mobile LCP ≈ 3.2–3.5 s under Lighthouse's simulated slow 4G (client-rendered SPA). Fixes applied during QA: self-hosted Latin-only fonts with preload + metric fallbacks (CLS 0.259 → 0), route code-splitting (mobile TBT 540 → 230 ms on Home), eager product route (desktop CLS 0.25 → 0), `fetchpriority=high` on hero images.
Further option: prerender static HTML per route to reduce mobile LCP.

**Original:** Lighthouse could not be run (the original domain is blocked from the test environment). Browser Performance API on the homepage (warm cache, 1440×900, user's network): LCP 0.80 s, CLS 0.004, 50 requests, ~4.6 MB decoded. Not equivalent conditions, so no score comparison is claimed.

## 5. Comparison QA
- Original screenshots: real captures of the live site through the desktop app's browser pane, 3 Dec 2026. Desktop captures are downscaled by the pane (~800px wide for a 1440 viewport); mobile ~1:1 at 375.
- Redesign screenshots: captured from the final build at the same viewport widths (1440 / 375) — `qa/capture_redesign.py`.
- Redesign markers are measured from DOM bounding boxes in the same state (`qa/boxes.py`) and re-verified after the final capture (all within 1%).
- Claims in the case study were checked against the audit data: counts (13 sold tiles, 18 "photos coming soon", 12 raw image links, 8 unlabelled tiles, 7 price contradictions), axe totals and Lighthouse values.
- Expected outcomes are labelled "expected"; only axe, Lighthouse and step counts are presented as measured.

## 6. Known limitations
- Inventory is a 26-item sample; source-data inconsistencies are documented on the relevant items.
- Checkout, forms and messages are simulated.
- Mobile LCP is above 2.5 s under throttling.
