import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, MessageSquare, Trash2, Bell, PackageSearch, X } from "lucide-react";
import { Button } from "../components/ui/Button";
import { TextField, TextArea, Select, Checkbox } from "../components/ui/Field";
import { Badge, Alert, EmptyState, Skeleton, ConditionMeter } from "../components/ui/Feedback";
import { Tabs, Accordion, Breadcrumbs, Pagination } from "../components/ui/Disclosure";
import { Modal, useToast } from "../components/ui/Overlay";
import { ProductCard } from "../components/business/ProductCard";
import { Wordmark } from "../components/layout/SiteChrome";
import { getProduct } from "../data/products";
import { useMeta } from "../hooks/useMeta";

export const colorTokens = [
  { group: "Brand", items: [
    { name: "ink", hex: "#0E0E0E", use: "Dark surfaces, body text" },
    { name: "iron-900", hex: "#161616", use: "Secondary dark surface" },
    { name: "paper", hex: "#FBFAF7", use: "Default light surface" },
    { name: "concrete-100", hex: "#EBE9E3", use: "Subtle fills, from warehouse tile" },
    { name: "signal", hex: "#C2361A", use: "Primary action & price only — 5.5:1 with white" },
  ]},
  { group: "Text & lines", items: [
    { name: "muted", hex: "#5C5C58", use: "Secondary text — 6.4:1 on paper" },
    { name: "muted-inverse", hex: "#A3A3A0", use: "Secondary text on dark — 7.1:1" },
    { name: "line", hex: "#DCD9D1", use: "Dividers" },
    { name: "line-strong", hex: "#C4C0B6", use: "Input borders" },
  ]},
  { group: "Semantic", items: [
    { name: "success", hex: "#1F7A44", use: "Available, confirmations" },
    { name: "warning", hex: "#8A5A00", use: "Demo notices" },
    { name: "danger", hex: "#B42318", use: "Errors, destructive" },
    { name: "info", hex: "#1D5FA8", use: "Informational" },
  ]},
];

export function Swatches() {
  return (
    <div className="grid gap-8">
      {colorTokens.map((g) => (
        <div key={g.group}>
          <h3 className="eyebrow text-muted">{g.group}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {g.items.map((c) => (
              <li key={c.name} className="overflow-hidden rounded-sm border border-line bg-white">
                <div className="h-16" style={{ background: c.hex }} />
                <div className="p-3 text-xs leading-5">
                  <p className="font-semibold text-fg">{c.name}</p>
                  <p className="tabular font-mono text-muted">{c.hex}</p>
                  <p className="mt-1 text-muted">{c.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function TypeScale() {
  const rows = [
    { label: "Display / Barlow Condensed 700", cls: "display text-5xl sm:text-6xl", sample: "Bring the gym home" },
    { label: "H1 / Display 48", cls: "display text-4xl", sample: "All equipment" },
    { label: "H2 / Montserrat 700 · 28", cls: "text-2xl font-bold", sample: "How buying works" },
    { label: "H3 / Montserrat 600 · 18", cls: "text-lg font-semibold", sample: "Pickup or delivery" },
    { label: "Body / Montserrat 400 · 16/26", cls: "text-base", sample: "Many gyms upgrade their equipment every year and sell the used, high-quality pieces." },
    { label: "Small / 14", cls: "text-sm text-muted", sample: "Delivery price shown per item" },
    { label: "Eyebrow / 13 caps +14%", cls: "eyebrow", sample: "In the warehouse now" },
    { label: "Price / tabular 700", cls: "tabular text-4xl font-bold text-signal", sample: "$2,000" },
    { label: "Wordmark / Cinzel 600", cls: "text-2xl", sample: "" },
  ];
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <li key={r.label} className="grid min-w-0 gap-2 py-4 md:grid-cols-[16rem_1fr] md:items-baseline [&>p]:break-words">
          <p className="text-xs font-semibold text-muted">{r.label}</p>
          {r.sample ? <p className={r.cls}>{r.sample}</p> : <p className="text-lg sm:text-2xl"><Wordmark tone="light" /></p>}
        </li>
      ))}
    </ul>
  );
}

export function ButtonMatrix() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { v: "primary" as const, t: "Primary", d: "The single main action in a context: Buy now, Shop equipment, Submit." },
          { v: "secondary" as const, t: "Secondary", d: "Supporting action: Book a visit, Ask about these items." },
          { v: "tertiary" as const, t: "Tertiary", d: "Inline or contextual: See all, Clear filters, Edit." },
        ].map((b) => (
          <div key={b.v} className="rounded-sm border border-line bg-white p-5">
            <p className="eyebrow text-muted">{b.t}</p>
            <div className="mt-4 flex min-h-13 items-center"><Button variant={b.v} trailingIcon={b.v !== "secondary" ? <ArrowRight className="size-4" /> : undefined}>{b.v === "primary" ? "Buy now" : b.v === "secondary" ? "Book a visit" : "See all items"}</Button></div>
            <p className="mt-3 text-sm text-muted">{b.d}</p>
          </div>
        ))}
      </div>
      <div className="min-w-0 overflow-x-auto rounded-sm border border-line bg-white p-5">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <caption className="sr-only">Button variants and states</caption>
          <thead><tr className="text-xs text-muted"><th className="pb-3 font-semibold">Variant</th><th className="pb-3 font-semibold">Default</th><th className="pb-3 font-semibold">Disabled</th><th className="pb-3 font-semibold">Loading</th><th className="pb-3 font-semibold">Small</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(["primary", "secondary", "outline", "destructive"] as const).map((v) => (
              <tr key={v}>
                <th scope="row" className="py-3 pr-4 font-medium capitalize">{v}</th>
                <td className="py-3 pr-4"><Button variant={v} leadingIcon={v === "destructive" ? <Trash2 className="size-4" /> : undefined}>{v === "destructive" ? "Remove" : "Label"}</Button></td>
                <td className="py-3 pr-4"><Button variant={v} disabled>Label</Button></td>
                <td className="py-3 pr-4"><Button variant={v} loading>Saving</Button></td>
                <td className="py-3"><Button variant={v} size="sm">Label</Button></td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-3 pr-4 font-medium">Ghost / icon</th>
              <td className="py-3 pr-4"><Button variant="ghost" size="icon" aria-label="Save"><Heart className="size-5" /></Button></td>
              <td className="py-3 pr-4"><Button variant="ghost" size="icon" aria-label="Close" disabled><X className="size-5" /></Button></td>
              <td className="py-3 pr-4" colSpan={2}><Button variant="outline" leadingIcon={<MessageSquare className="size-4" />}>Leading icon</Button></td>
            </tr>
          </tbody>
        </table>
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1400); }}>Try loading state</Button>
          <p className="text-sm text-muted">Hover lifts the trailing arrow 2px · press nudges 1px · focus shows a 3px signal ring (Tab to see it).</p>
        </div>
      </div>
      <div className="on-dark flex flex-wrap items-center gap-3 rounded-sm bg-ink p-5">
        <Button tone="dark">Primary on dark</Button>
        <Button tone="dark" variant="secondary">Secondary on dark</Button>
        <Button tone="dark" variant="outline">Outline on dark</Button>
        <Button tone="dark" variant="tertiary">Tertiary on dark</Button>
      </div>
    </div>
  );
}

export function FormShowcase() {
  return (
    <div className="grid gap-5 rounded-sm border border-line bg-white p-5 md:grid-cols-2">
      <TextField label="Email" type="email" placeholder="you@example.com" hint="For your receipt" />
      <TextField label="Phone" type="tel" defaultValue="555" error="Enter a 10-digit phone number" />
      <Select label="Equipment type" optional defaultValue=""><option value="">Any type</option><option>Strength machines</option></Select>
      <TextField label="Disabled" disabled defaultValue="Read only" />
      <div className="md:col-span-2"><TextArea label="What are you looking for?" rows={3} hint="Brand, model, budget" /></div>
      <Checkbox label="Show sold items" description="Sold machines are hidden by default" />
    </div>
  );
}

function Section({ id, title, children, intro }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-12">
      <h2 id={`${id}-h`} className="display text-3xl md:text-4xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function DesignSystem() {
  useMeta("Design system — Surplus Gym & Fitness redesign · Nexivologics");
  const toast = useToast();
  const [modal, setModal] = useState(false);
  const [page, setPage] = useState(2);
  const smith = getProduct("cybex-smith-machine-5340")!;
  const sold = getProduct("hoist-linear-leg-press")!;
  const nav = ["foundations", "type", "buttons", "forms", "feedback", "navigation", "cards", "motion"];
  return (
    <div className="min-h-dvh overflow-x-clip bg-paper">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="on-dark sticky top-0 z-40 border-b border-line-inverse bg-ink text-paper">
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <p className="flex min-w-0 items-center gap-3 text-xs sm:text-sm"><Wordmark /><span className="hidden text-muted-inverse sm:inline">/ Design system</span></p>
          <nav aria-label="Design system sections" className="hidden gap-4 text-sm lg:flex">{nav.map((n) => <a key={n} href={`#${n}`} className="py-2 capitalize text-muted-inverse hover:text-paper">{n}</a>)}</nav>
          <div className="flex shrink-0 gap-3 text-sm"><Link to="/" className="py-2 font-semibold hover:underline">Site</Link><Link to="/case-study" className="py-2 font-semibold hover:underline">Case study</Link></div>
        </div>
      </header>
      <main id="main" className="container-page pb-24">
        <div className="py-14">
          <p className="eyebrow text-signal">Surplus Gym &amp; Fitness · v1.0</p>
          <h1 className="display mt-3 text-5xl md:text-6xl">Design system</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">Tokens and components behind the redesign. Everything on this page is the production component, rendered live — not a screenshot. Tokens live in <code className="rounded-xs bg-concrete-100 px-1.5 py-0.5 text-sm">src/styles/index.css</code>.</p>
        </div>
        <Section id="foundations" title="Colour" intro="A monochrome brand (inherited from the original black-and-white site) with one accent. Signal is reserved for the primary action and the price so the eye always lands on what matters."><Swatches /></Section>
        <Section id="type" title="Typography" intro="Montserrat is kept from the original site for continuity. Barlow Condensed adds an industrial, stencil-like display voice. Cinzel echoes the original serif wordmark."><TypeScale /></Section>
        <Section id="spacing" title="Spacing, radius & elevation" intro="4px base grid. Radii stay tight (2–10px) — industrial, not bubbly. Elevation is used for interaction feedback, not decoration.">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-line bg-white p-5"><p className="eyebrow text-muted">Spacing</p><div className="mt-4 space-y-2">{[1, 2, 3, 4, 6, 8, 12, 16].map((s) => <div key={s} className="flex items-center gap-3 text-xs"><span className="tabular w-10 text-muted">{s * 4}px</span><span className="h-3 bg-ink" style={{ width: s * 4 }} /></div>)}</div></div>
            <div className="rounded-sm border border-line bg-white p-5"><p className="eyebrow text-muted">Radius</p><div className="mt-4 flex gap-3">{[["xs", 2], ["sm", 4], ["md", 6], ["lg", 10]].map(([n, r]) => <div key={n} className="text-center text-xs"><div className="size-14 border-2 border-ink bg-concrete-100" style={{ borderRadius: Number(r) }} /><p className="mt-1 text-muted">{n} · {r}px</p></div>)}</div></div>
            <div className="rounded-sm border border-line bg-white p-5"><p className="eyebrow text-muted">Elevation</p><div className="mt-4 flex gap-4">{["shadow-card", "shadow-raised", "shadow-overlay"].map((s) => <div key={s} className="text-center text-xs"><div className={`size-14 rounded-sm bg-white ${s}`} /><p className="mt-2 text-muted">{s.replace("shadow-", "")}</p></div>)}</div></div>
          </div>
        </Section>
        <Section id="buttons" title="Buttons" intro="Three-level hierarchy. One primary per context — never two competing filled buttons in the same group."><ButtonMatrix /></Section>
        <Section id="forms" title="Form fields" intro="Visible labels, hints that explain format, errors that say how to fix the problem, and 44px minimum height."><FormShowcase /></Section>
        <Section id="feedback" title="Feedback & states">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <Alert tone="info" title="Info">Saved items and requests are separate things.</Alert>
              <Alert tone="success" title="Success">Request saved — we'll email you first.</Alert>
              <Alert tone="warning" title="Warning">Demonstration checkout — no payment is taken.</Alert>
              <Alert tone="error" title="Error">Enter a valid email, like you@example.com.</Alert>
            </div>
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2"><Badge>Selectorized</Badge><Badge tone="dark">Sold</Badge><Badge tone="success">Available</Badge><Badge tone="signal">Price drop</Badge><Badge tone="warning">Demo</Badge><Badge tone="info">New</Badge></div>
              <div className="rounded-sm border border-line bg-white p-4"><ConditionMeter functional={10} cosmetic={7} /></div>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => toast({ tone: "success", title: "Saved to your wish list", body: "Cybex Smith Machine 5340" })}>Show toast</Button>
                <Button variant="outline" onClick={() => setModal(true)}>Open modal</Button>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3 rounded-sm border border-line bg-white p-4"><Skeleton className="h-20" /><div className="space-y-2"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-6 w-1/4" /></div></div>
            </div>
            <div className="lg:col-span-2"><EmptyState level={3} icon={<PackageSearch className="size-6" />} title="No machines match those filters" action={<Button variant="secondary" leadingIcon={<Bell className="size-4" />}>Request an item</Button>}>Inventory changes every week.</EmptyState></div>
          </div>
        </Section>
        <Section id="navigation" title="Navigation patterns">
          <div className="grid gap-8 rounded-sm border border-line bg-white p-5">
            <Breadcrumbs items={[{ label: "Shop equipment", to: "/equipment" }, { label: "Cybex", to: "/equipment?brand=Cybex" }, { label: "Smith Machine 5340" }]} />
            <Tabs label="Example tabs" items={[{ id: "a", label: "Saved equipment", count: 3, content: <p className="text-sm text-muted">Arrow keys move between tabs; the underline slides with a shared layout animation.</p> }, { id: "b", label: "Request an item", content: <p className="text-sm text-muted">Panels are linked with aria-controls / aria-labelledby.</p> }]} />
            <Accordion items={[{ id: "1", title: "How condition is rated", content: "Two scores out of 10 — functional and cosmetic." }, { id: "2", title: "Returns", content: "Not accepted on used equipment." }]} />
            <Pagination page={page} pages={4} onPage={setPage} />
          </div>
        </Section>
        <Section id="cards" title="Product cards" intro="The whole card is one link (a stretched title link), with the save toggle as an independent control above it. Sold items are de-emphasised, never hidden behind a misleading price.">
          <ul className="grid max-w-3xl gap-5 sm:grid-cols-2"><li><ProductCard product={smith} /></li><li><ProductCard product={sold} /></li></ul>
        </Section>
        <Section id="motion" title="Motion" intro="Durations are tokens. Everything respects prefers-reduced-motion (MotionConfig reducedMotion='user' + a CSS fallback).">
          <table className="w-full max-w-3xl text-left text-sm">
            <thead><tr className="text-xs text-muted"><th className="pb-2">Token</th><th className="pb-2">Duration</th><th className="pb-2">Used for</th></tr></thead>
            <tbody className="divide-y divide-line border-y border-line">
              <tr><td className="py-2.5 font-medium">--dur-micro</td><td className="tabular">150ms</td><td>Hover, press, icon nudge, heart pop</td></tr>
              <tr><td className="py-2.5 font-medium">--dur-standard</td><td className="tabular">220–240ms</td><td>Tabs underline, accordion, filter result re-layout, form step change</td></tr>
              <tr><td className="py-2.5 font-medium">--dur-large</td><td className="tabular">300–450ms</td><td>Modal / drawer entrance, scroll reveal, gallery cross-fade</td></tr>
              <tr><td className="py-2.5 font-medium">--ease-out</td><td className="tabular">cubic-bezier(.2,.8,.2,1)</td><td>All entrances</td></tr>
            </tbody>
          </table>
        </Section>
      </main>
      <Modal open={modal} onClose={() => setModal(false)} title="Ask about this machine" description="Cybex Smith Machine 5340 · $2,000" footer={<><Button variant="outline" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => setModal(false)}>Send question</Button></>}>
        <p className="text-sm text-muted">Focus is trapped inside the dialog, Escape closes it, and focus returns to the button that opened it.</p>
      </Modal>
    </div>
  );
}
