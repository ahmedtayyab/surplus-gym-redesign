import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { comparisons, metrics } from "../data/caseStudy";
import { Annotated, Browser, CSSection, ComparisonBlock, Phone, Video } from "../components/case-study/CS";
import { ButtonMatrix, FormShowcase, Swatches } from "./DesignSystem";
import { ProductCard } from "../components/business/ProductCard";
import { ConditionMeter, Alert } from "../components/ui/Feedback";
import { Wordmark } from "../components/layout/SiteChrome";
import { getProduct, img } from "../data/products";
import { useMeta } from "../hooks/useMeta";
import { cn } from "../lib/cn";

const ORIGINAL = "https://www.surplusgymequipment.com/";
const DISCLOSURE = "An independent website redesign and UX exploration by Nexivologics. This project was not commissioned by or affiliated with the original business and is presented as a demonstration of our design and engineering capabilities.";

const nav = [
  ["cover", "Cover"], ["overview", "Overview"], ["challenge", "Challenge"], ["research", "Research"], ["strategy", "UX strategy"],
  ["visual", "Visual direction"], ["system", "Design system"], ["compare", "Before / after"], ["responsive", "Responsive"],
  ["motion", "Interactions"], ["final", "Final experience"], ["tech", "Technical"], ["outcomes", "Outcomes"], ["disclosure", "Disclosure"],
] as const;

function SideNav() {
  const [active, setActive] = useState("cover");
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <nav aria-label="Case study sections" className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 min-[1680px]:block">
      <ol className="space-y-1 text-[0.6875rem]">
        {nav.map(([id, label], i) => (
          <li key={id} className="relative">
            <a href={`#${id}`} aria-label={label} aria-current={active === id ? "true" : undefined} className={cn("group flex min-h-6 items-center gap-2 transition-colors", active === id ? "text-[#111318]" : "text-black/55 hover:text-[#111318]")}>
              <span className={cn("h-px transition-all duration-200", active === id ? "w-5 bg-[#111318]" : "w-2.5 bg-black/30")} />
              <span className="cs-mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#111318] px-2.5 py-1 text-[0.6875rem] text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="border-t border-black/15 pt-4">
      <p className="cs-display text-4xl md:text-5xl">{value}</p>
      <p className="mt-2 font-semibold">{label}</p>
      <p className="mt-1 text-sm text-black/60">{note}</p>
    </div>
  );
}

function Tree({ title, nodes, tone }: { title: string; nodes: { label: string; note?: string; bad?: boolean; children?: { label: string; note?: string; bad?: boolean }[] }[]; tone: "before" | "after" }) {
  return (
    <div className={cn("rounded-[8px] border p-6", tone === "before" ? "border-black/10 bg-white/50" : "border-[#0f7b5f]/30 bg-white")}>
      <p className={cn("cs-mono text-xs uppercase tracking-wider", tone === "before" ? "text-[#b3261e]" : "text-[#0b5c47]")}>{title}</p>
      <ul className="mt-5 space-y-3">
        {nodes.map((n) => (
          <li key={n.label}>
            <div className={cn("inline-flex flex-wrap items-baseline gap-x-2 rounded-[4px] border px-3 py-1.5 text-sm font-semibold", n.bad ? "border-[#d7261e]/40 bg-[#fdecea]" : "border-black/15 bg-white")}>
              {n.label}{n.note && <span className="font-normal text-black/60">{n.note}</span>}
            </div>
            {n.children && (
              <ul className="ml-4 mt-2 space-y-2 border-l border-black/15 pl-4">
                {n.children.map((c) => (
                  <li key={c.label} className={cn("flex w-fit flex-wrap gap-x-2 rounded-[4px] px-2 py-1 text-sm", c.bad ? "bg-[#fdecea]" : "bg-black/[.04]")}>
                    {c.label}{c.note && <span className="text-black/65">{c.note}</span>}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudy() {
  useMeta("Surplus Gym & Fitness redesign — UI/UX case study · Nexivologics", { index: true, description: "How Nexivologics turned a scrolling catalogue of used gym equipment into a searchable, honest, accessible shop. Independent redesign concept." });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  useEffect(() => { const el = document.documentElement; const prev = el.style.fontSize; el.style.fontSize = "93.75%"; return () => { el.style.fontSize = prev; }; }, []);
  const smith = getProduct("cybex-smith-machine-5340")!;
  const sold = getProduct("hoist-linear-leg-press")!;
  const fade = (d = 0) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.2, 0.8, 0.2, 1] as const } });

  return (
    <div className="cs-root min-h-dvh">
      <a href="#main" className="skip-link">Skip to content</a>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-[#2537d9]" style={{ scaleX: progress }} />
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f3f1ec]/90 backdrop-blur">
        <div className="cs-container flex h-14 items-center justify-between gap-4">
          <a href="#cover" className="flex items-center gap-2 font-semibold tracking-tight"><span aria-hidden className="grid size-6 place-items-center rounded-[4px] bg-[#111318] text-[0.6875rem] font-bold text-white">N</span>Nexivologics <span className="hidden font-normal text-black/65 sm:inline">/ Case study</span></a>
          <div className="flex items-center gap-1 text-sm">
            <Link to="/design-system" className="hidden min-h-11 items-center px-3 hover:underline md:inline-flex">Design system</Link>
            <Link to="/" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#111318] px-4 font-medium text-white hover:bg-black">View live redesign <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </div>
      </header>
      <SideNav />

      <main id="main">
        {/* 01 — Cover */}
        <section id="cover" aria-labelledby="cover-t" className="scroll-mt-20 overflow-hidden">
          <div className="cs-container pb-16 pt-14 md:pt-20">
            <motion.p {...fade()} className="cs-mono text-sm text-black/65">01 — Case study · Retail / used commercial fitness equipment · 2026</motion.p>
            <motion.h1 {...fade(0.05)} id="cover-t" className="cs-display mt-5 max-w-4xl text-[2.75rem] leading-[1] sm:text-6xl md:text-7xl">
              From a scrolling catalogue to a gym-equipment shop you can <em>actually search.</em>
            </motion.h1>
            <motion.div {...fade(0.1)} className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
              <p className="max-w-2xl text-base leading-7 text-black/70 md:text-lg md:leading-8">
                A UX audit and full redesign of <strong className="text-black">Surplus Gym &amp; Fitness</strong>, a Michigan business reselling used commercial gym equipment. We rebuilt discovery, price clarity, the wish list and the sell-side funnel — and kept the brand's black-and-white character and its honest warehouse photography.
              </p>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#111318] px-6 font-medium text-white hover:bg-black">Explore the live redesign <ArrowRight aria-hidden className="size-4" /></Link>
                <a href={ORIGINAL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 px-6 font-medium hover:border-black">Original website <ArrowUpRight aria-hidden className="size-4" /><span className="sr-only">(opens in a new tab)</span></a>
              </div>
            </motion.div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-0 bottom-0 top-1/3 bg-[#111318]" aria-hidden />
            <div className="cs-container relative grid items-end gap-6 pb-14 md:grid-cols-[1fr_15rem] md:gap-10">
              <motion.div {...fade(0.15)}><Browser src="/redesigned-screenshots/home_d_hero.webp" alt="Redesigned Surplus Gym & Fitness homepage on desktop" eager /></motion.div>
              <motion.div {...fade(0.25)} className="mx-auto w-56 md:w-full"><Phone src="/redesigned-screenshots/pdp_m_01.webp" alt="Redesigned product page on mobile" eager /></motion.div>
            </div>
            <div className="cs-dark relative bg-[#111318] text-[#f3f1ec]">
              <dl className="cs-container grid gap-6 border-t border-white/10 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div><dt className="cs-mono text-xs uppercase tracking-wider text-white/70">Client</dt><dd className="mt-2">Surplus Gym &amp; Fitness (Troy, MI) — <em>uncommissioned</em></dd></div>
                <div><dt className="cs-mono text-xs uppercase tracking-wider text-white/70">Services</dt><dd className="mt-2">UX audit · Competitor research · IA · UI design · Design system · Front-end engineering · Accessibility · QA</dd></div>
                <div><dt className="cs-mono text-xs uppercase tracking-wider text-white/70">Scope</dt><dd className="mt-2">10 page templates, 3-step sell flow, 2-step checkout, 20+ components, 26 real listings</dd></div>
                <div><dt className="cs-mono text-xs uppercase tracking-wider text-white/70">Disclosure</dt><dd className="mt-2 text-white/80">Independent concept. Not affiliated with the business; orders and forms are simulated.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* 30-second summary */}
        <section aria-labelledby="glance-t" className="border-t border-black/10 bg-white">
          <div className="cs-container py-16">
            <h2 id="glance-t" className="cs-mono text-sm text-black/65">In 30 seconds</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-4">
              <Stat value="121 → 0" label="Automated accessibility violations" note="axe-core WCAG A/AA rules across five equivalent pages, measured on both sites." />
              <Stat value="100" label="Lighthouse accessibility" note="Home, shop and product pages, mobile and desktop (redesign)." />
              <Stat value="3 clicks" label="To find a brand under a budget" note="Previously: scroll ~7,800 px and read ~85 photo captions." />
              <Stat value="0" label="Surprise fees at checkout" note="Delivery and card surcharge shown in the total before paying." />
            </div>
            <a href="#compare" className="mt-12 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black">Jump to the before/after comparisons <ArrowDown aria-hidden className="size-4" /></a>
          </div>
        </section>

        {/* 02 — Overview */}
        <CSSection n="02" id="overview" kicker="Project overview" title={<>A good business with a website that <em>hides its stock.</em></>}
          intro="Surplus Gym & Fitness buys used equipment from gyms and fitness centers and resells it — Cybex, Hammer Strength, Life Fitness, Technogym — at a fraction of the original price. Each listing is usually one physical machine.">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              ["Purpose of the site", "Sell one-off machines online (PayPal per item, with pickup or curbside delivery tiers), take requests for items not in stock, and source equipment from facilities that are upgrading."],
              ["Audiences", "Home-gym builders; personal-training and therapy studios; commercial gyms and CrossFit boxes — the three groups the original site names itself — plus facility managers selling equipment."],
              ["Business objectives (inferred)", "Turn browsing into purchases or calls, reduce pre-sale questions, keep sold listings from wasting buyers' time, and capture sell-side leads in served regions (MI, CA, CO)."],
            ].map(([h, p]) => (
              <div key={h} className="border-t border-black/15 pt-5"><h3 className="font-semibold">{h}</h3><p className="mt-2 leading-7 text-black/70">{p}</p></div>
            ))}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div className="rounded-[8px] bg-white p-6 md:p-8">
              <h3 className="cs-mono text-xs uppercase tracking-wider text-black/65">What we did</h3>
              <ul className="mt-4 grid gap-2 text-[0.9375rem] leading-6 sm:grid-cols-2">
                {["Live audit of 9 page types + 30 product pages", "Accessibility scan (axe-core) of the original", "Competitor review of 4 used-equipment sellers", "Information architecture & journeys", "Brand evolution & design tokens", "20+ reusable, typed components", "Full responsive build (320–1920 px)", "27 automated journey tests + Lighthouse"].map((t) => <li key={t} className="flex gap-2"><span aria-hidden className="text-[#0f7b5f]">✓</span>{t}</li>)}
              </ul>
            </div>
            <div className="rounded-[8px] border border-black/10 p-6 md:p-8">
              <h3 className="cs-mono text-xs uppercase tracking-wider text-black/65">Ground rules</h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] leading-6 text-black/75">
                <li>Every price, condition score and delivery option comes from the business's own product pages.</li>
                <li>No invented testimonials, warranties, certifications or statistics.</li>
                <li>No user interviews or analytics were available — impact is stated as <em>expected</em> unless measured.</li>
                <li>Product photography belongs to the business and is used here for demonstration only.</li>
              </ul>
            </div>
          </div>
        </CSSection>

        {/* 03 — Challenge */}
        <CSSection n="03" id="challenge" kicker="The challenge" tone="white" title={<>Five problems that cost the business <em>sales and trust.</em></>}
          intro="We audited the live site on 3 December 2026 on desktop and mobile. These are the issues with the largest effect on buyers — numbered on real screenshots.">
          <ol className="mb-14 grid gap-6 md:grid-cols-5">
            {[
              ["Prices contradict each other", "7 listings show a different price from their own product page (e.g. $1,000 vs $2,250)."],
              ["Sold items look available", "13 tiles show a price but open a generic “Sorry, it just sold” page."],
              ["Nothing to search or filter", "~85 tiles on one page; the category shortcuts link to another domain."],
              ["Costs hidden until the end", "Delivery totals live inside an 18 px dropdown; the card fee is in ~9 px type."],
              ["Two funnels dead-end", "“Add to wish list” opens a request form; “Sell” ends at “system is down — email us.”"],
            ].map(([h, p], i) => (
              <li key={h} className="border-t-2 border-[#d7261e] pt-4"><p className="cs-mono text-xs text-[#b3261e]">0{i + 1}</p><h3 className="mt-1 font-semibold leading-snug">{h}</h3><p className="mt-2 text-sm leading-6 text-black/65">{p}</p></li>
            ))}
          </ol>
          <div className="grid gap-12 lg:grid-cols-2">
            <Annotated shot={comparisons[1].original} kind="issue" label="View Equipment — desktop" />
            <Annotated shot={comparisons[4].original} kind="issue" label="Product purchase area — desktop" />
          </div>
          <p className="mt-10 max-w-3xl text-black/70"><strong className="text-black">Why it matters:</strong> buyers of a $1,000–$5,000 used machine need to trust the price, the condition and the total cost. When the site contradicts itself, the safest move for a buyer is to leave or to email — both slow, both expensive for a small team.</p>
        </CSSection>

        {/* 04 — Research */}
        <CSSection n="04" id="research" kicker="Research & discovery" title={<>Audit findings, competitors and <em>what users need.</em></>}
          intro="28 documented findings in four categories, plus an accessibility scan and a performance check — each with evidence and severity. Full detail lives in the audit document; highlights below.">
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
            {[["Inventory & trust", 8, "2 critical"], ["Discovery & nav", 8, "3 high"], ["Conversion paths", 6, "3 high"], ["Visual design", 6, "1 high"], ["Accessibility", "121", "axe violations"], ["Performance", "Good", "LCP 0.8 s — not a weakness"]].map(([h, n, s]) => (
              <div key={String(h)} className="rounded-[8px] bg-white p-5"><p className="cs-display text-3xl">{n}</p><p className="mt-1 text-sm font-semibold">{h}</p><p className="text-xs text-black/65">{s}</p></div>
            ))}
          </div>
          <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Competitor patterns</h3>
              <p className="mt-2 text-black/65">Global Fitness, Fitness Superstore, Keystone Fitness and GymPros, reviewed December 2026.</p>
              <div tabIndex={0} role="region" aria-label="Competitor comparison table (scrollable)" className="mt-6 overflow-x-auto rounded-[8px] border border-black/10 bg-white">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <caption className="sr-only">Competitor feature comparison</caption>
                  <thead className="bg-black/[.03] text-xs"><tr><th className="px-4 py-3 font-semibold">Pattern</th><th className="px-3 py-3 font-semibold">Competitors</th><th className="px-3 py-3 font-semibold">Original</th><th className="px-3 py-3 font-semibold">Redesign</th></tr></thead>
                  <tbody className="divide-y divide-black/10">
                    {[["Browse by type and brand", "All 4", "Broken", "Yes"], ["Condition explained", "2 of 4", "Score only", "Scored + explained"], ["Contact in header", "Most", "No", "Yes"], ["Human path for big tickets", "Video call / quote", "Email", "Ask modal + call"], ["Filters / facets", "Rare", "None", "Type, brand, price, sold"]].map((r) => (
                      <tr key={r[0]}><th scope="row" className="px-4 py-3 font-medium">{r[0]}</th><td className="px-3 py-3 text-black/70">{r[1]}</td><td className="px-3 py-3 text-[#b3261e]">{r[2]}</td><td className="px-3 py-3 font-medium text-[#0b5c47]">{r[3]}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-black/60">Deliberately <em>not</em> copied: discount pop-ups, financing modules and warranty badges — Surplus doesn't offer them, and implying otherwise would mislead.</p>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">User goals</h3>
                <ul className="mt-4 space-y-3 text-[0.9375rem] leading-6">
                  <li><strong>Home-gym builder:</strong> “Will it fit, can you deliver, what's the real total?”</li>
                  <li><strong>PT / therapy studio:</strong> “Is the stretch machine in good condition? Can I see it?”</li>
                  <li><strong>Commercial gym:</strong> “What's available from the brands I already run?”</li>
                  <li><strong>Facility selling:</strong> “Do you buy in my area, and what do you need from me?”</li>
                </ul>
              </div>
              <Alert tone="info" title="Assumptions, stated openly">No interviews, analytics or usability tests were available. Goals are derived from the business's own segmentation and observable site behaviour, and should be validated with real customers.</Alert>
            </div>
          </div>
        </CSSection>

        {/* 05 — Strategy */}
        <CSSection n="05" id="strategy" kicker="UX strategy" tone="white" title={<>Inventory first. Facts on the surface. <em>One loud thing.</em></>}
          intro="We restructured the site around the three jobs buyers and sellers actually come to do, and removed every dead end we found.">
          <div className="grid gap-6 lg:grid-cols-2">
            <Tree tone="before" title="Original sitemap" nodes={[
              { label: "Home", children: [{ label: "3 “View equipment” buttons", note: "1 placeholder, 2 empty", bad: true }] },
              { label: "View Equipment", note: "one page, ~85 tiles", children: [{ label: "Product pages", note: "dead ends" }, { label: "“Photos coming soon” / “Sold out”", note: "31 tiles", bad: true }, { label: "Raw JPG links", note: "12 tiles", bad: true }] },
              { label: "Sell Your Equipment", children: [{ label: "Sell 2 — “system is down”", bad: true }] },
              { label: "Wish List", note: "= request form" },
              { label: "Locations", note: "titled “Contact Us”" },
              { label: "Footer: Policy", note: "malformed link", bad: true },
            ]} />
            <Tree tone="after" title="Redesign sitemap" nodes={[
              { label: "Home", children: [{ label: "Shop by type · brand · facility" }, { label: "Just in · How buying works" }] },
              { label: "Shop equipment", note: "search · filters · sort · URL state", children: [{ label: "Product", note: "gallery · condition · delivery totals" }, { label: "Checkout (2 steps) → Confirmation" }] },
              { label: "Sell your equipment", children: [{ label: "Location → Equipment → Contact → Confirmation" }] },
              { label: "Wish list", children: [{ label: "Saved equipment" }, { label: "Request an item" }] },
              { label: "Visit & contact", note: "address · hours · form" },
              { label: "Payments & policies" },
            ]} />
          </div>
          <div className="mt-16">
            <h3 className="text-2xl font-semibold tracking-tight">Journeys, before and after</h3>
            <div tabIndex={0} role="region" aria-label="Journey comparison table (scrollable)" className="mt-6 overflow-x-auto rounded-[8px] border border-black/10">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <caption className="sr-only">Steps required for key journeys</caption>
                <thead className="bg-black/[.03] text-xs"><tr><th className="px-4 py-3 font-semibold">Task</th><th className="px-4 py-3 font-semibold text-[#b3261e]">Original</th><th className="px-4 py-3 font-semibold text-[#0b5c47]">Redesign</th></tr></thead>
                <tbody className="divide-y divide-black/10">
                  {metrics.journeys.map((j) => <tr key={j.task}><th scope="row" className="px-4 py-3.5 font-medium">{j.task}</th><td className="px-4 py-3.5 text-black/70">{j.before}</td><td className="px-4 py-3.5 font-medium">{j.after}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ["One primary action per context", "Shop on the home hero, Buy now on a product, Continue in forms. Selling, asking and saving are secondary or tertiary — still one tap away."],
              ["Price clarity before commitment", "Delivery tiers as radio cards with surcharges; card fee disclosed beside the total; deposit holds show what's due today."],
              ["Honest availability", "Sold items hidden by default, clearly marked when shown, and turned into “alert me for similar” leads."],
            ].map(([h, p]) => <div key={h} className="rounded-[8px] bg-[#f3f1ec] p-6"><h4 className="font-semibold">{h}</h4><p className="mt-2 text-[0.9375rem] leading-6 text-black/70">{p}</p></div>)}
          </div>
        </CSSection>

        {/* 06 — Visual direction */}
        <CSSection n="06" id="visual" kicker="Visual design direction" title={<>Same brand, <em>evolved</em> — not replaced.</>}
          intro="The original identity is monochrome, set in Montserrat, with a serif small-caps wordmark. We kept all three, then added structure: a condensed industrial display face, a warm “concrete” neutral pulled from the warehouse tiles, and a single accent reserved for action and price.">
          <div className="space-y-6">
            <figure><p className="cs-mono mb-2 text-xs text-black/65">BEFORE — original header</p><img src="/case-study/brand_header_original.jpg" alt="Original site header: small white serif wordmark and uppercase navigation over a dark photo" className="w-full rounded-[6px] border border-black/10" /></figure>
            <figure><p className="cs-mono mb-2 text-xs text-black/65">AFTER — redesign header</p><img src="/case-study/brand_header_redesign.webp" alt="Redesigned header: demo notice, utility bar with phone and email, wordmark, navigation, search and wish list" className="w-full rounded-[6px] border border-black/10" /></figure>
          </div>
          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Typography</h3>
              <div className="mt-6 space-y-6 rounded-[8px] bg-[#0e0e0e] p-6 text-[#fbfaf7] sm:p-8">
                <p className="text-sm text-white/70">Wordmark — Cinzel 600 (echoes the original serif)</p>
                <p className="text-base min-[400px]:text-2xl"><Wordmark /></p>
                <p className="text-sm text-white/70">Display — Barlow Condensed 700</p>
                <p className="display text-5xl sm:text-6xl">Bring the gym <span className="text-signal-on-dark">home.</span></p>
                <p className="text-sm text-white/70">UI &amp; body — Montserrat (kept from the original)</p>
                <p className="font-sans text-lg leading-8 text-white/80">Pick it up locally or choose a curbside delivery tier.</p>
              </div>
              <p className="mt-4 text-sm text-black/65">Why: the condensed display gives prices and headings the weight of stencilled warehouse signage without shouting in all-caps body text. Body copy never drops below 13 px; prices use tabular figures so columns align.</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Colour</h3>
              <div className="mt-6 rounded-[8px] bg-white p-5"><Swatches /></div>
            </div>
          </div>
          <div className="mt-16">
            <h3 className="text-2xl font-semibold tracking-tight">Imagery: the warehouse is the brand</h3>
            <p className="mt-2 max-w-2xl text-black/65">We replaced the stock “model + equipment” collage with the business's own photos — tiled walls, corrugated steel, parking-lot light. Consistent 4:3 crops, no filters, wear left visible. It's the most credible thing the business owns.</p>
            <ul className="mt-6 grid grid-cols-3 gap-2 md:grid-cols-6">
              {["smith5340-1", "lfbicep-1", "flexpost-1", "icarian-1", "neck-1", "floor-1"].map((k) => <li key={k}><img src={img(k, "sm")} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[4px] object-cover" /></li>)}
            </ul>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3 [&>*]:min-w-0">
            <div className="rounded-[8px] bg-white p-6"><h4 className="font-semibold">Grid</h4><p className="mt-2 text-sm leading-6 text-black/70">1280 px container, 16/24/32 px gutters. Shop: 240 px filter rail + 1–3 column grid. Product: 1.15 : 1 gallery-to-panel split.</p></div>
            <div className="rounded-[8px] bg-white p-6"><h4 className="font-semibold">Spacing &amp; radius</h4><p className="mt-2 text-sm leading-6 text-black/70">4 px base scale. Radii stay at 2–10 px: industrial and precise, deliberately not “bubbly SaaS”.</p></div>
            <div className="rounded-[8px] bg-white p-6"><h4 className="font-semibold">Tokens</h4><pre tabIndex={0} className="cs-mono mt-2 overflow-x-auto text-xs leading-5 text-black/75">{`--color-signal: #c2361a;\n--color-concrete-100: #ebe9e3;\n--font-display: "Barlow Condensed";\n--radius-sm: 4px;\n--dur-standard: 240ms;`}</pre></div>
          </div>
        </CSSection>

        {/* 07 — Design system */}
        <CSSection n="07" id="system" kicker="Design system" tone="white" title={<>Built once, <em>used everywhere.</em></>}
          intro={<>Every component below is the production component, rendered live — try the buttons, hover the card, tab through with a keyboard. The full reference lives at <Link to="/design-system" className="underline underline-offset-4">/design-system</Link>.</>}>
          <div className="font-sans">
            <ButtonMatrix />
            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
              <div>
                <h3 className="cs-mono mb-4 text-xs uppercase tracking-wider text-black/65">Cards — available and sold</h3>
                <ul className="grid gap-5 sm:grid-cols-2"><li><ProductCard product={smith} /></li><li><ProductCard product={sold} /></li></ul>
                <div className="mt-6 rounded-sm border border-line bg-white p-4"><ConditionMeter functional={10} cosmetic={7} /></div>
              </div>
              <div>
                <h3 className="cs-mono mb-4 text-xs uppercase tracking-wider text-black/65">Form fields — default, hint, error, disabled</h3>
                <FormShowcase />
              </div>
            </div>
          </div>
        </CSSection>

        {/* 08 — Comparisons */}
        <CSSection n="08" id="compare" kicker="Before & after" title={<>Every major section, <em>side by side.</em></>}
          intro={<>Real screenshots of the original (left, red markers) and the implemented redesign (right, green markers) at matching viewport widths. Original desktop captures were limited to ~800 px wide by the capture tool. Switch to the slider where the frames align.</>}>
          <nav aria-label="Comparisons" className="mb-14 flex flex-wrap gap-2">
            {comparisons.map((c, i) => <a key={c.id} href={`#cmp-${c.id}`} className="inline-flex min-h-9 items-center rounded-full border border-black/15 bg-white px-3.5 text-sm hover:border-black"><span className="cs-mono mr-2 text-black/65">{String(i + 1).padStart(2, "0")}</span>{c.title.split(":")[0]}</a>)}
          </nav>
          {comparisons.map((c, i) => <ComparisonBlock key={c.id} c={c} index={i} />)}
        </CSSection>

        {/* 09 — Responsive */}
        <CSSection n="09" id="responsive" kicker="Responsive experience" tone="white" title={<>Designed per device, <em>not shrunk.</em></>}
          intro="Tested at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px with zero horizontal overflow on every route.">
          <div className="grid items-end gap-8 lg:grid-cols-[1.6fr_1fr_0.7fr]">
            <figure><Browser src="/redesigned-screenshots/list_d_01.webp" alt="Shop page on desktop at 1440 px" /><figcaption className="cs-mono mt-3 text-xs text-black/65">DESKTOP · 1440</figcaption></figure>
            <figure><Browser src="/redesigned-screenshots/list_t_01.webp" alt="Shop page on tablet at 768 px" /><figcaption className="cs-mono mt-3 text-xs text-black/65">TABLET · 768</figcaption></figure>
            <figure><Phone src="/redesigned-screenshots/list_m_01.webp" alt="Shop page on mobile at 375 px" /><figcaption className="cs-mono mt-3 text-xs text-black/65">MOBILE · 375</figcaption></figure>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Navigation", "Desktop: inline nav + persistent search + utility bar. Tablet: search stays, nav moves to a drawer. Mobile: drawer with search, 52 px links and tap-to-call."],
              ["Filters", "Desktop: always-visible rail with counts. Below 1024 px: a “Filters (n)” button opens a drawer with a sticky “Show n results” action."],
              ["Product page", "Desktop: sticky gallery beside the buying panel. Mobile: gallery with visible arrows, then price, condition and full-width delivery cards."],
              ["Hierarchy changes", "On phones the hero drops supporting facts so a real machine appears sooner; buttons go full-width; the demo notice shortens to one line."],
            ].map(([h, p]) => <div key={h} className="border-t border-black/15 pt-4"><h3 className="font-semibold">{h}</h3><p className="mt-2 text-sm leading-6 text-black/70">{p}</p></div>)}
          </div>
        </CSSection>

        {/* 10 — Motion */}
        <CSSection n="10" id="motion" kicker="Interactions & motion" tone="ink" title={<>Motion that explains <em>what just happened.</em></>}
          intro="Real screen recordings of the implemented site. Micro-feedback runs at 150 ms, menus and tabs at 220–240 ms, modals and drawers at 300–400 ms. Everything respects reduced-motion settings — no scroll-jacking.">
          <div className="grid gap-12 md:grid-cols-2">
            <Video name="filtering" title="Search, filter and clear" caption="Results re-flow in 220 ms instead of jumping, so users can see what a filter removed. Counts update live." />
            <Video name="purchase" title="Delivery options, live total, save and ask" caption="Choosing a delivery tier recalculates the total instantly; the heart pops and a toast confirms; the Ask modal traps focus and closes on Escape." />
            <Video name="checkout" title="Checkout validation" caption="Errors appear inline, say how to fix the problem, and focus jumps to the first one. The policy checkbox is required before paying." />
            <Video name="sell" title="Sell-your-equipment flow" caption="Three short steps slide horizontally to show progress; the step indicator ticks off completed steps." />
          </div>
          <div className="mt-14 grid items-center gap-10 md:grid-cols-[17rem_1fr]">
            <Video name="mobile" mobile title="Mobile menu and filter drawer" caption="Drawers slide from the edge they belong to and dim the page behind; they close on navigation." />
            <ul className="space-y-4 text-white/80">
              {["Reduced motion: MotionConfig respects the OS setting and a CSS fallback collapses transitions.", "Scroll reveals run once, travel 18 px and never delay navigation.", "Hover/press: buttons nudge 1 px on press; trailing arrows shift 2 px on hover.", "Tabs: a shared-layout underline slides between options."].map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#9aa6ff]" />{t}</li>)}
            </ul>
          </div>
        </CSSection>

        {/* 11 — Final */}
        <CSSection n="11" id="final" kicker="The final experience" title={<>The whole thing, <em>end to end.</em></>}
          intro="Scroll inside the frames to see full pages exactly as implemented.">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr_0.65fr]">
            <figure><Browser scroll src="/redesigned-screenshots/home_d_full.webp" alt="Full redesigned homepage, desktop" /><figcaption className="cs-mono mt-3 text-xs text-black/65">HOME · DESKTOP</figcaption></figure>
            <figure><Browser scroll src="/redesigned-screenshots/pdp_d_full.webp" alt="Full redesigned product page, desktop" /><figcaption className="cs-mono mt-3 text-xs text-black/65">PRODUCT · DESKTOP</figcaption></figure>
            <figure><Phone scroll src="/redesigned-screenshots/home_m_full.webp" alt="Full redesigned homepage, mobile" /><figcaption className="cs-mono mt-3 text-xs text-black/65">HOME · MOBILE</figcaption></figure>
          </div>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[12px] bg-[#111318] p-8 text-white md:flex-row md:items-center md:p-12">
            <div><p className="cs-display text-3xl md:text-4xl">Try it yourself.</p><p className="mt-2 text-white/70">Search, filter, save, check out (simulated) and sell — everything works.</p></div>
            <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 font-medium text-[#111318] hover:bg-[#f3f1ec]">Explore the live redesign <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </CSSection>

        {/* 12 — Technical */}
        <CSSection n="12" id="tech" kicker="Technical implementation" tone="white" title={<>Fast, accessible and <em>easy to maintain.</em></>}
          intro="Written for business owners: what we built it with, and why that matters to you.">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Modern, free-to-host stack", "React, TypeScript and Tailwind CSS, compiled to a static site. Hosts free on Vercel or Netlify — no servers, no subscriptions."],
              ["One design system", "Colours, type, spacing and motion live in a single token file. Change the accent once and every button, price and focus ring follows."],
              ["Reusable components", "Buttons, fields, cards, tabs, modals and toasts are typed, documented components — new pages are assembled, not redrawn."],
              ["Accessible by default", "Semantic landmarks, labelled fields, keyboard-operable tabs, dialogs with focus management, 44 px targets, AA contrast and reduced-motion support."],
              ["Performance", "Self-hosted, preloaded fonts (zero layout shift), WebP images with fixed dimensions, lazy-loaded routes and images."],
              ["Honest data model", "Each listing stores price, previous price, condition, delivery tiers and card-fee rate — one source of truth, so prices can't disagree."],
              ["Quality assurance", "27 automated journey tests, axe-core scans on 14 routes, overflow checks at 8 widths, Lighthouse on key pages."],
              ["Ready for a real backend", "Checkout, forms and saved items are isolated behind small functions, so PayPal, email or a CMS can be connected without redesigning."],
            ].map(([h, p]) => <div key={h} className="rounded-[8px] bg-[#f3f1ec] p-6"><h3 className="font-semibold">{h}</h3><p className="mt-2 text-sm leading-6 text-black/70">{p}</p></div>)}
          </div>
        </CSSection>

        {/* 13 — Outcomes */}
        <CSSection n="13" id="outcomes" kicker="Outcomes" title={<>What we measured — and what we <em>expect.</em></>}
          intro={`Measured ${metrics.date} with axe-core 4.10 and Lighthouse (default mobile and desktop presets) on a local production build. Original Lighthouse scores could not be collected from our test environment, so we don't compare them.`}>
          <div className="grid gap-12 lg:grid-cols-2 [&>*]:min-w-0">
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold"><span className="cs-mono rounded-[3px] bg-[#111318] px-2 py-0.5 text-xs text-white">MEASURED</span> Accessibility violations (axe-core)</h3>
              <ul className="mt-6 space-y-3">
                {metrics.axe.map((a) => (
                  <li key={a.page} className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 text-sm">
                    <span className="font-medium">{a.page}</span>
                    <span className="h-3 rounded-[2px] bg-[#d7261e]" style={{ width: `${Math.max(3, (a.before / 98) * 100)}%` }} aria-hidden />
                    <span className="cs-mono text-right"><span className="text-[#b3261e]">{a.before}</span> → <span className="font-semibold text-[#0b5c47]">{a.after}</span></span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-12 flex items-center gap-2 text-xl font-semibold"><span className="cs-mono rounded-[3px] bg-[#111318] px-2 py-0.5 text-xs text-white">MEASURED</span> Redesign Lighthouse scores</h3>
              <div tabIndex={0} role="region" aria-label="Lighthouse scores table (scrollable)" className="mt-6 overflow-x-auto rounded-[8px] border border-black/10 bg-white">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Lighthouse scores for the redesign</caption>
                  <thead className="bg-black/[.03] text-xs"><tr><th className="px-4 py-3">Page</th><th className="px-3 py-3">Perf. mobile</th><th className="px-3 py-3">Perf. desktop</th><th className="px-3 py-3">Accessibility</th><th className="px-3 py-3">Best practices</th></tr></thead>
                  <tbody className="cs-mono divide-y divide-black/10">
                    {metrics.redesign.lighthouse.map((l) => <tr key={l.page}><th scope="row" className="px-4 py-3 font-sans font-medium">{l.page}</th><td className="px-3 py-3">{l.mobile.perf}</td><td className="px-3 py-3">{l.desktop.perf}</td><td className="px-3 py-3">{l.mobile.a11y}</td><td className="px-3 py-3">{l.mobile.bp}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-black/65">SEO scores (58) are intentionally low: every page of the redesign is marked <code>noindex</code> so the demo never competes with the real business in search. Cumulative Layout Shift: 0 on all three pages. The original's homepage measured LCP 0.8 s / CLS 0.004 in a warm-cache browser — speed was not a problem we claim to have solved.</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold"><span className="cs-mono rounded-[3px] border border-black/30 px-2 py-0.5 text-xs">EXPECTED</span> Benefits — not yet measured</h3>
              <ul className="mt-6 space-y-4 text-[0.9375rem] leading-6">
                {["Fewer abandoned purchases, because totals and fees are visible before PayPal.", "Fewer “is this still available?” and “what does delivery cost?” emails.", "More product-page visits per session through search, filters and related items.", "More sell-side leads, because the funnel no longer dead-ends.", "More phone calls from mobile, with tap-to-call in the menu and footer."].map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-black/40" />{t}</li>)}
              </ul>
              <p className="mt-4 text-sm text-black/60">We'd validate these with analytics (search use, filter use, checkout starts vs. completions) and five moderated usability sessions per segment after launch.</p>
              <h3 className="mt-12 text-xl font-semibold">Limitations</h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] leading-6 text-black/75">
                <li>26 of ~85 listings were transcribed for the demo; inconsistencies in the source data (prices, square footage) are documented, not silently fixed.</li>
                <li>Checkout, email and forms are simulated. A production version needs PayPal integration, form delivery and an inventory source (CMS or spreadsheet).</li>
                <li>Original desktop screenshots are ~800 px wide due to capture constraints.</li>
              </ul>
              <h3 className="mt-12 text-xl font-semibold">Recommended next steps</h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] leading-6 text-black/75">
                <li>Move inventory into a lightweight CMS so “sold” updates in one place.</li>
                <li>Measure every machine once; dimensions are buyers' most common missing fact.</li>
                <li>Add multi-item delivery quotes for gyms buying several pieces.</li>
              </ul>
            </div>
          </div>
        </CSSection>

        {/* 14 — Disclosure */}
        <section id="disclosure" aria-labelledby="disc-t" className="cs-dark scroll-mt-20 bg-[#111318] text-[#f3f1ec]">
          <div className="cs-container py-20">
            <p className="cs-mono text-sm text-white/70">14 — Project disclosure</p>
            <h2 id="disc-t" className="sr-only">Project disclosure</h2>
            <p className="cs-display mt-6 max-w-4xl text-2xl leading-snug md:text-4xl">{DISCLOSURE}</p>
            <p className="mt-8 max-w-2xl text-sm leading-6 text-white/70">Business name, product information and photography belong to Surplus Gym &amp; Fitness and are shown for demonstration purposes only. Permission should be obtained before any public publication of this case study with those assets.</p>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm">
              <p className="flex items-center gap-2 font-semibold"><span aria-hidden className="grid size-6 place-items-center rounded-[4px] bg-white text-[0.6875rem] font-bold text-[#111318]">N</span>Nexivologics</p>
              <div className="flex flex-wrap gap-4"><Link to="/" className="inline-flex min-h-11 items-center hover:underline">Live redesign</Link><Link to="/design-system" className="inline-flex min-h-11 items-center hover:underline">Design system</Link><a href="#cover" className="inline-flex min-h-11 items-center hover:underline">Back to top ↑</a></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
