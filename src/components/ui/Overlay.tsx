import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, CircleCheck, Info, CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";

/* ── Focus trap helper ───────────────────────────────────────── */
function useFocusTrap(active: boolean, ref: React.RefObject<HTMLElement | null>, onEscape: () => void) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const q = () => Array.from(el.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'));
    (q()[0] ?? el).focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onEscape(); return; }
      if (e.key !== "Tab") return;
      const f = q(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; prev?.focus?.(); };
  }, [active, ref, onEscape]);
}

/* ── Modal ───────────────────────────────────────────────────── */
export function Modal({ open, onClose, title, description, children, footer, size = "md" }: {
  open: boolean; onClose: () => void; title: string; description?: ReactNode; children?: ReactNode; footer?: ReactNode; size?: "sm" | "md" | "lg";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  useFocusTrap(open, ref, onClose);
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-end sm:place-items-center sm:p-6">
          <motion.div className="absolute inset-0 bg-ink/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-t`}
            aria-describedby={description ? `${id}-d` : undefined}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className={cn("relative max-h-[90dvh] w-full overflow-auto rounded-t-lg bg-paper shadow-overlay sm:rounded-md", { sm: "sm:max-w-md", md: "sm:max-w-xl", lg: "sm:max-w-3xl" }[size])}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
              <div>
                <h2 id={`${id}-t`} className="text-xl font-semibold">{title}</h2>
                {description && <p id={`${id}-d`} className="mt-1 text-sm text-muted">{description}</p>}
              </div>
              <button onClick={onClose} aria-label="Close dialog" className="-mr-2 -mt-1 grid size-11 place-items-center rounded-sm hover:bg-concrete-100"><X className="size-5" /></button>
            </div>
            <div className="px-6 py-5">{children}</div>
            {footer && <div className="flex flex-wrap justify-end gap-3 border-t border-line bg-concrete-50 px-6 py-4">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ── Drawer (mobile nav / filters) ───────────────────────────── */
export function Drawer({ open, onClose, title, children, side = "right", dark }: { open: boolean; onClose: () => void; title: string; children: ReactNode; side?: "left" | "right"; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  useFocusTrap(open, ref, onClose);
  const x = side === "right" ? "100%" : "-100%";
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.div className="absolute inset-0 bg-ink/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-t`}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { x }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x }}
            transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            className={cn("absolute inset-y-0 flex w-[min(24rem,92vw)] flex-col shadow-overlay", side === "right" ? "right-0" : "left-0", dark ? "on-dark bg-ink text-paper" : "bg-paper")}
          >
            <div className={cn("flex h-16 shrink-0 items-center justify-between border-b px-5", dark ? "border-line-inverse" : "border-line")}>
              <h2 id={`${id}-t`} className="text-base font-semibold">{title}</h2>
              <button onClick={onClose} aria-label="Close" className={cn("-mr-2 grid size-11 place-items-center rounded-sm", dark ? "hover:bg-white/10" : "hover:bg-concrete-100")}><X className="size-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ── Toast notifications ─────────────────────────────────────── */
type ToastTone = "success" | "info" | "error";
interface ToastItem { id: number; tone: ToastTone; title: string; body?: string }
const ToastCtx = createContext<(t: Omit<ToastItem, "id">) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((t: Omit<ToastItem, "id">) => {
    const id = Date.now() + Math.random();
    setItems((s) => [...s.slice(-2), { ...t, id }]);
    setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 4200);
  }, []);
  const icons = { success: CircleCheck, info: Info, error: CircleAlert };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div aria-live="polite" aria-atomic="false" className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end">
        <AnimatePresence>
          {items.map((t) => {
            const Icon = icons[t.tone];
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
                transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                role="status"
                className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-sm bg-ink px-4 py-3 text-paper shadow-overlay"
              >
                <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", t.tone === "error" ? "text-signal-on-dark" : t.tone === "success" ? "text-[#7fd1a0]" : "text-paper")} />
                <div className="text-sm">
                  <p className="font-semibold">{t.title}</p>
                  {t.body && <p className="text-muted-inverse">{t.body}</p>}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}
