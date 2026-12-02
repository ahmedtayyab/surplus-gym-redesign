import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X, PackageSearch } from "lucide-react";
import { brands, categories, products, type CategoryId } from "../data/products";
import { ProductCard } from "../components/business/ProductCard";
import { Button, ButtonLink } from "../components/ui/Button";
import { Checkbox, Select } from "../components/ui/Field";
import { EmptyState } from "../components/ui/Feedback";
import { Breadcrumbs } from "../components/ui/Disclosure";
import { Drawer } from "../components/ui/Overlay";
import { useMeta } from "../hooks/useMeta";
import { cn } from "../lib/cn";

const priceBands = [
  { id: "", label: "Any price" },
  { id: "0-500", label: "Under $500" },
  { id: "500-1500", label: "$500 – $1,500" },
  { id: "1500-3000", label: "$1,500 – $3,000" },
  { id: "3000-99999", label: "$3,000 and up" },
];
const sorts = [
  { id: "new", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "saving", label: "Biggest saving" },
];

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="eyebrow float-left mb-3 w-full text-muted">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [allBrands, setAllBrands] = useState(false);
  const reduce = useReducedMotion();
  const q = params.get("q") ?? "";
  const cat = (params.get("cat") ?? "") as CategoryId | "";
  const selBrands = params.getAll("brand");
  const price = params.get("price") ?? "";
  const sort = params.get("sort") ?? "new";
  const showSold = params.get("sold") === "1";
  const catLabel = categories.find((c) => c.id === cat)?.label;
  useMeta(`${catLabel ?? "All equipment"} — Surplus Gym & Fitness`);

  const update = (fn: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params);
    fn(next);
    setParams(next, { replace: true, flushSync: true });
  };
  const toggleBrand = (b: string) => update((p) => {
    const cur = p.getAll("brand"); p.delete("brand");
    (cur.includes(b) ? cur.filter((x) => x !== b) : [...cur, b]).forEach((x) => p.append("brand", x));
  });

  const results = useMemo(() => {
    const [lo, hi] = price ? price.split("-").map(Number) : [0, Infinity];
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const r = products.filter((p) =>
      (showSold || p.status === "available") &&
      (!cat || p.category === cat) &&
      (!selBrands.length || selBrands.includes(p.brand)) &&
      p.price >= lo && p.price <= hi &&
      words.every((w) => `${p.brand} ${p.name} ${p.highlights.join(" ")} ${p.loading ?? ""}`.toLowerCase().includes(w)),
    );
    const s = [...r];
    if (sort === "price-asc") s.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") s.sort((a, b) => b.price - a.price);
    else if (sort === "saving") s.sort((a, b) => (b.wasPrice ? b.wasPrice - b.price : 0) - (a.wasPrice ? a.wasPrice - a.price : 0));
    else s.sort((a, b) => b.addedOrder - a.addedOrder);
    return s.sort((a, b) => Number(a.status === "sold") - Number(b.status === "sold"));
  }, [q, cat, selBrands.join("|"), price, sort, showSold]);

  const chips: { label: string; clear: () => void }[] = [
    ...(q ? [{ label: `“${q}”`, clear: () => update((p) => p.delete("q")) }] : []),
    ...(catLabel ? [{ label: catLabel, clear: () => update((p) => p.delete("cat")) }] : []),
    ...selBrands.map((b) => ({ label: b, clear: () => toggleBrand(b) })),
    ...(price ? [{ label: priceBands.find((x) => x.id === price)?.label ?? price, clear: () => update((p) => p.delete("price")) }] : []),
    ...(showSold ? [{ label: "Including sold", clear: () => update((p) => p.delete("sold")) }] : []),
  ];
  const clearAll = () => setParams(new URLSearchParams(), { replace: true, flushSync: true });

  const countFor = (fn: (p: (typeof products)[number]) => boolean) => products.filter((p) => (showSold || p.status === "available") && fn(p)).length;
  const visibleBrands = brands.filter((b) => showSold || selBrands.includes(b) || countFor((p) => p.brand === b) > 0);

  const filters = (
    <div className="space-y-6">
      <FilterGroup title="Type">
        <div className="space-y-0.5">
          {[{ id: "", label: "All types" }, ...categories].map((c) => (
            <label key={c.id || "all"} className="flex min-h-10 cursor-pointer items-center justify-between gap-2 text-sm">
              <span className="flex items-center gap-3">
                <input type="radio" name="cat" className="size-4.5 accent-signal" checked={cat === c.id} onChange={() => update((p) => (c.id ? p.set("cat", c.id) : p.delete("cat")))} />
                <span className={cn(cat === c.id && "font-semibold")}>{c.label}</span>
              </span>
              <span className="tabular text-xs text-muted">{c.id ? countFor((p) => p.category === c.id) : countFor(() => true)}</span>
            </label>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Brand">
        <div className="grid grid-cols-1 gap-0">
          {(allBrands ? visibleBrands : visibleBrands.filter((b, i) => i < 8 || selBrands.includes(b))).map((b) => (
            <Checkbox key={b} className="min-h-10 py-1" label={<span className="inline-flex gap-2">{b}<span className="tabular font-normal text-muted">{countFor((p) => p.brand === b)}</span></span>} checked={selBrands.includes(b)} onChange={() => toggleBrand(b)} />
          ))}
        </div>
        {visibleBrands.length > 8 && (
          <Button variant="tertiary" size="sm" className="mt-2" aria-expanded={allBrands} onClick={() => setAllBrands((v) => !v)}>
            {allBrands ? "Show fewer brands" : `Show all ${visibleBrands.length} brands`}
          </Button>
        )}
      </FilterGroup>
      <FilterGroup title="Price">
        <Select label="Price range" hideLabel value={price} onChange={(e) => update((p) => (e.target.value ? p.set("price", e.target.value) : p.delete("price")))}>
          {priceBands.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
        </Select>
      </FilterGroup>
      <FilterGroup title="Availability">
        <Checkbox label="Show sold items" description="Sold machines are hidden by default" checked={showSold} onChange={(e) => update((p) => (e.target.checked ? p.set("sold", "1") : p.delete("sold")))} />
      </FilterGroup>
    </div>
  );

  return (
    <div className="container-page py-8 md:py-10">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Shop equipment", to: catLabel ? "/equipment" : undefined }, ...(catLabel ? [{ label: catLabel }] : [])]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-4xl md:text-5xl">{catLabel ?? "All equipment"}</h1>
        <p className="tabular text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"}</p>
      </div>

      {/* toolbar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <form role="search" aria-label="Search within results" className="relative flex-1" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="shop-q" className="sr-only">Search equipment</label>
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input id="shop-q" type="search" value={q} placeholder="Search by brand, machine or feature — e.g. “Cybex lat”"
            onChange={(e) => update((p) => (e.target.value ? p.set("q", e.target.value) : p.delete("q")))}
            className="h-11 w-full rounded-sm border border-line-strong bg-white pl-10 pr-3 text-base transition-[border-color,box-shadow] duration-150 hover:border-iron-600 focus:border-ink focus:outline-none focus:ring-3 focus:ring-signal/25" />
        </form>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="lg:hidden" leadingIcon={<SlidersHorizontal className="size-4" />} onClick={() => setDrawer(true)}>
            Filters{chips.length ? ` (${chips.length})` : ""}
          </Button>
          <div className="min-w-40 flex-1">
            <Select label="Sort by" hideLabel value={sort} onChange={(e) => update((p) => (e.target.value === "new" ? p.delete("sort") : p.set("sort", e.target.value)))}>
              {sorts.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </Select>
          </div>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map((c) => (
            <button key={c.label} onClick={c.clear} className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-ink pl-3 pr-2 text-sm font-medium text-paper hover:bg-iron-700" aria-label={`Remove filter ${c.label}`}>
              {c.label} <X aria-hidden className="size-3.5" />
            </button>
          ))}
          <Button variant="tertiary" size="sm" onClick={clearAll} className="ml-2">Clear all</Button>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[15rem_1fr]">
        <aside aria-label="Filters" className="hidden lg:block">{filters}</aside>
        <div className="min-w-0">
          <h2 className="sr-only">Results</h2>
          {results.length === 0 ? (
            <EmptyState icon={<PackageSearch className="size-6" />} title="No machines match those filters" action={<div className="flex flex-wrap justify-center gap-3"><Button variant="secondary" onClick={clearAll}>Clear filters</Button><ButtonLink to="/wish-list?tab=request" variant="outline">Request an item</ButtonLink></div>}>
              Inventory changes every week. Tell us what you're after and we'll let you know when it comes in.
            </EmptyState>
          ) : (
            <motion.ul layout={!reduce} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence initial={false} mode="popLayout">
                {results.map((p, i) => (
                  <motion.li key={p.slug} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.98 }} transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}>
                    <ProductCard product={p} priority={i < 3} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
          <div className="mt-12 flex flex-col items-start gap-4 rounded-sm border border-line bg-concrete-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Can't find what you need?</h2>
              <p className="text-sm text-muted">Add it to your request list and we'll contact you when it arrives.</p>
            </div>
            <ButtonLink to="/wish-list?tab=request" variant="secondary">Request an item</ButtonLink>
          </div>
        </div>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} title="Filters">
        <div className="p-5">{filters}</div>
        <div className="sticky bottom-0 flex gap-3 border-t border-line bg-paper p-4">
          <Button variant="outline" onClick={clearAll} className="flex-1">Clear</Button>
          <Button onClick={() => setDrawer(false)} className="flex-1">Show {results.length} results</Button>
        </div>
      </Drawer>
    </div>
  );
}
