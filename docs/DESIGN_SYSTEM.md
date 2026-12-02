# Design System — Surplus Gym & Fitness (redesign)

Live reference: `/design-system`. Source of truth: `src/styles/index.css` (`@theme` tokens) and `src/components/ui/*`.

## Brand evolution
| | Original | Redesign |
|---|---|---|
| Palette | Black / white / greys; red only on struck prices | Ink + paper + warm "concrete" neutrals; one accent **signal #C2361A** for primary action and price |
| Type | Oxygen headings, Montserrat body/nav, serif fallback in prices | Montserrat (kept) for UI/body, **Barlow Condensed** display, **Cinzel** wordmark echoing the original serif logo |
| Imagery | Stock "model + equipment" collage | The business's own warehouse photos, 4:3, unfiltered |
| Components | Weebly defaults, outlined buttons everywhere | Typed component library with a 3-level button hierarchy |

## Tokens
**Colour** — `ink #0E0E0E`, `iron-900 #161616`, `paper #FBFAF7`, `concrete-50/100/200/300`, `signal #C2361A` (hover `#A82E15`, on-dark `#FF8A6A`), `muted #5C5C58` (6.4:1 on paper), `muted-inverse #A3A3A0` (7.1:1 on iron-900), `line #DCD9D1`, `line-strong #C4C0B6`, semantic `success #1F7A44`, `warning #8A5A00`, `danger #B42318`, `info #1D5FA8` (each with a `-soft` tint).
White on signal = 5.5:1; signal-on-dark on ink = 8.4:1.

**Type scale** (rem / line-height): xs .8125/1.25 · sm .875/1.375 · base 1/1.625 · lg 1.125/1.75 · xl 1.375/1.875 · 2xl 1.75/2.125 · 3xl 2.25/2.5 · 4xl 3/3.125 · 5xl 4/4 · 6xl 5.5/5.25. Utilities: `.display` (condensed caps), `.eyebrow` (13px caps +14% tracking), `.tabular` (tabular numerals for prices).

**Spacing** 4px base (Tailwind scale). **Radius** xs 2 · sm 4 · md 6 · lg 10. **Elevation** `shadow-card`, `shadow-raised`, `shadow-overlay`. **Container** 1280px with 16/24/32px gutters. **Breakpoints** Tailwind defaults (640/768/1024/1280/1536) + `xs` 384.

**Motion** `--dur-micro 150ms` (hover/press), `--dur-standard 240ms` (tabs, accordion, filters), `--dur-large 400ms` (modal/drawer/reveal); easing `cubic-bezier(.2,.8,.2,1)`. `MotionConfig reducedMotion="user"` + CSS `prefers-reduced-motion` fallback.

## Components
| Component | Variants / props | Notes |
|---|---|---|
| `Button` / `ButtonLink` | `variant`: primary · secondary · tertiary · outline · destructive · ghost; `size`: sm · md · lg · icon; `tone`: light · dark; `leadingIcon`, `trailingIcon`, `loading`, `fullWidth`, disabled | 44px default min height; 3px focus ring; trailing icon nudges on hover; press translates 1px |
| `TextField`, `TextArea`, `Select`, `Checkbox` | `label`, `hint`, `error`, `optional`, `hideLabel` | Visible labels, `aria-invalid`, `aria-describedby` to hint/error, error text explains the fix |
| `Badge` | neutral · dark · signal · success · warning · danger · info | |
| `Alert` | info · success · warning · error | `role=status` / `alert` |
| `EmptyState`, `Skeleton`, `ConditionMeter` | | Condition meter visualises the business's own 0–10 functional/cosmetic scores |
| `Tabs` | items, `defaultId`, `onChange` | WAI-ARIA tabs, arrow/Home/End keys, shared-layout underline |
| `Accordion` | items, `level` | `aria-expanded`/`aria-controls`, height animation |
| `Breadcrumbs` | `tone` light/dark | |
| `Pagination` | page, pages, onPage | |
| `Modal`, `Drawer` | title, description, footer / side, dark | Focus trap, Escape, scroll lock, focus return |
| `ToastProvider` / `useToast` | success · info · error | `aria-live=polite`, auto-dismiss 4.2s |
| `Reveal` | delay, `as` | Scroll reveal, once, 18px travel |
| `ProductCard`, `SaveButton` | | Stretched-link card; independent 44px save toggle with toast |
| Layout: `SiteHeader`, `SiteFooter`, `DemoBanner`, `Wordmark` | | Utility bar with phone/email/hours; mobile drawer with search and tap-to-call |

## Usage rules
1. One `primary` button per group. Secondary for supporting actions; tertiary for inline actions.
2. Signal colour only for primary actions, prices and focus — never decoration.
3. No text on top of busy photography; captions live in card bodies.
4. Never show empty spec fields — omit and offer "Ask us".
5. Every form error says how to fix the problem.
