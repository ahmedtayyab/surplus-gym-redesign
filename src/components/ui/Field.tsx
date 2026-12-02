import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { ChevronDown, CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";

interface FieldShellProps {
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  id: string;
  children: ReactNode;
  hideLabel?: boolean;
}

export function FieldShell({ label, hint, error, optional, id, children, hideLabel }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={cn("flex items-baseline justify-between gap-2 text-sm font-semibold text-fg", hideLabel && "sr-only")}>
        <span>{label}</span>
        {optional && <span className="text-xs font-medium text-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-medium text-danger" role="alert">
          <CircleAlert aria-hidden className="size-4 shrink-0" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const control =
  "w-full min-h-11 rounded-sm border bg-white px-3.5 text-base text-fg placeholder:text-muted/80 " +
  "transition-[border-color,box-shadow] duration-150 " +
  "hover:border-iron-600 focus:border-ink focus:outline-none focus:ring-3 focus:ring-signal/25 " +
  "disabled:bg-concrete-50 disabled:text-muted";

const describedBy = (id: string, error?: string, hint?: ReactNode) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

type Common = { label: string; hint?: ReactNode; error?: string; optional?: boolean; hideLabel?: boolean };

export const TextField = forwardRef<HTMLInputElement, Common & ComponentPropsWithoutRef<"input"> & { leading?: ReactNode }>(
  function TextField({ label, hint, error, optional, hideLabel, leading, className, id: idProp, ...rest }, ref) {
    const auto = useId();
    const id = idProp ?? auto;
    return (
      <FieldShell label={label} hint={hint} error={error} optional={optional} id={id} hideLabel={hideLabel}>
        <div className="relative">
          {leading && <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">{leading}</span>}
          <input
            ref={ref}
            id={id}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy(id, error, hint)}
            required={!optional}
            className={cn(control, error ? "border-danger" : "border-line-strong", leading ? "pl-10" : "", className)}
            {...rest}
          />
        </div>
      </FieldShell>
    );
  },
);

export const TextArea = forwardRef<HTMLTextAreaElement, Common & ComponentPropsWithoutRef<"textarea">>(function TextArea(
  { label, hint, error, optional, hideLabel, className, id: idProp, rows = 4, ...rest },
  ref,
) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional} id={id} hideLabel={hideLabel}>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, error, hint)}
        required={!optional}
        className={cn(control, "py-2.5 leading-relaxed", error ? "border-danger" : "border-line-strong", className)}
        {...rest}
      />
    </FieldShell>
  );
});

export const Select = forwardRef<HTMLSelectElement, Common & ComponentPropsWithoutRef<"select">>(function Select(
  { label, hint, error, optional, hideLabel, className, id: idProp, children, ...rest },
  ref,
) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional} id={id} hideLabel={hideLabel}>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, "appearance-none pr-10", error ? "border-danger" : "border-line-strong", className)}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </FieldShell>
  );
});

export function Checkbox({ label, description, className, ...rest }: { label: ReactNode; description?: ReactNode } & ComponentPropsWithoutRef<"input">) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn("flex min-h-11 cursor-pointer items-start gap-3 py-1.5", className)}>
      <input id={id} type="checkbox" className="mt-0.5 size-5 shrink-0 cursor-pointer accent-signal" {...rest} />
      <span className="text-sm leading-5">
        <span className="font-medium text-fg">{label}</span>
        {description && <span className="block text-muted">{description}</span>}
      </span>
    </label>
  );
}
