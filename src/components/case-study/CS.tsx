import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Comparison, Marker, Shot } from "../../data/caseStudy";
import { cn } from "../../lib/cn";

/* Typographic primitives for the case study (Nexivologics editorial style) */
export function CSSection({ n, id, kicker, title, intro, children, tone = "paper" }: { n: string; id: string; kicker: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; tone?: "paper" | "ink" | "white" }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={cn("scroll-mt-20 border-t", tone === "ink" ? "cs-dark border-white/10 bg-[#111318] text-[#f3f1ec]" : tone === "white" ? "border-black/10 bg-white" : "border-black/10")}>
      <div className="cs-container py-16 md:py-20">
        <div className="grid gap-4 md:grid-cols-[9rem_1fr] md:gap-6">
          <p className={cn("cs-mono text-sm", tone === "ink" ? "text-white/70" : "text-black/65")}>{n} — {kicker}</p>
          <div>
            <h2 id={`${id}-t`} className="cs-display max-w-3xl text-[2.25rem] leading-[1.04] md:text-5xl">{title}</h2>
            {intro && <div className={cn("mt-5 max-w-2xl text-base leading-7 md:text-[1.0625rem] md:leading-8", tone === "ink" ? "text-white/75" : "text-black/70")}>{intro}</div>}
          </div>
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}

const markerColor = { issue: "bg-[#d7261e]", fix: "bg-[#0f7b5f]" } as const;

/** Screenshot with numbered annotation markers; markers and legend highlight each other. */
export function Annotated({ shot, kind, label, className, eager }: { shot: Shot; kind: "issue" | "fix"; label: string; className?: string; eager?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  const mobile = shot.device === "mobile";
  return (
    <figure className={cn("flex flex-col", className)}>
      <figcaption className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <span className={cn("size-2.5 rounded-full", markerColor[kind])} aria-hidden />
        {label}
      </figcaption>
      <div className={cn("relative overflow-hidden rounded-[6px] border border-black/10 bg-[#e8e5de] shadow-[0_1px_0_rgba(0,0,0,.04),0_18px_40px_-24px_rgba(0,0,0,.35)]", mobile && "mx-auto w-full max-w-[18rem] rounded-[22px] border-[6px] border-[#1a1b1f]")}>
        <img src={shot.src} alt={shot.alt} loading={eager ? "eager" : "lazy"} decoding="async" className="block w-full" width={shot.w || undefined} height={shot.h || undefined} />
        {shot.markers.map((m, i) => (
          <span
            key={i}
            aria-hidden
            onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
            className={cn("absolute grid size-7 cursor-default -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-white transition-transform duration-150", markerColor[kind], active === i && "scale-125")}
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="mt-4 space-y-2 text-[0.9375rem] leading-6" aria-label={`${label}: ${kind === "issue" ? "problems" : "improvements"} marked on the screenshot`}>
        {shot.markers.map((m: Marker, i) => (
          <li key={i} id={`${id}-m${i}`} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className={cn("flex gap-3 rounded-[4px] px-2 py-1 transition-colors", active === i && "bg-black/[.05]")}>
            <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[0.6875rem] font-bold text-white", markerColor[kind])} aria-hidden>{i + 1}</span>
            <span>{m.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Accessible before/after slider (range input drives the clip). Requires equal aspect ratios. */
export function CompareSlider({ before, after, mobile }: { before: Shot; after: Shot; mobile?: boolean }) {
  const [v, setV] = useState(50);
  const id = useId();
  return (
    <div className={cn("relative select-none", mobile && "mx-auto max-w-[20rem]")}>
      <div className={cn("relative overflow-hidden rounded-[6px] border border-black/10 bg-[#e8e5de]", mobile && "rounded-[22px] border-[6px] border-[#1a1b1f]")} style={{ aspectRatio: `${after.w} / ${after.h}` }}>
        <img src={after.src} alt={after.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <img src={before.src} alt={before.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.25)]" style={{ left: `${v}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs font-bold text-black shadow-lg">⇆</span>
        </div>
        <span className="cs-mono pointer-events-none absolute left-3 top-3 rounded-[3px] bg-black/75 px-2 py-0.5 text-[0.6875rem] text-white">BEFORE</span>
        <span className="cs-mono pointer-events-none absolute right-3 top-3 rounded-[3px] bg-[#0f7b5f] px-2 py-0.5 text-[0.6875rem] text-white">AFTER</span>
        <label htmlFor={id} className="sr-only">Reveal original versus redesign</label>
        <input id={id} type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-valuetext={`${v}% original shown`} className="cs-range absolute inset-0 size-full cursor-ew-resize opacity-0" />
      </div>
    </div>
  );
}

function Col({ title, items, dot }: { title: string; items: string[]; dot: string }) {
  return (
    <div>
      <h4 className="cs-mono text-xs uppercase tracking-wider text-black/65">{title}</h4>
      <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-6">
        {items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className={cn("mt-2.5 size-1.5 shrink-0 rounded-full", dot)} />{t}</li>)}
      </ul>
    </div>
  );
}

export function ComparisonBlock({ c, index }: { c: Comparison; index: number }) {
  const sameRatio = c.original.w && c.redesign.w && Math.abs(c.original.w / c.original.h - c.redesign.w / c.redesign.h) < 0.03;
  const [mode, setMode] = useState<"annotated" | "slider">("annotated");
  const reduce = useReducedMotion();
  const mobile = c.original.device === "mobile";
  return (
    <motion.article
      id={`cmp-${c.id}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="scroll-mt-24 border-t border-black/10 py-14 first:border-t-0 first:pt-0"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="cs-mono text-xs text-black/65">08.{String(index + 1).padStart(2, "0")} · {c.area} · Audit {c.audit.join(", ")}</p>
          <h3 className="cs-display mt-2 text-3xl md:text-4xl">{c.title}</h3>
        </div>
        {sameRatio && (
          <div role="group" aria-label="View" className="flex rounded-full border border-black/15 p-1 text-sm">
            {(["annotated", "slider"] as const).map((m) => (
              <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={cn("min-h-9 rounded-full px-4 font-medium transition-colors", mode === m ? "bg-[#111318] text-white" : "hover:bg-black/5")}>
                {m === "annotated" ? "Side by side" : "Slider"}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">
        {mode === "slider" && sameRatio ? (
          <CompareSlider before={c.original} after={c.redesign} mobile={mobile} />
        ) : (
          <div className={cn("grid gap-10", mobile ? "sm:grid-cols-2 lg:px-24" : "lg:grid-cols-2")}>
            <Annotated shot={c.original} kind="issue" label="Original" />
            <Annotated shot={c.redesign} kind="fix" label="Redesign" />
          </div>
        )}
      </div>

      <div className="mt-12 grid gap-10 rounded-[8px] bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,.05)] md:grid-cols-2 md:p-8 lg:grid-cols-4">
        <Col title="Observed problems" items={c.problems} dot="bg-[#d7261e]" />
        <Col title="UI improvements" items={c.ui} dot="bg-[#111318]" />
        <Col title="UX improvements" items={c.ux} dot="bg-[#0f7b5f]" />
        <div className="space-y-6">
          <div>
            <h4 className="cs-mono text-xs uppercase tracking-wider text-black/65">Design rationale</h4>
            <p className="mt-3 text-[0.9375rem] leading-6">{c.rationale}</p>
          </div>
          <div className="rounded-[6px] border border-[#0f7b5f]/25 bg-[#eef6f2] p-4 text-[0.9375rem] leading-6">
            <h4 className="cs-mono text-xs uppercase tracking-wider text-[#0b5c47]">Expected impact</h4>
            <p className="mt-2"><strong>Users:</strong> {c.impact.user}</p>
            <p className="mt-1"><strong>Business:</strong> {c.impact.business}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Browser({ src, alt, scroll, className, eager }: { src: string; alt: string; scroll?: boolean; className?: string; eager?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-[8px] border border-black/15 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]", className)}>
      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-[#ecebe6] px-3"><i className="size-2.5 rounded-full bg-black/15" /><i className="size-2.5 rounded-full bg-black/15" /><i className="size-2.5 rounded-full bg-black/15" /></div>
      <div className={cn(scroll && "cs-scroll max-h-[34rem] overflow-y-auto")} tabIndex={scroll ? 0 : undefined} role={scroll ? "region" : undefined} aria-label={scroll ? `${alt} (scrollable)` : undefined}>
        <img src={src} alt={alt} className="block w-full" loading={eager ? "eager" : "lazy"} />
      </div>
    </div>
  );
}

export function Phone({ src, alt, scroll, className, eager }: { src: string; alt: string; scroll?: boolean; className?: string; eager?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-[28px] border-[7px] border-[#1a1b1f] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.55)]", className)}>
      <div className={cn(scroll ? "cs-scroll max-h-[36rem] overflow-y-auto" : "")} tabIndex={scroll ? 0 : undefined} role={scroll ? "region" : undefined} aria-label={scroll ? `${alt} (scrollable)` : undefined}>
        <img src={src} alt={alt} className="block w-full" loading={eager ? "eager" : "lazy"} />
      </div>
    </div>
  );
}

export function Video({ name, title, caption, mobile }: { name: string; title: string; caption: string; mobile?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <figure>
      <div className={cn("overflow-hidden border border-black/15 bg-black shadow-[0_24px_50px_-28px_rgba(0,0,0,.5)]", mobile ? "mx-auto max-w-[17rem] rounded-[24px] border-[6px] border-[#1a1b1f]" : "rounded-[8px]")}>
        <video src={`/case-study/video/${name}.mp4`} poster={`/case-study/video/${name}.jpg`} muted loop playsInline controls autoPlay={!reduce} preload="none" className="block w-full" aria-label={`Screen recording: ${title}`} />
      </div>
      <figcaption className="mt-4">
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-[0.9375rem] leading-6 opacity-75">{caption}</p>
      </figcaption>
    </figure>
  );
}
