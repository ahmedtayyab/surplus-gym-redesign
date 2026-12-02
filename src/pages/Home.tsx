import { Link } from "react-router-dom";
import { ArrowRight, Truck, Gauge, CalendarClock, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "../components/ui/Button";
import { Reveal } from "../components/ui/Motion";
import { ProductCard } from "../components/business/ProductCard";
import { brands, categories, getProduct, img, products, usd } from "../data/products";
import { site } from "../data/site";
import { useMeta } from "../hooks/useMeta";

const available = products.filter((p) => p.status === "available");
const latest = [...available].sort((a, b) => b.addedOrder - a.addedOrder).slice(0, 8);
const heroItem = getProduct("cybex-smith-machine-5340")!;

export default function Home() {
  useMeta("Surplus Gym & Fitness — Used commercial gym equipment (concept redesign)");
  const reduce = useReducedMotion();

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="on-dark relative overflow-hidden bg-ink text-paper">
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow text-muted-inverse">Used commercial gym equipment · Troy, Michigan</p>
            <h1 className="display mt-3 text-[3.25rem] leading-[0.92] sm:mt-4 sm:text-6xl lg:text-[6.25rem] lg:leading-[0.9]">
              Bring the gym <span className="text-signal-on-dark">home.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-inverse sm:mt-6 sm:text-lg sm:leading-8">
              We partner with gyms and fitness centers across the country to resell their quality used equipment — Cybex, Hammer Strength, Life Fitness, Technogym and more — at a fraction of the original cost.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/equipment" size="lg" trailingIcon={<ArrowRight className="size-5" />}>Shop equipment</ButtonLink>
              <ButtonLink to="/sell" size="lg" variant="outline" tone="dark">Sell your equipment</ButtonLink>
            </div>
            <ul className="mt-10 hidden gap-4 border-t border-line-inverse pt-6 text-sm sm:grid sm:grid-cols-3">
              <li className="flex gap-3"><Truck aria-hidden className="mt-0.5 size-5 shrink-0 text-signal-on-dark" /><span><strong className="block font-semibold">Pickup or curbside</strong><span className="text-muted-inverse">Delivery price shown per item</span></span></li>
              <li className="flex gap-3"><Gauge aria-hidden className="mt-0.5 size-5 shrink-0 text-signal-on-dark" /><span><strong className="block font-semibold">Condition rated</strong><span className="text-muted-inverse">Functional &amp; cosmetic, out of 10</span></span></li>
              <li className="flex gap-3"><CalendarClock aria-hidden className="mt-0.5 size-5 shrink-0 text-signal-on-dark" /><span><strong className="block font-semibold">See it in person</strong><span className="text-muted-inverse">Sun–Fri, by appointment</span></span></li>
            </ul>
          </div>

          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-sm border border-line-inverse">
              <img src={img(heroItem.images[0])} alt="Cybex Smith Machine 5340 photographed in the Surplus Gym & Fitness warehouse" width={772} height={579} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
            </div>
            <figcaption className="absolute bottom-4 left-4 right-4 sm:left-auto sm:w-80">
              <Link to={`/equipment/${heroItem.slug}`} className="group flex items-center justify-between gap-4 rounded-sm bg-paper p-4 text-ink shadow-overlay transition-transform duration-200 hover:-translate-y-0.5">
                <span>
                  <span className="eyebrow block text-muted">In the warehouse now</span>
                  <span className="mt-1 block font-semibold">{heroItem.brand} {heroItem.name}</span>
                  <span className="tabular mt-1 block text-sm"><strong className="text-lg text-signal">{usd(heroItem.price)}</strong> <s className="text-muted">{usd(heroItem.wasPrice!)}</s></span>
                </span>
                <ArrowRight aria-hidden className="size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ── Shop by type / brand ─────────────────────── */}
      <section aria-labelledby="browse-h" className="border-b border-line bg-concrete-50">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="browse-h" className="display text-3xl md:text-4xl">Shop by type</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {categories.map((c) => {
                const n = available.filter((p) => p.category === c.id).length;
                return (
                  <li key={c.id}>
                    <Link to={`/equipment?cat=${c.id}`} className="group flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-semibold transition-colors hover:text-signal">
                      {c.label}
                      <span className="flex items-center gap-3 text-sm font-medium text-muted">
                        <span className="tabular">{n} {n === 1 ? "item" : "items"}</span>
                        <ArrowRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl md:text-4xl">Shop by brand</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {brands.map((b) => (
                <li key={b}>
                  <Link to={`/equipment?brand=${encodeURIComponent(b)}`} className="inline-flex min-h-11 items-center rounded-sm border border-line-strong bg-paper px-4 text-sm font-semibold transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper">
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Latest inventory ─────────────────────────── */}
      <section aria-labelledby="latest-h" className="container-page py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-signal">Photographed in our warehouse — wear and all</p>
            <h2 id="latest-h" className="display mt-2 text-4xl md:text-5xl">Just in</h2>
          </div>
          <ButtonLink to="/equipment" variant="tertiary" trailingIcon={<ArrowRight className="size-4" />}>See all {available.length} items</ButtonLink>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.05} className="h-full"><ProductCard product={p} /></Reveal>
          ))}
        </ul>
      </section>

      {/* ── How buying works ─────────────────────────── */}
      <section aria-labelledby="how-h" className="border-y border-line bg-white">
        <div className="container-page py-16 md:py-20">
          <h2 id="how-h" className="display text-4xl md:text-5xl">How buying works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {[
              { t: "Find your machine", d: "Filter by type, brand and price. Every listing shows the price, condition scores and real photos." },
              { t: "Choose pickup or delivery", d: "Pick it up locally or choose a curbside delivery tier — the surcharge and new total are shown before you pay." },
              { t: "Pay & schedule", d: "Pay securely online, then we'll contact you to arrange pickup or delivery. Questions first? Call or email — we'll answer." },
            ].map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.06} className="relative border-t-2 border-ink pt-5">
                <span className="display tabular text-5xl text-signal">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 leading-7 text-muted">{s.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl border-l-2 border-line-strong pl-4 text-sm leading-6 text-muted">
            Good to know: returns aren't accepted on used equipment, card payments carry a surcharge (usually 4%), and deposit holds must be collected within three weeks. <Link to="/policies" className="link font-semibold text-fg">Read buying policies</Link>
          </p>
        </div>
      </section>

      {/* ── Shop by facility ─────────────────────────── */}
      <section aria-labelledby="fac-h" className="container-page py-16 md:py-20">
        <h2 id="fac-h" className="display text-4xl md:text-5xl">Equipment for every kind of gym</h2>
        <p className="mt-3 max-w-2xl text-muted">Browse our online shop, or visit the warehouse in person.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {site.facilities.map((f, i) => (
            <Reveal as="li" key={f.id} delay={i * 0.06}>
              <Link to={`/equipment?${f.brands.map((b) => `brand=${encodeURIComponent(b)}`).join("&")}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-concrete-100">
                  <img src={img(f.image, "sm")} alt="" loading="lazy" width={480} height={360} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-4 flex items-center justify-between text-xl font-semibold">
                  {f.title}
                  <ArrowRight aria-hidden className="size-5 transition-transform duration-150 group-hover:translate-x-1" />
                </h3>
                <p className="mt-1 text-sm text-muted">{f.copy}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── Why affordable + sell ────────────────────── */}
      <section className="on-dark bg-iron-900 text-paper">
        <div className="container-page grid gap-12 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="display text-4xl md:text-5xl">Why so affordable?</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted-inverse">Many gyms upgrade their equipment every year and sell the used, high-quality pieces at a fraction of the price. We collect them, rate their condition and photograph them as they are.</p>
            <ButtonLink to="/equipment" variant="secondary" tone="dark" className="mt-8" trailingIcon={<ArrowRight className="size-4" />}>Browse equipment</ButtonLink>
          </div>
          <div className="rounded-sm border border-line-inverse p-6 md:p-8">
            <p className="eyebrow text-signal-on-dark">Upgrading your facility?</p>
            <h3 className="mt-3 text-2xl font-semibold">We buy used gym equipment</h3>
            <ul className="mt-5 space-y-3">
              {site.sellRegions.map((r) => (
                <li key={r.id} className="flex items-baseline justify-between gap-4 border-b border-line-inverse pb-3 text-sm">
                  <span className="font-semibold">{r.label}</span><span className="text-right text-muted-inverse">{r.detail}</span>
                </li>
              ))}
            </ul>
            <ButtonLink to="/sell" variant="outline" tone="dark" className="mt-6">Get an offer</ButtonLink>
          </div>
        </div>
      </section>

      {/* ── Visit ────────────────────────────────────── */}
      <section aria-labelledby="visit-h" className="container-page grid gap-8 py-16 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="visit-h" className="display text-4xl">See it before you buy</h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted">
            <span className="inline-flex items-center gap-2"><MapPin aria-hidden className="size-4" /> {site.address.street}, {site.address.city}, {site.address.region}</span>
            <span className="inline-flex items-center gap-2"><CalendarClock aria-hidden className="size-4" /> Sun–Fri 11am–7pm, by appointment</span>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/contact" variant="secondary">Book a visit</ButtonLink>
          <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-line-strong px-5 font-semibold hover:border-ink"><Phone aria-hidden className="size-4" /> {site.phone}</a>
        </div>
      </section>
    </>
  );
}
