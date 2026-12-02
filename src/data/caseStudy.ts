/**
 * Case-study comparison data. Marker coordinates are percentages of the screenshot.
 * Original markers were placed by hand on real captures of surplusgymequipment.com (3 Dec 2026).
 * Redesign markers were measured from the live DOM with Playwright (qa/boxes.py) in the same state
 * and viewport as the screenshot. The same JSON-like data generates the annotated PNGs in
 * public/portfolio-assets/annotated/.
 */
export interface Marker { x: number; y: number; text: string }
export interface Shot { src: string; w: number; h: number; alt: string; markers: Marker[]; device: "desktop" | "mobile" }
export interface Comparison {
  id: string;
  title: string;
  area: string;
  audit: string[];
  original: Shot;
  redesign: Shot;
  problems: string[];
  ui: string[];
  ux: string[];
  rationale: string;
  impact: { user: string; business: string };
}

const O = (f: string) => `/original-screenshots/${f}`;
const R = (f: string) => `/redesigned-screenshots/${f}.webp`;

export const comparisons: Comparison[] = [
  {
    id: "hero", title: "Homepage hero & calls to action", area: "Home · desktop 1440", audit: ["C4", "D2", "D4"],
    original: { src: O("home_d_01.jpg"), w: 800, h: 500, device: "desktop", alt: "Original homepage hero: stock photo collage, white headline, two outlined buttons far apart", markers: [
      { x: 37, y: 9, text: "A third outlined button floats over the hero photo" },
      { x: 29.5, y: 54, text: "“Shop” and “My wish list” are identical outlined buttons — no primary action" },
      { x: 59, y: 31.6, text: "“HOME” is grey on black, the weakest word in the headline" },
      { x: 90, y: 12, text: "Stock collage — none of the business's own inventory is shown" },
    ]},
    redesign: { src: R("home_d_hero"), w: 1440, h: 900, device: "desktop", alt: "Redesigned homepage hero: condensed headline, filled Shop equipment button, outlined Sell button, real warehouse photo with price card", markers: [
      { x: 22.8, y: 69.6, text: "One filled primary action: Shop equipment" },
      { x: 39.3, y: 69.6, text: "Sell your equipment kept as an outlined secondary action" },
      { x: 90.7, y: 66.9, text: "A real machine from the warehouse, with price and saving, links straight to its page" },
      { x: 86.5, y: 10.3, text: "Search is available from every page" },
      { x: 79.1, y: 5.1, text: "Phone, email and hours sit in a utility bar" },
    ]},
    problems: ["Three equally weighted outlined buttons compete; none reads as the main path.", "The hero image is a generic collage that says nothing about used, inspected inventory.", "The emphasis word is the lowest-contrast part of the headline."],
    ui: ["Filled signal-red primary button + outlined secondary; consistent 12px gap, aligned to the text column.", "Headline set in Barlow Condensed at 100px; the accent word uses the on-dark signal tint (8.4:1 contrast) rather than grey.", "The stock collage is replaced by the business's own warehouse photo, uncropped."],
    ux: ["The main journey (browse inventory) is unambiguous; selling is one level down, not removed.", "The price card gives a concrete example of the value proposition and a one-click path into a product.", "Three short facts (pickup/curbside, condition scores, appointments) answer the first questions on desktop."],
    rationale: "Used-equipment buyers arrive to look at machines. Leading with one real machine at a real price proves the “fraction of the cost” promise better than a slogan, and a single filled button removes the need to choose.",
    impact: { user: "Faster orientation: what the business sells and where to start is visible without scrolling.", business: "Clearer path from landing to product pages, where purchases and enquiries happen." },
  },
  {
    id: "discovery", title: "Equipment discovery: search, filters & categories", area: "View Equipment → Shop · desktop 1440", audit: ["B1", "B2", "B3"],
    original: { src: O("list_d_02.jpg"), w: 800, h: 500, device: "desktop", alt: "Original listing: category icons on black, then a grid of photos with white captions", markers: [
      { x: 50, y: 13, text: "Category icons link to another domain (surplusgandf.weebly.com) with a broken anchor" },
      { x: 36, y: 42, text: "~85 items on one page: no search, filters or sorting" },
      { x: 78.5, y: 60, text: "A VersaClimber (cardio) is filed under “Weight Machines”" },
    ]},
    redesign: { src: R("list_d_01"), w: 1440, h: 900, device: "desktop", alt: "Redesigned shop page: search field, sort menu, type and brand filters with counts, product grid", markers: [
      { x: 77.5, y: 35, text: "Keyword search across brand, model and features" },
      { x: 24, y: 43.5, text: "Type, brand, price and availability filters with live counts" },
      { x: 47.5, y: 43.5, text: "Uniform cards: brand, name, price, saving, condition" },
    ]},
    problems: ["Finding one machine means scrolling ~7,800px and reading every caption.", "The only shortcuts (category icons) are broken.", "Categories don't match their contents."],
    ui: ["Two-column layout: 240px filter rail + responsive 1–3 column grid.", "Filter groups separated by hairlines and small-caps legends; counts in tabular figures.", "Active filters appear as removable dark chips with a “Clear all” tertiary action."],
    ux: ["Search, type, brand (the way buyers think: “a Hammer Strength curl”) and price filters update results instantly.", "All filter state lives in the URL, so results can be shared and “Back to results” restores them.", "Sold items are hidden by default but can be shown; empty results offer “Request an item” instead of a dead end."],
    rationale: "Every competitor reviewed lets buyers browse by type and brand. The original's data already had brands in the titles; structuring it turns a long scroll into a two-click query.",
    impact: { user: "Example journey “Hammer Strength or Cybex under $1,500” goes from scanning ~85 captions to 3 filter clicks.", business: "Less abandonment on the catalogue; shareable filtered links for phone and email sales conversations." },
  },
  {
    id: "cards", title: "Product cards", area: "Listing tiles · desktop", audit: ["D1", "A2", "A4"],
    original: { src: O("list_d_captions_crop.png"), w: 464, h: 235, device: "desktop", alt: "Close-up of original tiles: white captions overlapping white machine frames", markers: [
      { x: 17.7, y: 39, text: "White caption over a white machine frame — name and price unreadable" },
      { x: 51, y: 39, text: "Price and name are one string; no structure" },
      { x: 85, y: 39, text: "No availability, condition or brand hierarchy" },
    ]},
    redesign: { src: R("cards_d"), w: 1918, h: 802, device: "desktop", alt: "Three redesigned product cards with photo, resistance badge, save button, brand, name, price, saving and condition", markers: [
      { x: 16.8, y: 30.9, text: "Text moved off the photo; resistance badge + independent save control" },
      { x: 29.8, y: 64.1, text: "Brand eyebrow, model as the title" },
      { x: 48.5, y: 81.8, text: "Price is the largest element; old price struck, saving calculated" },
      { x: 96.1, y: 86.3, text: "Condition scores: functional · cosmetic" },
    ]},
    problems: ["Captions sit on busy photos and fail contrast.", "Sold items look identical to available ones.", "Price, brand and model are mashed into one caption with inconsistent casing."],
    ui: ["Text moved off the photo into a white card body; brand as a small-caps eyebrow, model as the title, price as the largest element.", "Former price struck through with the saving calculated beside it.", "Condition scores shown as “10/10 · 7/10” in tabular numerals; resistance type as a badge."],
    ux: ["The whole card is one link; the save heart is a separate 44px control with a toast confirming the action.", "Sold items show a “Sold” badge, greyscale photo and struck price — never a live-looking price."],
    rationale: "In a catalogue of one-off machines, the card is the decision surface. Buyers compare price, brand and condition; each now has a fixed position so the eye can scan a row.",
    impact: { user: "Readable at a glance on any photo; honest availability.", business: "Fewer “is this still available?” enquiries about sold machines." },
  },
  {
    id: "pdp", title: "Product detail", area: "Product page · desktop 1440", audit: ["D3", "B8", "A6"],
    original: { src: O("pdp_d_01.jpg"), w: 800, h: 505, device: "desktop", alt: "Original product page: photo slideshow left, card right with underlined title, red serif struck price, grey price", markers: [
      { x: 67, y: 27, text: "Title is underlined like a link but isn't one" },
      { x: 57, y: 37.6, text: "Old price in a different (serif) font, in red" },
      { x: 57, y: 42.4, text: "Current price in grey — weaker than the old price" },
      { x: 30, y: 14, text: "No breadcrumb or way back to the list" },
    ]},
    redesign: { src: R("pdp_d_01"), w: 1440, h: 900, device: "desktop", alt: "Redesigned product page: breadcrumb, large photo gallery, title, signal-red price, availability badge, condition meter, delivery options", markers: [
      { x: 31.8, y: 20.6, text: "Breadcrumb + “Back to results” (filters preserved)" },
      { x: 66.1, y: 46.1, text: "Current price is the most prominent element; saving and availability beside it" },
      { x: 90.6, y: 60.6, text: "Condition shown as two 10-segment meters, with “How we rate” explained" },
    ]},
    problems: ["The visual hierarchy inverts: the old price outshouts the current one.", "Mixed typefaces and decoration make the page feel unmaintained.", "Product pages are dead ends."],
    ui: ["Single type family for UI (Montserrat) with tabular price figures; price in the accent colour at 36px.", "Gallery with thumbnails, keyboard arrows and a 300ms cross-fade; sticky on desktop while the buying panel scrolls.", "Specifications as a definition list; empty template fields from the original are omitted instead of shown blank."],
    ux: ["Breadcrumb, back-to-results and “You might also like” remove dead ends.", "Missing dimensions get an “Ask us — we'll measure it” prompt rather than empty placeholders.", "Buying details (condition scale, deposits, returns, card surcharge) sit in an accordion at the point of decision."],
    rationale: "The business's honest data — functional vs cosmetic scores — is a trust asset that was buried in a bullet list. Visualising it and fixing the price hierarchy lets the page sell the machine on facts.",
    impact: { user: "Understands price, condition and terms without leaving the page.", business: "More confident purchases; fewer pre-sale questions about basics." },
  },
  {
    id: "purchase", title: "Pickup, delivery & price clarity", area: "Purchase panel · desktop 1440", audit: ["C3", "C1"],
    original: { src: O("pdp_d_02_purchase.jpg"), w: 800, h: 500, device: "desktop", alt: "Original purchase area: Add to wish list button, unstyled dropdown, small phone field, PayPal Buy Now, tiny red fee note", markers: [
      { x: 58, y: 57.6, text: "“Add to wish list” opens an unrelated request form" },
      { x: 64, y: 70, text: "Delivery choice hidden in an 18px native dropdown; totals only inside option text" },
      { x: 58, y: 75.4, text: "Unlabelled-looking 19px phone field" },
      { x: 69, y: 84, text: "4% card surcharge in ~9px red text below the button" },
    ]},
    redesign: { src: R("pdp_d_purchase"), w: 1440, h: 900, device: "desktop", alt: "Redesigned purchase panel: delivery radio cards with surcharges, itemised total including card surcharge, Buy now and Ask buttons", markers: [
      { x: 91.8, y: 29.9, text: "Every option visible as a 52px radio card with its surcharge" },
      { x: 91.8, y: 59.5, text: "Itemised total updates live (announced to screen readers)" },
      { x: 70.6, y: 53.2, text: "Card surcharge disclosed and included before paying" },
      { x: 71.7, y: 66.1, text: "One primary (Buy now) + secondary (Ask about this machine)" },
    ]},
    problems: ["The real cost is only discoverable by opening a dropdown and doing arithmetic.", "The fee is disclosed after the call to action, in unreadable type.", "Touch targets are below the WCAG 2.2 24px minimum."],
    ui: ["Radio cards with a 2px selected border; surcharge right-aligned in tabular numerals.", "Summary as a definition list: item, delivery, card surcharge, total.", "Buttons share one row on desktop and stack full-width on mobile."],
    ux: ["Price transparency before commitment: switching delivery or card payment recalculates instantly.", "“Ask about this machine” opens a pre-filled modal (focus-trapped, Escape to close), so questions don't require leaving the page.", "Deposit holds (where offered) show “due today” and the balance at collection."],
    rationale: "For $1–5k purchases with freight, surprise costs are the main reason to hesitate. Showing totals inline is the single highest-value change on the page.",
    impact: { user: "No surprise fees; total known before checkout.", business: "Fewer abandoned PayPal sessions and fee disputes (expected — not measured)." },
  },
  {
    id: "mobile-purchase", title: "Mobile purchase controls", area: "Product page · mobile 375", audit: ["C3", "D6"],
    original: { src: O("pdp_m_02_purchase.jpg"), w: 394, h: 853, device: "mobile", alt: "Original mobile purchase controls: tiny dropdown and text field, PayPal button", markers: [
      { x: 51, y: 45, text: "18px-tall dropdown on a touch screen" },
      { x: 34, y: 51, text: "19px phone input" },
      { x: 84, y: 16, text: "Broken word wrap: “wit h any questions”" },
      { x: 50, y: 61, text: "Fee note in ~9px type" },
    ]},
    redesign: { src: R("pdp_m_purchase"), w: 750, h: 1624, device: "mobile", alt: "Redesigned mobile purchase: large radio cards, total, full-width Buy now button", markers: [
      { x: 94.1, y: 18.5, text: "Full-width, 52px radio cards" },
      { x: 94.1, y: 54.9, text: "Total in 30px tabular figures" },
      { x: 94.1, y: 62.2, text: "Full-width 52px primary button" },
    ]},
    problems: ["Controls are too small to tap reliably.", "Type breaks mid-word."],
    ui: ["All interactive elements ≥44px tall; body copy never below 13px.", "`text-wrap: pretty` and balanced headings prevent orphans and broken words."],
    ux: ["Thumb-reachable, full-width actions; labels are part of the tap target."],
    rationale: "Most home-gym buyers will compare machines on a phone. Purchase controls must be as easy as browsing.",
    impact: { user: "Fewer mis-taps and zoom-to-read moments.", business: "Mobile purchases become realistic rather than an email fallback." },
  },
  {
    id: "sold", title: "Sold items", area: "Sold state · desktop 1440", audit: ["A2"],
    original: { src: O("soldout_d_01.jpg"), w: 772, h: 483, device: "desktop", alt: "Original generic sold-out page: 'Sorry, it just sold' over a bench photo, empty title bar", markers: [
      { x: 70, y: 20, text: "Empty title bar — the page doesn't say which item sold" },
      { x: 30, y: 40, text: "A generic bench photo, not the item the buyer clicked" },
      { x: 57, y: 48.4, text: "“Add to wish list” again leads to the request form" },
    ]},
    redesign: { src: R("pdp_d_sold"), w: 1440, h: 900, device: "desktop", alt: "Redesigned sold product: greyscale photo, struck price, Sold badge, info message, Get alerted for similar button", markers: [
      { x: 62.9, y: 39.4, text: "Same item, same photo — price struck and “Sold” badge" },
      { x: 91.8, y: 64.3, text: "Plain-language status message" },
      { x: 70.5, y: 74.3, text: "“Get alerted for similar” pre-fills the request form with this item" },
    ]},
    problems: ["13 listing tiles show a live price but open a generic “just sold” page.", "Buyers lose context about what they clicked."],
    ui: ["Sold products keep their page: greyscale photo, struck price, dark “Sold” badge."],
    ux: ["Sold items are excluded from results by default (toggle to include).", "The alert action carries the item name into the request form so the buyer doesn't retype it."],
    rationale: "A sale is good news for the business; it shouldn't feel like an error to the next buyer. Turning it into a lead (an alert request) keeps the visitor.",
    impact: { user: "No bait-and-switch feeling; a clear next step.", business: "Sold listings generate demand signals instead of bounces." },
  },
  {
    id: "wishlist", title: "Wish list: saved items vs. requests", area: "Wish list · desktop 1440", audit: ["C1", "D2"],
    original: { src: O("wish_d_01.jpg"), w: 800, h: 505, device: "desktop", alt: "Original wish list page: heading barely visible over collage, request form below", markers: [
      { x: 50, y: 36, text: "Page heading nearly invisible over the photo" },
      { x: 37, y: 93, text: "“Wish list” is actually a request form for items not in stock" },
    ]},
    redesign: { src: R("wish_d_saved"), w: 1440, h: 900, device: "desktop", alt: "Redesigned wish list with explainer, tabs for Saved equipment and Request an item, and saved machines", markers: [
      { x: 60.7, y: 35, text: "One-line explanation of the two features" },
      { x: 91.8, y: 46.8, text: "Tabs: Saved equipment (with count) and Request an item" },
      { x: 91.8, y: 54.6, text: "Saved machines with price, removal and “Ask about these items”" },
    ]},
    problems: ["The label promises saving; the feature is an enquiry form.", "There is no way to shortlist machines while comparing."],
    ui: ["Heading on a plain surface; accessible tabs with a sliding underline (240ms)."],
    ux: ["Hearts on cards and product pages save instantly (persisted in the browser) with a header counter.", "The request form keeps the original fields, adds an optional type, and gives format hints and inline validation.", "“Ask about these items” pre-fills the contact form with the shortlist."],
    rationale: "The business vocabulary (“Wish list”) was kept because returning customers know it — but it now does what the word implies, while the request feature is preserved and labelled honestly.",
    impact: { user: "Can shortlist and compare; understands what each form does.", business: "Shortlists turn into one multi-item enquiry instead of several emails." },
  },
  {
    id: "sell", title: "Sell your equipment", area: "Sell flow · desktop", audit: ["C2"],
    original: { src: O("sell_d_02_deadend.jpg"), w: 772, h: 483, device: "desktop", alt: "Original 'Sell 2' page saying the online system is down and to email instead", markers: [
      { x: 14, y: 30, text: "Reached after choosing one of three regions — all three buttons go here" },
      { x: 48, y: 83, text: "“Our online equipment purchasing system is down” — the flow dead-ends" },
    ]},
    redesign: { src: R("sell_d_01"), w: 1440, h: 900, device: "desktop", alt: "Redesigned sell page: service areas in hero, 3-step form with region radio cards", markers: [
      { x: 54, y: 68.3, text: "Three clear steps: location → equipment → contact" },
      { x: 54, y: 74.9, text: "Region becomes a form field, not three identical buttons" },
      { x: 84.2, y: 89.5, text: "Email remains as an alternative, not the only option" },
    ]},
    problems: ["Users make a meaningless choice (region) and then hit a dead end.", "Page title “SELL 2” is visible in the browser tab."],
    ui: ["Step indicator with completed-state checks; region radio cards; drag-or-choose photo picker with previews."],
    ux: ["All information the team needs (region, equipment list, timeline, photos, contact) is collected in one guided form with validation.", "Unsupported regions get a clear alternative (email) up front."],
    rationale: "Facility sellers are the supply side of the business. A working intake form is as important as checkout.",
    impact: { user: "Can submit a complete equipment list in a couple of minutes.", business: "Structured, comparable sell leads instead of free-form emails (demo — not connected)." },
  },
  {
    id: "contact", title: "Visit & contact", area: "Locations → Visit & contact · desktop", audit: ["B5", "C5", "A7"],
    original: { src: O("locations_d_01.jpg"), w: 772, h: 483, device: "desktop", alt: "Original Locations page titled CONTACT US over the stock collage", markers: [
      { x: 91.6, y: 4.8, text: "Nav says “Locations”…" },
      { x: 49, y: 33.5, text: "…the page says “Contact Us”" },
      { x: 67, y: 78, text: "Hours and address are below the fold, under a map embed" },
    ]},
    redesign: { src: R("contact_d_01"), w: 1440, h: 900, device: "desktop", alt: "Redesigned Visit & contact page: warehouse address card with directions and call buttons, hours table, message form", markers: [
      { x: 43.8, y: 43, text: "Address with “Get directions” and tap-to-call" },
      { x: 46, y: 69.8, text: "Hours as a real table; “by appointment” made explicit" },
      { x: 91.8, y: 45.5, text: "Contact form with inline validation" },
    ]},
    problems: ["Label mismatch between navigation and page.", "Essential visit information is buried."],
    ui: ["Dark address card as the visual anchor; separate cards for the two email addresses by purpose."],
    ux: ["Contact details are also in the utility bar, footer and mobile menu on every page.", "The form pre-fills when arriving from a product, shortlist or saved items."],
    rationale: "Buyers of large machines often want to see them first; making the appointment-only visit easy is part of the sales process.",
    impact: { user: "Address, hours and phone are one glance away.", business: "More booked visits and calls (expected)." },
  },
  {
    id: "mobile-nav", title: "Mobile navigation", area: "Menu · mobile 375", audit: ["C5"],
    original: { src: O("nav_m_open.jpg"), w: 394, h: 853, device: "mobile", alt: "Original mobile menu: five small text links on a white screen", markers: [
      { x: 50, y: 8, text: "No search" },
      { x: 50, y: 53, text: "No phone, email or hours — most of the screen is empty" },
    ]},
    redesign: { src: R("nav_m_open"), w: 750, h: 1624, device: "mobile", alt: "Redesigned mobile menu drawer: search field, large links, phone, email and hours", markers: [
      { x: 93.1, y: 11.1, text: "Search first" },
      { x: 93.1, y: 19.5, text: "52px links; current page highlighted" },
      { x: 93.1, y: 61.7, text: "Tap-to-call, email and hours" },
    ]},
    problems: ["The menu offers only page links; the most common mobile action — calling — isn't there."],
    ui: ["Dark drawer slides in (320ms), backdrop dims the page; focus is trapped and returns to the menu button."],
    ux: ["Search, navigation and contact in one place; closes automatically on navigation."],
    rationale: "On a phone, “call about this machine” is often the conversion. It belongs in the menu.",
    impact: { user: "One tap to call from anywhere.", business: "More phone enquiries from mobile visitors (expected)." },
  },
  {
    id: "mobile-home", title: "Mobile homepage", area: "Home · mobile 375", audit: ["D6", "C4"],
    original: { src: O("home_m_01.jpg"), w: 394, h: 853, device: "mobile", alt: "Original mobile homepage: collage, headline, long centered paragraph, two outlined buttons", markers: [
      { x: 50, y: 56, text: "An 8-line centered paragraph before any product" },
      { x: 50, y: 85, text: "Two outlined buttons with equal weight" },
    ]},
    redesign: { src: R("home_m_01"), w: 750, h: 1624, device: "mobile", alt: "Redesigned mobile homepage: headline, short copy, full-width primary and secondary buttons", markers: [
      { x: 94.1, y: 63.6, text: "Full-width primary action above the fold" },
      { x: 94.1, y: 82.8, text: "A real machine and price follow directly" },
    ]},
    problems: ["Text-first layout delays the inventory.", "No clear primary action."],
    ui: ["Left-aligned copy at 16/28, 52px headline; desktop-only facts hidden on small screens."],
    ux: ["Inventory and the main action come first; supporting information moves further down."],
    rationale: "Inventory first, at every breakpoint.",
    impact: { user: "Gets to equipment faster on a phone.", business: "Higher click-through from mobile landing (expected)." },
  },
  {
    id: "footer", title: "Footer", area: "Footer · desktop 1440", audit: ["D5", "B6", "C5"],
    original: { src: O("home_d_04.jpg"), w: 800, h: 500, device: "desktop", alt: "Original footer: collage of brand logos with duplicates, then copyright and four links", markers: [
      { x: 50, y: 70, text: "Single image of logos with duplicates (Nautilus, York, Star Trac…)" },
      { x: 60, y: 90, text: "No address, phone or hours; “Policy” link is malformed" },
    ]},
    redesign: { src: R("home_d_footer"), w: 1440, h: 900, device: "desktop", alt: "Redesigned footer with wordmark, shop and company links, address, phone and hours", markers: [
      { x: 91.8, y: 70.3, text: "Address, hours and tap-to-call on every page" },
      { x: 81.8, y: 76.9, text: "Working links to policies, reviews and selling" },
    ]},
    problems: ["The footer carries no contact information and one broken link."],
    ui: ["Four-column footer with small-caps group labels; brands appear as real filter links on the homepage instead of a logo collage."],
    ux: ["Every link verified by automated tests; reviews link opens Google in a new tab and says so."],
    rationale: "Footers are where people look for contact details and terms; they should always answer “how do I reach you?”.",
    impact: { user: "Contact and policies always one scroll away.", business: "Fewer lost leads from unreachable pages." },
  },
];

/** Measured results (see docs/QA_REPORT.md for method and dates). */
export const metrics = {
  date: "3 December 2026",
  redesign: {
    lighthouse: [
      { page: "Home", mobile: { perf: 88, a11y: 100, bp: 100 }, desktop: { perf: 100, a11y: 100, bp: 100 } },
      { page: "Shop", mobile: { perf: 90, a11y: 100, bp: 100 }, desktop: { perf: 100, a11y: 100, bp: 100 } },
      { page: "Product", mobile: { perf: 88, a11y: 100, bp: 100 }, desktop: { perf: 100, a11y: 100, bp: 100 } },
    ],
    cls: 0,
  },
  axe: [
    { page: "Home", before: 6, after: 0 },
    { page: "Listing", before: 98, after: 0 },
    { page: "Product", before: 14, after: 0 },
    { page: "Wish list", before: 1, after: 0 },
    { page: "Contact", before: 2, after: 0 },
  ],
  journeys: [
    { task: "Find Hammer Strength or Cybex under $1,500", before: "Scroll ~7,800px, read ~85 captions, open tiles to verify price", after: "3 clicks (2 brands + price)" },
    { task: "See the total with delivery & card fee", before: "Open dropdown, add surcharge, find 9px fee note, calculate", after: "Pick an option — total shown" },
    { task: "Save a machine to compare later", before: "Not possible", after: "1 tap" },
    { task: "Submit equipment for sale", before: "Pick region → dead end → write an email", after: "3-step form → confirmation" },
    { task: "Find the phone number on mobile", before: "Menu → Locations → scroll", after: "Menu (or any page footer)" },
  ],
};
