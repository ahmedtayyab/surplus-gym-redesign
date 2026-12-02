# Case Study — Surplus Gym & Fitness (text version)

The designed version lives at `/case-study`. This document mirrors its content for proposals and CMS entry.

**Title:** From a scrolling catalogue to a gym-equipment shop you can actually search
**Business / industry:** Surplus Gym & Fitness, Troy, Michigan — resale of used commercial gym equipment
**Services:** UX audit · competitor research · information architecture · UI design · design system · front-end engineering · accessibility · QA
**Scope:** 10 page templates, 2-step checkout, 3-step sell flow, 26 component types, 26 real listings, design-system page, case study

## Overview
Surplus Gym & Fitness resells machines from gyms that upgrade — usually one unit per listing. The site sells via PayPal buttons per item with pickup or curbside-delivery tiers, takes "wish list" requests, and buys equipment in Michigan, California and Colorado.

## The challenge (audited 3 Dec 2026)
1. Listing prices contradict product pages on 7 items (e.g. Pendulum neck $1,000 vs $2,250).
2. 13 tiles show prices for sold items and open a generic "just sold" page; 18 open "photos coming soon"; 12 open raw image files; 8 have no caption.
3. ~85 items on one page with no search, filters or sorting; category icons link to a different domain.
4. Delivery totals hidden in an 18px dropdown; card surcharge in ~9px text after the button.
5. "Add to wish list" opens an unrelated request form; the Sell flow ends with "system is down — email us".
6. axe-core: 121 WCAG violations across five pages (90 missing alt texts on the listing alone).
Performance was *not* a problem (LCP 0.8 s, CLS 0.004).

## Research
Competitors (Global Fitness, Fitness Superstore, Keystone Fitness, GymPros) all expose brand browsing and most explain condition grades and show contact in the header. We adopted brand facets, a condition explainer based on the business's own scale, ambient contact details and a human "ask" path — and deliberately avoided warranty badges, financing and discount pop-ups the business doesn't offer. No interviews or analytics were available; assumptions are stated.

## Strategy
Inventory first · facts on the surface · one loud thing (single accent for action and price) · honest availability · no dead ends. New IA: Shop (search, filters, URL state) → Product (gallery, condition meter, delivery radio cards with live total) → Checkout; Wish list split into Saved / Request; 3-step Sell; Visit & contact; Policies.

## Visual direction
Kept the monochrome brand, Montserrat and serif wordmark. Added Barlow Condensed display, warm concrete neutrals, and signal #C2361A. Replaced stock collage with the business's warehouse photos.

## Key before/after (see `/case-study#compare` and `public/portfolio-assets/annotated/`)
Hero & CTAs · Discovery · Product cards · Product detail · Pickup/delivery & price clarity · Mobile purchase · Sold items · Wish list · Sell · Visit & contact · Mobile navigation · Mobile home · Footer — each with problems, UI changes, UX changes, rationale and expected impact.

## Measured results
- axe-core violations: 121 → 0 on equivalent pages (plus 0 on all other routes).
- Lighthouse (redesign): accessibility 100 and best practices 100 on home/shop/product; performance 100 desktop, 88–90 mobile; CLS 0.
- Journeys: "brand under a budget" = 3 clicks (was a ~7,800px scroll); total with delivery and fee shown instantly (was manual arithmetic); save for later = 1 tap (was impossible); sell = 3-step form (was dead end).
- 27/27 automated journey tests pass; zero horizontal overflow at 8 widths.

## Expected (not measured)
Fewer abandoned purchases and pre-sale emails; more product views per session; more sell leads; more mobile calls. To be validated with analytics and usability sessions.

## Limitations
26-item sample; simulated checkout/forms; original desktop screenshots ~800px wide; original Lighthouse not run (domain blocked from test environment); mobile LCP 3.2–3.5 s under throttling.

## Disclosure
An independent website redesign and UX exploration by Nexivologics. This project was not commissioned by or affiliated with the original business and is presented as a demonstration of our design and engineering capabilities.
