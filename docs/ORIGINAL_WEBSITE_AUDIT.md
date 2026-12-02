# Original Website Audit — surplusgymequipment.com

**Audited:** 3 December 2026 · **Auditor:** Nexivologics (independent, uncommissioned)
**Method:** Live inspection in a Chromium-based browser at 1440×900 (desktop) and 375×812 (mobile emulation); DOM/computed-style inspection via JavaScript; axe-core 4.10.2 (WCAG 2.0/2.1/2.2 A+AA rules) injected on six pages; Performance API readings on the homepage.
**Evidence:** `public/original-screenshots/` (real captures of the live site). Desktop captures are downscaled to ~800 px wide by the capture tool; mobile captures are ~1:1.

> Limitations: The audit sandbox could not reach the site from a headless runner, so Lighthouse was not run on the original. Performance figures below come from the browser's Performance API on a warm cache and are indicative only. No analytics, user interviews or usability tests were available; findings are based on expert review and observable behaviour.

---

## 1. Business understanding

| | |
|---|---|
| **Business** | Surplus Gym & Fitness™ — resells used commercial gym equipment sourced from gyms and fitness centers. |
| **Model** | One-of-a-kind used inventory (each listing is usually a single machine). Buyers pay through PayPal "Buy Now" buttons per product, choosing *Local Pickup* or one of several *Curbside Delivery* tiers. Also buys equipment from facilities ("Sell Your Equipment"). |
| **Locations stated** | Warehouse at 1215 Chicago Rd, Troy, MI 48083 (Sun–Fri 11am–7pm by appointment, Sat closed); several product pages say pickup is in *Southfield, MI*; sell-side service areas: Michigan (lower peninsula), Southern California & San Francisco, Denver & Ft. Collins. |
| **Contact** | (586) 745-0033 · Order@SurplusGym.com · info@SurplusGym.com (sell enquiries) |
| **Value proposition (own words)** | "Bring the gym home" — commercial equipment at a fraction of the cost; "on average, our prices are 80% cheaper than other retailers." |
| **Audiences** | (1) Home-gym builders, (2) personal trainers / physical-therapy studios, (3) commercial gyms & CrossFit boxes, (4) facilities upgrading equipment (sell side). The site itself segments buyers into the first three groups. |
| **Primary conversions** | Purchase a specific item (PayPal), email/call about an item, submit "wish list" request, sell-side enquiry. |
| **Platform** | Weebly (editmysite.com CDN), PayPal hosted buttons, YouTube embeds. |

### Sitemap (as found)
```
Home
├── View Equipment (single long page, ~85 tiles in 5 headed groups)
│   └── ~60 product pages  (+ generic "Photos coming soon" and "Sold out" pages used as link targets)
├── Sell Your Equipment → "Sell 2" (email-only dead end)
├── Wish List (request-an-item form)
├── Locations (contact form + one warehouse)
└── Footer: Payments (misc. PayPal) · Contact Us (=Locations) · Reviews (Google) · Policy (malformed link)
Hidden: /store/checkout (empty Weebly cart linked from header "Checkout"), /products.html (placeholder)
```

---

## 2. Findings

Severity: **Critical** = blocks or misleads a purchase · **High** = significant friction / trust damage · **Medium** = noticeable usability or a11y issue · **Low** = polish.
Type: **UX** (usability), **UI** (visual), **A11y**, **Content**, **Tech**. Items marked *(subjective)* are aesthetic opinions, kept separate from verified defects.

### A. Inventory accuracy & trust

| # | Finding | Evidence | Sev. | Type |
|---|---|---|---|---|
| A1 | **Listing prices contradict product-page prices.** Verified on 7 items: Quantum Pullover $1,900 vs $1,500; TRUE Stretch Cage $1,400 vs $1,500 (option $1,400); Cybex Back Extension $250 vs $180; Pendulum 5-Way Neck $1,000 vs $2,250; Universal Pullover $2,100 vs $1,400; Nautilus Seated Dip $900 vs $700; Technogym Flexability Anterior $1,800 vs $1,500. | Listing DOM vs product DOM (captured 3 Dec 2026) | Critical | Content |
| A2 | **Sold items are shown as available.** 13 tiles (12 of them showing a price) with no "sold" indicator link to a generic `/sold-out.html` ("Sorry, it just sold") that doesn't name the item and shows an unrelated bench photo. | `list_d_02.jpg`, `soldout_d_01.jpg` | Critical | UX |
| A3 | **Tiles link to the wrong product or nowhere useful.** e.g. "FITNESS PLUS – Leg Curl ($300)" → *STS Abdominal Crunch* page; "Prostyle Dumbbells ($700)" → *Technogym delivery-fee* page; "ICARIAN Utility Bench" → *3-piece package*; 18 tiles → generic "Photos coming soon" although the tile itself shows a photo; 12 tiles open a raw JPG. | Listing link audit | High | UX |
| A4 | **Unlabelled, unpriced tiles.** 8 tiles have no caption or price at all (6 in Racks & Benches, 2 in Bikes & Treadmills). | `list_d_03_unlabeled.jpg` | High | Content |
| A5 | **Duplicate listings.** Technogym Flexability Posterior appears 5×, Paramount Lat Pulldown 2×, Cybex Smith 5340 2× ("OG Smith" / "5340 Smith"), and Quantum Pullover 2× — at two different prices ($1,900 and $1,999) that both open the same $1,500 page. | Listing text | Medium | Content |
| A6 | **Placeholder specs published.** Many product pages show empty templates such as `Dimensions: Height: " x Width: " x Depth: " Weight: lbs`. | Product DOM (Cybex Lat Pulldown, Hammer Bicep, Hammer Decline Press, Star Trac Preacher…) | Medium | Content |
| A7 | **Inconsistent fees & locations.** Card surcharge is 4% on most items, 6% on others, "4% non-refundable" on one. Pickup is "Southfield" on product pages; Locations page shows Troy. Rubber flooring copy says 205 sq ft, the purchase option says 144 sq ft. | Product DOM | Medium | Content |
| A8 | Unsubstantiated claim "on average, our prices are 80% cheaper than other retailers" with no basis shown. | Home | Low | Content |

### B. Discovery & navigation

| # | Finding | Evidence | Sev. | Type |
|---|---|---|---|---|
| B1 | **No search, filters or sorting** for ~85 items. Mobile listing is ~7,600 px tall; desktop ~7,800 px. | `list_d_02.jpg`, `list_m_01.jpg` | High | UX |
| B2 | **Category shortcuts are broken.** The five type icons (Cardio, Weights, Machines, Benches, Barbells) link to `surplusgandf.weebly.com/view-equipment.html/#cardio` — a different domain with an invalid anchor path. "Or view all equipment" is `javascript:;`. | Link audit | High | UX |
| B3 | **Groups don't match contents.** "Weight Machines" includes a VersaClimber (cardio) and a hex bar; "Bikes & Treadmills" includes aerobic risers and gymnastics mats. | Listing text | Medium | UX |
| B4 | **Home "shop by facility" cards are dead.** Of three "View Equipment" buttons, one goes to a placeholder `/products.html`, two have no href. | Home link audit | High | UX |
| B5 | Nav label "Locations" opens a page titled "Contact Us"; footer "Contact Us" points to the same page. | `locations_d_01.jpg` | Low | UX |
| B6 | Footer **"Policy" link is malformed** (`http://https//www…`) → unreachable. | Home link audit | Medium | Tech |
| B7 | Header contains a hidden "Checkout" link to an always-empty Weebly cart (purchases happen in PayPal), plus a 3-item YouTube strip showing the same machine three times. | Home DOM, `home_d_02.jpg` | Low | UX |
| B8 | No breadcrumbs or "back to results"; product pages have no related items, so each product is a dead end. | `pdp_d_01.jpg` | Medium | UX |

### C. Conversion paths

| # | Finding | Evidence | Sev. | Type |
|---|---|---|---|---|
| C1 | **"Wish List" means two different things.** Product pages say "Add to wish list" (implies saving the item), but the button opens a generic *request an item that isn't listed* form. The nav item "Wish List" is the same form. | `pdp_d_02_purchase.jpg`, `wish_d_01.jpg` | High | UX |
| C2 | **Sell flow dead-ends.** Users choose one of three regions, but all three "Get Started" buttons go to the same page, which says the online system "is down" and asks them to email instead. | `sell_d_01.jpg`, `sell_d_02_deadend.jpg` | High | UX |
| C3 | **Purchase UI is a default PayPal form**: unlabelled native select (18 px tall), free-text "Contact Number for Delivery" (19 px tall), delivery total only visible inside the dropdown text, and the card surcharge in ~9 px red text below the button. | `pdp_d_02_purchase.jpg`, `pdp_m_02_purchase.jpg` | High | UX/A11y |
| C4 | **Hero CTAs have no hierarchy.** "Shop fitness equipment" and "My wish list" are identical outlined buttons pushed to opposite edges; a third outlined "Browse equipment" floats over the hero photo. | `home_d_01.jpg` | Medium | UI |
| C5 | No phone number, email or hours in the header, footer or mobile menu — contact details live only on the Locations page. | `home_d_04.jpg`, `nav_m_open.jpg` | Medium | UX |
| C6 | Key buying facts (condition meaning, delivery areas/prices, deposits, no returns on used equipment) are scattered across product pages and a hard-to-reach policy page. | Policy page | Medium | UX |

### D. Visual design (UI)

| # | Finding | Evidence | Sev. | Type |
|---|---|---|---|---|
| D1 | **Captions are illegible over photos.** Product names and prices are white text placed directly over white/grey machine frames and tiled walls. | `list_d_captions_crop.png`, `list_m_01.jpg` | High | UI/A11y |
| D2 | **Low-contrast headings over imagery.** "Equipment Wish List" title is nearly invisible over the hero; "Home" in the H1 is grey on black; "Why so affordable?" heading is cut by the fixed header. | `wish_d_01.jpg`, `home_d_01.jpg`, `home_d_03.jpg` | Medium | UI/A11y |
| D3 | **Inconsistent typography.** Oxygen (headings), Montserrat (body/nav), a serif fallback for the struck-through price, underlined product titles that aren't links, uppercase 12 px nav. | `pdp_d_01.jpg` | Medium | UI |
| D4 | Same stock "couple + equipment" collage reused as the hero on four pages; it doesn't show the business's own inventory or warehouse. *(subjective)* | Multiple | Low | UI |
| D5 | Brand-logo strip is a single image with duplicated logos (Nautilus, York, Star Trac, Troy, SportsArt twice) and implies brand relationships without explanation. | `home_d_04.jpg` | Low | UI |
| D6 | Mobile: centered 16-line paragraph before any product; "wit h" word break in the purchase note. | `home_m_01.jpg`, `pdp_m_02_purchase.jpg` | Low | UI |

### E. Accessibility (axe-core 4.10.2, WCAG A/AA rules)

| Page | Violations |
|---|---|
| Home | `image-alt` ×3 (critical), `frame-title` ×3 (serious); best-practice: no `<h1>`, no `<main>` landmark |
| View Equipment | `image-alt` ×90 (critical), `link-name` ×8 (serious) |
| Product (Cybex Smith 5340) | `image-alt` ×10, `label` ×1, `select-name` ×1 (critical), `color-contrast` ×2 (serious) |
| Wish List | `list` ×1 (serious) |
| Locations | `frame-title` ×1, `list` ×1 (serious) |
| Sell Your Equipment | none detected |

Manual checks: purchase select and phone input are 18–19 px tall (below WCAG 2.2 SC 2.5.8 24 px minimum); text-over-image contrast (D1/D2) can't be computed by axe but fails visually; no visible skip link.

### F. Performance (indicative, homepage, warm cache, 1440×900)

| Metric | Value |
|---|---|
| Requests | 50 (15 CSS, 11 JS, 9 img, 3 YouTube iframes) |
| Decoded resources | ~4.6 MB |
| LCP | 0.80 s · CLS 0.004 · DOMContentLoaded 0.70 s · load 3.27 s |

LCP and CLS were **good** in this test — performance is *not* a major weakness of the original and the case study will not claim otherwise. The main technical cost is three YouTube iframes on the homepage and 37 script tags.

---

## 3. What works (keep)

- Real photos of real machines, usually in a consistent setting (tiled wall / warehouse). These are the brand's most credible asset.
- Honest condition ratings (functional vs cosmetic, out of 10) and "weight plates not included" notes.
- Original-price vs. current-price framing that communicates value.
- Clear delivery tiers with explicit surcharges, and local pickup.
- A simple, recognisable black-and-white identity and Montserrat typography.

## 4. Redesign objectives (derived)

1. **Find the right machine fast** — search, type/brand/price filters, sorting, accurate categories.
2. **One source of truth per item** — single price, explicit availability (In stock / Sold), complete or hidden specs.
3. **Trustworthy buying** — clear fulfilment selector with live totals, card-fee disclosure before payment, policies summarised at the decision point.
4. **Fix the wish-list mental model** — "Save" items + a separate "Request an item" alert.
5. **Working sell-side funnel** — one guided form, region captured as a field.
6. **Accessible & legible** — WCAG 2.2 AA contrast, labels, focus, 44 px touch targets, no text over busy photos.
7. **Evolve, not replace, the brand** — keep black/white, Montserrat and the wordmark; let the business's own photography lead.
