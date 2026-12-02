import { Suspense, useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Heart, Menu, Phone, Search, MapPin, Clock, Mail, ArrowUpRight } from "lucide-react";
import { site } from "../../data/site";
import { useSaved } from "../../hooks/useSaved";
import { Drawer } from "../ui/Overlay";
import { cn } from "../../lib/cn";

export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-baseline font-wordmark font-semibold tracking-[0.02em]", tone === "dark" ? "text-paper" : "text-ink", className)}>
      <span className="text-[1.18em]">S</span>URPLUS&nbsp;<span className="text-[1.18em]">G</span>YM&nbsp;&amp;&nbsp;<span className="text-[1.18em]">F</span>ITNESS
      <sup className="ml-0.5 font-sans text-[0.5em] font-semibold">™</sup>
    </span>
  );
}

const nav = [
  { to: "/equipment", label: "Shop equipment" },
  { to: "/sell", label: "Sell your equipment" },
  { to: "/wish-list", label: "Wish list" },
  { to: "/contact", label: "Visit & contact" },
];

export function DemoBanner() {
  return (
    <aside aria-label="Demo notice" className="bg-signal-soft text-[0.8125rem] text-iron-800">
      <div className="container-page flex min-h-9 flex-wrap items-center justify-center gap-x-2 py-1.5 text-center">
        <span className="font-semibold">Concept redesign<span className="hidden sm:inline"> by Nexivologics</span>.</span>
        <span className="hidden sm:inline">Not affiliated with Surplus Gym &amp; Fitness — orders and forms are simulated.</span>
        <span className="sm:hidden">Not affiliated · demo only.</span>
        <Link to="/case-study" className="link inline-block py-1 font-semibold">Read the case study</Link>
      </div>
    </aside>
  );
}

function HeaderSearch({ onDone, id }: { onDone?: () => void; id: string }) {
  const navigate = useNavigate();
  const loc = useLocation();
  const [q, setQ] = useState(() => new URLSearchParams(loc.search).get("q") ?? "");
  const submit = (e: FormEvent) => { e.preventDefault(); navigate(`/equipment${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); onDone?.(); };
  return (
    <form role="search" aria-label="Site search" onSubmit={submit} className="relative w-full">
      <label htmlFor={id} className="sr-only">Search equipment</label>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-inverse" />
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search brand or machine"
        className="h-11 w-full rounded-sm border border-line-inverse bg-iron-900 pl-9 pr-3 text-sm text-paper placeholder:text-muted-inverse transition-colors duration-150 hover:border-iron-600 focus:border-paper focus:outline-none"
      />
    </form>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { saved } = useSaved();
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <header className="on-dark sticky top-0 z-50 bg-ink text-paper">
      {/* utility bar */}
      <div className="hidden border-b border-line-inverse md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs text-muted-inverse">
          <p className="flex items-center gap-1.5"><MapPin aria-hidden className="size-3.5" /> Warehouse in {site.address.city}, {site.address.region} · Sun–Fri 11–7 by appointment</p>
          <div className="flex items-center gap-5">
            <a href={site.phoneHref} className="flex items-center gap-1.5 py-2 font-semibold text-paper hover:underline"><Phone aria-hidden className="size-3.5" /> {site.phone}</a>
            <a href={`mailto:${site.orderEmail}`} className="py-2 hover:text-paper hover:underline">{site.orderEmail}</a>
          </div>
        </div>
      </div>
      {/* main bar */}
      <div className="container-page flex h-16 items-center gap-4 lg:gap-8">
        <Link to="/" className="shrink-0 py-2 text-[0.8rem] min-[360px]:text-[0.95rem] sm:text-base"><Wordmark /><span className="sr-only"> — home</span></Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={({ isActive }) => cn("relative flex h-16 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors duration-150", isActive ? "text-paper" : "text-muted-inverse hover:text-paper")}>
                  {({ isActive }) => (<>{n.label}{isActive && <span className="absolute inset-x-3 bottom-0 h-[3px] bg-signal" />}</>)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto hidden w-64 md:block lg:hidden xl:block xl:w-72"><HeaderSearch id="search-desktop" /></div>
        <Link to="/equipment" aria-label="Search equipment" className="ml-auto hidden size-11 place-items-center rounded-sm hover:bg-white/10 lg:grid xl:hidden"><Search aria-hidden className="size-5" /></Link>
        <div className="ml-auto flex shrink-0 items-center md:ml-0 md:gap-1 lg:ml-0">
          <Link to="/wish-list" className="relative grid size-11 place-items-center rounded-sm hover:bg-white/10" aria-label={`Wish list, ${saved.length} saved`}>
            <Heart aria-hidden className="size-5" />
            {saved.length > 0 && <span className="tabular absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-signal px-1 text-[0.6875rem] font-bold leading-4.5 text-white">{saved.length}</span>}
          </Link>
          <button className="grid size-11 place-items-center rounded-sm hover:bg-white/10 lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="Menu" dark>
        <div className="flex flex-col gap-6 p-5">
          <HeaderSearch id="search-mobile" onDone={() => setOpen(false)} />
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line-inverse border-y border-line-inverse">
              {[{ to: "/", label: "Home" }, ...nav, { to: "/policies", label: "Buying policies" }].map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end className={({ isActive }) => cn("flex min-h-13 items-center justify-between text-lg font-semibold", isActive ? "text-signal-on-dark" : "text-paper")}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 text-sm text-muted-inverse">
            <a href={site.phoneHref} className="flex min-h-11 items-center gap-2 font-semibold text-paper"><Phone className="size-4" aria-hidden /> {site.phone}</a>
            <a href={`mailto:${site.orderEmail}`} className="flex min-h-11 items-center gap-2"><Mail className="size-4" aria-hidden /> {site.orderEmail}</a>
            <p className="flex items-start gap-2"><Clock className="mt-0.5 size-4" aria-hidden /> Sun–Fri 11am–7pm by appointment · Sat closed</p>
          </div>
        </div>
      </Drawer>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark className="text-lg" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-inverse">Quality used equipment from gyms and fitness centers, at a fraction of the cost.</p>
        </div>
        <div>
          <h2 className="eyebrow text-muted-inverse">Shop</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li><Link to="/equipment" className="inline-flex min-h-9 items-center hover:underline">All equipment</Link></li>
            <li><Link to="/equipment?cat=strength" className="inline-flex min-h-9 items-center hover:underline">Strength machines</Link></li>
            <li><Link to="/equipment?cat=stretch" className="inline-flex min-h-9 items-center hover:underline">Stretching &amp; mobility</Link></li>
            <li><Link to="/wish-list" className="inline-flex min-h-9 items-center hover:underline">Wish list</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-muted-inverse">Company</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li><Link to="/sell" className="inline-flex min-h-9 items-center hover:underline">Sell your equipment</Link></li>
            <li><Link to="/policies" className="inline-flex min-h-9 items-center hover:underline">Payments &amp; policies</Link></li>
            <li><a href={site.reviewsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 hover:underline">Google reviews <ArrowUpRight aria-hidden className="size-3.5" /><span className="sr-only">(opens in a new tab)</span></a></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-muted-inverse">Visit</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6">
            <p>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</p>
            <p><a href={site.phoneHref} className="font-semibold hover:underline">{site.phone}</a></p>
            <p className="text-muted-inverse">Sun–Fri 11am–7pm, by appointment</p>
          </address>
        </div>
      </div>
      <div className="border-t border-line-inverse">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-inverse sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Surplus Gym &amp; Fitness™ — content and photography belong to their owner.</p>
          <p>Independent concept redesign by <Link to="/case-study" className="font-semibold text-paper hover:underline">Nexivologics</Link>. Not affiliated.</p>
        </div>
      </div>
    </footer>
  );
}

export function BusinessLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">Skip to content</a>
      <DemoBanner />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="min-h-[60dvh]" role="status" aria-label="Loading" />}><Outlet /></Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
