import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "../../lib/cn";

/* ── Tabs (WAI-ARIA tabs pattern, arrow-key navigation) ───────── */
export interface TabItem { id: string; label: ReactNode; content: ReactNode; count?: number }
export function Tabs({ items, defaultId, onChange, className, label }: { items: TabItem[]; defaultId?: string; onChange?: (id: string) => void; className?: string; label: string }) {
  const [active, setActive] = useState(defaultId ?? items[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const base = useId();
  const select = (id: string) => { setActive(id); onChange?.(id); refs.current[id]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.id === active);
    if (e.key === "ArrowRight") select(items[(i + 1) % items.length].id);
    else if (e.key === "ArrowLeft") select(items[(i - 1 + items.length) % items.length].id);
    else if (e.key === "Home") select(items[0].id);
    else if (e.key === "End") select(items[items.length - 1].id);
    else return;
    e.preventDefault();
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="relative flex gap-1 border-b border-line">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => { refs.current[t.id] = el; }}
              role="tab"
              id={`${base}-${t.id}-tab`}
              aria-selected={on}
              aria-controls={`${base}-${t.id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(t.id)}
              className={cn("relative min-h-11 px-4 text-sm font-semibold transition-colors duration-150", on ? "text-fg" : "text-muted hover:text-fg")}
            >
              <span className="inline-flex items-center gap-2">
                {t.label}
                {t.count !== undefined && <span className="tabular rounded-xs bg-concrete-100 px-1.5 text-xs text-iron-700">{t.count}</span>}
              </span>
              {on && <motion.span layoutId={`${base}-underline`} className="absolute inset-x-2 -bottom-px h-[3px] bg-signal" transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }} />}
            </button>
          );
        })}
      </div>
      {items.map((t) => (
        <div key={t.id} role="tabpanel" id={`${base}-${t.id}-panel`} aria-labelledby={`${base}-${t.id}-tab`} hidden={t.id !== active} tabIndex={0} className="pt-6 focus-visible:outline-offset-4">
          {t.id === active && t.content}
        </div>
      ))}
    </div>
  );
}

/* ── Accordion ───────────────────────────────────────────────── */
export function Accordion({ items, className, level = 3 }: { items: { id: string; title: ReactNode; content: ReactNode }[]; className?: string; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const base = useId();
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id}>
            <H>
              <button
                aria-expanded={isOpen}
                aria-controls={`${base}-${it.id}`}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-semibold"
              >
                {it.title}
                <Plus aria-hidden className={cn("size-5 shrink-0 transition-transform duration-240", isOpen && "rotate-45")} />
              </button>
            </H>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${it.id}`}
                  role="region"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pr-8 text-sm leading-6 text-muted">{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────── */
export function Breadcrumbs({ items, tone = "light" }: { items: { label: string; to?: string }[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1 text-sm", tone === "dark" ? "text-muted-inverse" : "text-muted")}>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
            {it.to ? (
              <Link to={it.to} className={cn("rounded-xs py-1 hover:underline", tone === "dark" ? "hover:text-paper" : "hover:text-fg")}>{it.label}</Link>
            ) : (
              <span aria-current="page" className={cn("py-1 font-medium", tone === "dark" ? "text-paper" : "text-fg")}>{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ── Pagination ──────────────────────────────────────────────── */
export function Pagination({ page, pages, onPage }: { page: number; pages: number; onPage: (p: number) => void }) {
  if (pages <= 1) return null;
  const btn = "grid min-w-11 h-11 place-items-center rounded-sm px-3 text-sm font-semibold transition-colors duration-150";
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      <button className={cn(btn, "hover:bg-concrete-100 disabled:opacity-40")} disabled={page === 1} onClick={() => onPage(page - 1)} aria-label="Previous page"><ChevronLeft className="size-4" /></button>
      {Array.from({ length: pages }).map((_, i) => (
        <button key={i} className={cn(btn, i + 1 === page ? "bg-ink text-paper" : "hover:bg-concrete-100")} aria-current={i + 1 === page ? "page" : undefined} onClick={() => onPage(i + 1)}>
          <span className="tabular">{i + 1}</span>
        </button>
      ))}
      <button className={cn(btn, "hover:bg-concrete-100 disabled:opacity-40")} disabled={page === pages} onClick={() => onPage(page + 1)} aria-label="Next page"><ChevronRight className="size-4" /></button>
    </nav>
  );
}
