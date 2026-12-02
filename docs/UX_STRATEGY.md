# UX Strategy

## User goals (derived from the business's own segmentation; no interviews were conducted)

| Segment | Primary goal | Key questions | Assumption to validate |
|---|---|---|---|
| Home-gym builder | Find one specific machine at a good price | Will it fit? Can you deliver? What's the real total? | Most browse on mobile |
| PT / therapy studio | Find stretch & rehab-friendly machines (Technogym Flexability, Precor stretch, Cybex) | Condition? Can I see it first? | Values appointments |
| Commercial gym / CrossFit | Buy several pieces, or plates/flooring in bulk | Availability, delivery to my region | Will call before buying |
| Facility selling equipment | Get an offer fast | Do you service my area? What info do you need? | Has photos ready |

## Information architecture

```
ORIGINAL                                REDESIGN
Home                                    Home
View Equipment (one long page)          Shop equipment  /equipment
  └ product pages (dead ends)             ├ search · type · brand · price · sort · show sold
Sell Your Equipment → Sell 2 (dead end)   └ Product  /equipment/:slug
Wish List (request form)                    ├ fulfilment selector + live total
Locations (= Contact Us)                    ├ Save ♥ · Ask about this machine
Footer: Payments · Policy (broken)          └ Checkout (demo) → Confirmation
                                        Wish list  /wish-list
                                          ├ Saved equipment (tab)
                                          └ Request an item (tab, alert form)
                                        Sell your equipment  /sell  (3-step form → confirmation)
                                        Visit & contact  /contact (warehouse, hours, form)
                                        Buying policies  /policies (payments, deposits, returns, fees)
```

Navigation labels: **Shop equipment · Sell your equipment · Wish list · Visit & contact** + persistent search and saved-items count. "Wish List" is kept (brand vocabulary) but now means *saved items*, with request alerts as a clearly labelled tab.

## Key journeys — step counts

| Journey | Original | Redesign |
|---|---|---|
| Find a Hammer Strength machine under $1,000 | Open View Equipment → scroll ~7,800 px scanning white-on-photo captions → open each tile to verify price (prices differ) | Shop → Brand: Hammer Strength → Max $1,000 (2 interactions, results update live) |
| Understand total cost with delivery | Product → open native dropdown → read option text → find fee note under button | Product → pick fulfilment card (total + card-fee note update inline) |
| Save a machine for later | Not possible ("Add to wish list" opens a request form) | ♥ Save on card or product (1 click, persisted locally) |
| Sell equipment | Sell → pick region → "Get started" → told system is down → compose email | Sell → 3-step form (region, equipment, contact) → confirmation |
| Find phone number | Navigate to Locations | Visible in utility bar, footer and mobile menu on every page |

## Conversion strategy
- **One primary action per context.** Home hero: *Shop equipment* (primary) + *Sell your equipment* (secondary). Product page: *Buy now* (primary) + *Ask about this machine* (secondary) + *Save* (tertiary icon).
- **Price clarity before commitment.** Fulfilment options rendered as radio cards with the delivery surcharge and new total; card surcharge disclosed beside the total, not under the button.
- **Availability honesty.** Sold items hidden by default; optional "Show sold" toggle displays them greyed with a *Sold* badge and a "Get alerted for similar" link.
- **Reduce dead ends.** Every product page has breadcrumb, "Back to results" (preserves filters via URL), and "More from {brand}" / similar items.

## Design principles
1. **Inventory first.** Real machines appear above the fold on every breakpoint.
2. **Facts on the surface.** Price, condition, pickup/delivery, and fees are visible without opening anything.
3. **Warehouse honest.** The business's own photography, uncropped wear, plain language.
4. **One loud thing.** A single accent colour reserved for the primary action and the price.
5. **Accessible by default.** AA contrast, labelled controls, 44 px targets, visible focus, reduced-motion respect.
