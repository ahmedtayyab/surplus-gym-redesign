/**
 * Inventory sample transcribed from the live site (surplusgymequipment.com) on 3 Dec 2026.
 * Prices, previous prices, condition scores, highlights and fulfilment options are copied from
 * each item's own product page (the listing page sometimes shows a different price — see audit A1).
 * Nothing here is invented: where the original left dimensions blank, `dimensions` is omitted.
 * Photos are the business's own; see docs/ASSETS.md.
 */

export type CategoryId = "strength" | "stretch" | "cardio" | "free-weights" | "storage-flooring";
export type Status = "available" | "sold";

export interface FulfilmentOption {
  id: string;
  label: string;
  /** surcharge in USD added to the base price */
  surcharge: number;
  kind: "pickup" | "delivery" | "deposit" | "installed";
}

export interface Product {
  slug: string;
  brand: string;
  name: string;
  category: CategoryId;
  loading?: "Selectorized" | "Plate-loaded" | "Bodyweight";
  price: number;
  wasPrice?: number;
  status: Status;
  condition?: { functional: number; cosmetic: number };
  images: string[];
  highlights: string[];
  dimensions?: string;
  weight?: string;
  fulfilment: FulfilmentOption[];
  cardFeePct: number;
  note?: string;
  originalUrl: string;
  addedOrder: number;
}

export const categories: { id: CategoryId; label: string; short: string }[] = [
  { id: "strength", label: "Strength machines", short: "Strength" },
  { id: "stretch", label: "Stretching & mobility", short: "Stretching" },
  { id: "cardio", label: "Cardio", short: "Cardio" },
  { id: "free-weights", label: "Bars & plates", short: "Free weights" },
  { id: "storage-flooring", label: "Storage & flooring", short: "Storage" },
];

const O = "https://www.surplusgymequipment.com";
const pickup = (s = "Local pickup (no delivery)"): FulfilmentOption => ({ id: "pickup", label: s, surcharge: 0, kind: "pickup" });
const del = (id: string, label: string, surcharge: number): FulfilmentOption => ({ id, label, surcharge, kind: "delivery" });

export const products: Product[] = [
  {
    slug: "cybex-smith-machine-5340", brand: "Cybex", name: "Smith Machine 5340", category: "strength", loading: "Plate-loaded",
    price: 2000, wasPrice: 5200, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["smith5340-1", "smith5340-3", "smith5340-2"],
    highlights: ["Smith bar descends all the way to the floor", "Completely vertical bar path", "Weight plates in photos are not included"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 100), del("midwest", "Midwest curbside delivery", 282)],
    cardFeePct: 4, originalUrl: `${O}/cybex---smith-machine-5340.html`, addedOrder: 30,
  },
  {
    slug: "life-fitness-pro-2-bicep-curl", brand: "Life Fitness", name: "Pro 2 Bicep Curl", category: "strength", loading: "Selectorized",
    price: 1200, wasPrice: 2600, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["lfbicep-1", "lfbicep-2"],
    highlights: ["200 lb weight stack", "Breaks down for transport and doorways"],
    dimensions: "55″ H × 41″ W × 45″ L", weight: "450 lb",
    fulfilment: [pickup(), del("local", "Local curbside delivery", 92), del("regional", "Regional curbside delivery", 244), del("east", "East Coast curbside delivery", 636)],
    cardFeePct: 4, originalUrl: `${O}/life-fitness---pro-2-bicep-curl.html`, addedOrder: 29,
  },
  {
    slug: "technogym-flexability-posterior", brand: "Technogym", name: "Flexability Posterior Stretch", category: "stretch", loading: "Bodyweight",
    price: 3999, wasPrice: 5999, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["flexpost-1"],
    highlights: ["Stretch angle from 0 to 110 degrees", "Targets back, hamstrings, glutes, calves and the full posterior chain", "Highly sought-after machine"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 100), del("mi", "Michigan curbside delivery", 226), del("oh", "Ohio curbside delivery", 273), del("nc", "North Carolina curbside delivery", 582), del("tx", "Texas curbside delivery", 547), del("ca", "California curbside delivery", 273), del("fl", "Florida curbside delivery", 649)],
    cardFeePct: 4, originalUrl: `${O}/technogym---flexability-posterior-in-stock.html`, addedOrder: 28,
  },
  {
    slug: "icarian-functional-trainer", brand: "Icarian", name: "Functional Trainer / Cable Crossover", category: "strength", loading: "Selectorized",
    price: 1500, wasPrice: 2800, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["icarian-1"],
    highlights: ["Dual weight stacks with adjustable pulleys", "Heavy-duty commercial build"],
    dimensions: "91″ H × 96″ W × 60″ D", weight: "842 lb",
    fulfilment: [pickup(), del("local", "Local curbside delivery", 120), del("mi", "Michigan curbside delivery", 212), del("oh", "Ohio curbside delivery", 332)],
    cardFeePct: 4, originalUrl: `${O}/icarian---functional-trainer.html`, addedOrder: 27,
  },
  {
    slug: "quantum-pullover-machine", brand: "Quantum Fitness", name: "Pullover Machine", category: "strength", loading: "Selectorized",
    price: 1500, wasPrice: 3250, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["quantum-1"],
    highlights: ["Rare adjustable cam system", "Foot lever for safe entry", "Overbuilt frame"],
    fulfilment: [pickup("Local pickup (Southfield, MI)"), del("local", "Local curbside delivery", 100), del("midwest", "Midwest regional curbside delivery", 330), del("east", "East Coast curbside delivery", 582)],
    cardFeePct: 4, originalUrl: `${O}/quantum---pullover-machine.html`, addedOrder: 26,
  },
  {
    slug: "technogym-flexability-anterior", brand: "Technogym", name: "Flexability Anterior Stretch", category: "stretch", loading: "Bodyweight",
    price: 1500, wasPrice: 4500, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["flexant-1"],
    highlights: ["Wide range of stretch angles for all comfort levels", "Stretches the legs and anterior chain"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 100), del("midwest", "Midwest regional curbside delivery", 200), del("east", "East Coast curbside delivery", 482)],
    cardFeePct: 4, note: "The original page describes this card fee as non-refundable.", originalUrl: `${O}/technogym---anterior-flexability-stretch-machine.html`, addedOrder: 25,
  },
  {
    slug: "hammer-strength-decline-press", brand: "Hammer Strength", name: "Decline Press", category: "strength", loading: "Plate-loaded",
    price: 1400, wasPrice: 2300, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["hdp-1"],
    highlights: ["Plate loaded — weight plates not included", "Iso-lateral pressing arms"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 92), del("regional", "Regional curbside delivery", 186)],
    cardFeePct: 4, originalUrl: `${O}/hammer-strength---decline-press-gray.html`, addedOrder: 24,
  },
  {
    slug: "cybex-low-back-extension", brand: "Cybex", name: "Low Back Extension", category: "strength", loading: "Selectorized",
    price: 180, wasPrice: 1000, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["backext-1"], highlights: ["Adjustable footplate"],
    fulfilment: [pickup("Southfield warehouse pickup"), del("local", "Local curbside delivery", 90), del("regional", "Regional curbside delivery", 260)],
    cardFeePct: 4, originalUrl: `${O}/cybex---low-back-extension.html`, addedOrder: 23,
  },
  {
    slug: "cybex-lat-pulldown-vr1", brand: "Cybex", name: "Lat Pulldown VR1", category: "strength", loading: "Selectorized",
    price: 500, wasPrice: 1000, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["cyblat-1"], highlights: ["Adjustable seat"],
    fulfilment: [pickup("Southfield warehouse pickup"), del("local", "Local curbside delivery", 90), del("regional", "Regional curbside delivery", 260)],
    cardFeePct: 4, originalUrl: `${O}/cybex---lat-pulldown-vr1.html`, addedOrder: 22,
  },
  {
    slug: "paramount-articulating-lat-pulldown", brand: "Paramount", name: "Articulating Lat Pulldown", category: "strength", loading: "Selectorized",
    price: 800, wasPrice: 1600, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["paralat-1"], highlights: ["Fully articulating handles", "250 lb weight stack"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 80), del("regional", "Regional curbside delivery", 212)],
    cardFeePct: 6, originalUrl: `${O}/paramount---articulating-lat-pulldown.html`, addedOrder: 21,
  },
  {
    slug: "paramount-lat-pulldown-seated-row", brand: "Paramount", name: "Lat Pulldown / Seated Row", category: "strength", loading: "Selectorized",
    price: 1100, wasPrice: 1600, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["latrow-1"],
    highlights: ["Comes with two handle attachments", "200 lb weight stack", "Only 6′9″ tall — fits basement gyms", "Breaks down for transport"],
    dimensions: "83″ H × 28″ W × 77″ L",
    fulfilment: [pickup(), del("local", "Local curbside delivery", 80), del("regional", "Regional curbside delivery", 200)],
    cardFeePct: 4, originalUrl: `${O}/paramount---lat-pull--seated-row.html`, addedOrder: 20,
  },
  {
    slug: "true-stretch-cage", brand: "TRUE", name: "Stretch Cage", category: "stretch", loading: "Bodyweight",
    price: 1400, wasPrice: 2940, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["truecage-1"], highlights: ["Heavy-duty gym quality", "Full-body guided stretching"],
    fulfilment: [pickup("Southfield local pickup"), del("mi", "Michigan curbside delivery", 60), del("oh", "Ohio curbside delivery", 60)],
    cardFeePct: 4, note: "Listed on the original product page at $1,500, with a $1,400 purchase option; the purchase price is used here.", originalUrl: `${O}/true---stretch-cage-rh.html`, addedOrder: 19,
  },
  {
    slug: "nautilus-seated-tricep-dip", brand: "Nautilus", name: "Seated Tricep Dip", category: "strength", loading: "Selectorized",
    price: 700, wasPrice: 900, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["dip-1"], highlights: ["1st-generation Nautilus", "Adjustable seat height", "250 lb stack in 10 lb increments"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 70), del("regional", "Regional curbside delivery", 200), { id: "deposit", label: "Hold with a $200 deposit", surcharge: -500, kind: "deposit" }],
    cardFeePct: 4, originalUrl: `${O}/nautilus---seated-tricep-dip.html`, addedOrder: 18,
  },
  {
    slug: "pendulum-5-way-neck", brand: "Pendulum", name: "5-Way Neck / Isolateral Shrug", category: "strength", loading: "Plate-loaded",
    price: 2250, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["neck-1"], highlights: ["Trains posterior, anterior and lateral neck", "5th position: isolateral plate-loaded shrug", "Rare machine"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 50), del("regional", "Regional curbside delivery", 200)],
    cardFeePct: 4, originalUrl: `${O}/pendulum---five-way-neck.html`, addedOrder: 17,
  },
  {
    slug: "star-trac-standing-preacher", brand: "Star Trac", name: "Standing Preacher Curl", category: "strength",
    price: 500, wasPrice: 2600, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["preacher-1"], highlights: ["Adjustable height", "Breaks down for transport", "Caster wheels not included"],
    fulfilment: [pickup("Southfield warehouse pickup"), del("local", "Local curbside delivery", 69), del("regional", "Regional curbside delivery", 260)],
    cardFeePct: 4, originalUrl: `${O}/star-trac---standing-preacher-curl.html`, addedOrder: 16,
  },
  {
    slug: "hammer-strength-bicep-curl", brand: "Hammer Strength", name: "Bicep Curl (plate loaded)", category: "strength", loading: "Plate-loaded",
    price: 500, wasPrice: 1600, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["hsbicep-1"], highlights: ["Plate loaded", "Compact, ergonomic footprint"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 92), del("regional", "Regional curbside delivery", 186)],
    cardFeePct: 4, originalUrl: `${O}/hammer-strength---bicep-curl.html`, addedOrder: 15,
  },
  {
    slug: "flex-fitness-overhead-tricep", brand: "Flex Fitness", name: "Overhead Tricep", category: "strength", loading: "Selectorized",
    price: 4500, wasPrice: 8800, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["ohtricep-1"], highlights: ["American-made", "Heavy weight stack"],
    fulfilment: [pickup("Local pickup (Southfield, MI)"), del("local", "Local curbside delivery", 180), del("midwest", "Midwest regional curbside delivery", 460), del("east", "East Coast curbside delivery", 682)],
    cardFeePct: 4, originalUrl: `${O}/flex-fitness---overhead-tricep.html`, addedOrder: 14,
  },
  {
    slug: "hammer-strength-reciprocating-leg-pair", brand: "Hammer Strength", name: "Reciprocating Leg Machines (pair)", category: "strength", loading: "Selectorized",
    price: 4000, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["recip-1"], highlights: ["Leg curl and leg extension at the same time on one machine", "Rare pair"],
    fulfilment: [pickup(), { id: "quote", label: "Delivery — quoted on request", surcharge: 0, kind: "delivery" }],
    cardFeePct: 4, note: "The original product page shows no price or purchase options; $4,000 is the price shown on the listing.", originalUrl: `${O}/hammer-strength---reciprocating-leg-pair.html`, addedOrder: 13,
  },
  {
    slug: "cybex-multi-forearm-wrist", brand: "Cybex", name: "Multi Forearm / Wrist", category: "strength", loading: "Selectorized",
    price: 1700, wasPrice: 2400, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["forearm-1"], highlights: ["Coveted, rare machine"],
    fulfilment: [pickup(), { id: "quote", label: "Delivery — quoted on request", surcharge: 0, kind: "delivery" }],
    cardFeePct: 4, originalUrl: `${O}/cybex---multi-forearm-wrist.html`, addedOrder: 12,
  },
  {
    slug: "precor-stretch-trainer", brand: "Precor", name: "Stretch Trainer", category: "stretch", loading: "Bodyweight",
    price: 180, wasPrice: 1400, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["precor-1"], highlights: ["Stretches virtually every major muscle group"],
    fulfilment: [pickup(), del("local", "Local curbside delivery", 50), del("regional", "Regional curbside delivery", 200)],
    cardFeePct: 4, originalUrl: `${O}/precor---stretch-trainer-gray.html`, addedOrder: 11,
  },
  {
    slug: "matrix-t7xe-treadmill", brand: "Matrix", name: "T7xe Treadmill", category: "cardio",
    price: 1200, wasPrice: 2600, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["matrix-1"], highlights: ["0–15° incline", "Speeds up to 12 mph"],
    dimensions: "58″ H × 37″ W × 84″ L", weight: "≈ 400 lb",
    fulfilment: [pickup(), { id: "quote", label: "Delivery — quoted on request", surcharge: 0, kind: "delivery" }],
    cardFeePct: 4, originalUrl: `${O}/matrix---t7-treadmill.html`, addedOrder: 10,
  },
  {
    slug: "power-systems-hex-bar", brand: "Power Systems", name: "Hex Bar (7 ft)", category: "free-weights",
    price: 80, wasPrice: 200, status: "available", condition: { functional: 10, cosmetic: 7 },
    images: ["hex-1"], highlights: ["Rackable — works in squat racks and bench presses", "Meets military 60 lb hex bar standard"],
    dimensions: "7 ft long", weight: "60 lb",
    fulfilment: [pickup(), del("local", "Local curbside delivery", 20), del("regional", "Regional curbside delivery", 100)],
    cardFeePct: 4, originalUrl: `${O}/power-systems---hex-barbell.html`, addedOrder: 9,
  },
  {
    slug: "olympic-plate-pair-45", brand: "Standard Barbell", name: "Olympic Plate Pair (45 lb)", category: "free-weights",
    price: 110, status: "available", condition: { functional: 10, cosmetic: 8 },
    images: ["plates-1"], highlights: ["2-inch Olympic holes", "Priced per pair"],
    fulfilment: [del("sw", "Southwest regional curbside delivery", 0)],
    cardFeePct: 4, originalUrl: `${O}/olympic-weight-plates-45lbs.html`, addedOrder: 8,
  },
  {
    slug: "magnum-dumbbell-rack", brand: "Magnum", name: "Dumbbell Rack (10 ft)", category: "storage-flooring",
    price: 250, status: "available",
    images: ["dbrack-1"], highlights: ["Commercial quality", "10 ft long, comes apart for transport"],
    fulfilment: [pickup()],
    cardFeePct: 4, note: "The original page asks buyers to email for availability.", originalUrl: `${O}/magnum-dumbbell-rack.html`, addedOrder: 7,
  },
  {
    slug: "vulcanized-rubber-flooring-installed", brand: "Vulcanized rubber", name: "Rubber Flooring — Installed", category: "storage-flooring",
    price: 480, wasPrice: 600, status: "available",
    images: ["floor-1"], highlights: ["4′ × 6′ × ¾″ mats", "Includes delivery, placement, installation and clean-up", "Brand new"],
    fulfilment: [{ id: "installed", label: "Flooring & installation (144 sq ft)", surcharge: 0, kind: "installed" }],
    cardFeePct: 6, note: "The original copy says the set covers 205 sq ft; its purchase option says 144 sq ft. The purchase option is shown here.", originalUrl: `${O}/rubber-flooring.html`, addedOrder: 6,
  },
  {
    slug: "hoist-linear-leg-press", brand: "Hoist", name: "Linear Leg Press", category: "strength", loading: "Plate-loaded",
    price: 899, wasPrice: 1700, status: "sold", condition: { functional: 10, cosmetic: 8 },
    images: ["hoist-1"], highlights: ["Multi-position back with angled headrest", "Built-in plate holders", "Three loadable weight horns"],
    fulfilment: [], cardFeePct: 4, originalUrl: `${O}/hoist-fitness---leg-press.html`, addedOrder: 5,
  },
];

export const brands = Array.from(new Set(products.filter((p) => p.category !== "storage-flooring" || p.brand === "Magnum").map((p) => p.brand))).sort();
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const img = (key: string, size: "sm" | "lg" = "lg") => `/images/products/${key}${size === "sm" ? "-sm" : ""}.webp`;
export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 ? 2 : 0 });
