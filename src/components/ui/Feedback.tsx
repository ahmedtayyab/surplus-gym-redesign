import type { ReactNode } from "react";
import { CircleCheck, Info, TriangleAlert, CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";

/* ── Badge ─────────────────────────────────────────── */
export type BadgeTone = "neutral" | "dark" | "signal" | "success" | "warning" | "danger" | "info";
const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-concrete-100 text-iron-700",
  dark: "bg-ink text-paper",
  signal: "bg-signal text-white",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
};
export function Badge({ tone = "neutral", children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-xs px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.06em]", badgeTones[tone], className)}>
      {children}
    </span>
  );
}

/* ── Alert / inline notification ───────────────────── */
export type AlertTone = "info" | "success" | "warning" | "error";
const alertMap = {
  info: { cls: "border-info/30 bg-info-soft text-info", Icon: Info },
  success: { cls: "border-success/30 bg-success-soft text-success", Icon: CircleCheck },
  warning: { cls: "border-warning/30 bg-warning-soft text-warning", Icon: TriangleAlert },
  error: { cls: "border-danger/30 bg-danger-soft text-danger", Icon: CircleAlert },
};
export function Alert({ tone = "info", title, children, className }: { tone?: AlertTone; title?: string; children?: ReactNode; className?: string }) {
  const { cls, Icon } = alertMap[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("flex gap-3 rounded-sm border px-4 py-3", cls, className)}>
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="text-sm leading-6">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="text-fg/85">{children}</div>}
      </div>
    </div>
  );
}

/* ── Empty state ───────────────────────────────────── */
export function EmptyState({ icon, title, children, action, level = 2 }: { icon?: ReactNode; title: string; children?: ReactNode; action?: ReactNode; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-col items-center rounded-md border border-dashed border-line-strong bg-concrete-50 px-6 py-14 text-center">
      {icon && <div className="mb-4 grid size-12 place-items-center rounded-full bg-paper text-iron-600 shadow-card">{icon}</div>}
      <H className="text-lg font-semibold">{title}</H>
      {children && <div className="mt-2 max-w-md text-sm text-muted">{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ── Skeleton (loading) ────────────────────────────── */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-xs bg-concrete-100", className)} />;
}

/* ── Condition meter: the business's own two scores ── */
export function ConditionMeter({ functional, cosmetic, compact }: { functional: number; cosmetic: number; compact?: boolean }) {
  const rows = [
    { label: "Functional", value: functional },
    { label: "Cosmetic", value: cosmetic },
  ];
  return (
    <dl className={cn("grid gap-2", compact ? "text-xs" : "text-sm")}>
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3">
          <dt className="text-muted">{r.label}</dt>
          <dd className="flex gap-[3px]" aria-hidden>
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={cn("h-2 flex-1 rounded-[1px]", i < r.value ? "bg-ink" : "bg-concrete-200")} />
            ))}
          </dd>
          <dd className="tabular font-semibold">
            {r.value}<span className="text-muted">/10</span>
            <span className="sr-only"> {r.label.toLowerCase()} condition</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
