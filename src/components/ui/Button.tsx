import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Button hierarchy
 *  primary    — the one main action in a context (Buy now, Shop equipment, Submit)
 *  secondary  — supporting action with lower emphasis (Ask about this machine)
 *  tertiary   — contextual / inline actions, text-link style (View details, Clear filters)
 *  outline    — neutral bordered action on light or dark surfaces (Load more)
 *  destructive— removes something (Remove from wish list)
 *  ghost      — icon-only / toolbar actions (Save ♥, Close)
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "outline" | "destructive" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon";
export type ButtonTone = "light" | "dark";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-sans font-semibold " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-150 ease-out " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 text-sm rounded-sm",
  md: "min-h-11 px-5 text-[0.9375rem] rounded-sm",
  lg: "min-h-13 px-7 text-base rounded-sm",
  icon: "size-11 rounded-sm",
};

function variantClass(v: ButtonVariant, tone: ButtonTone) {
  const dark = tone === "dark";
  switch (v) {
    case "primary":
      return "bg-signal text-white hover:bg-signal-hover shadow-[inset_0_-2px_0_rgb(0_0_0/0.18)]";
    case "secondary":
      return dark
        ? "bg-paper text-ink hover:bg-concrete-100"
        : "bg-ink text-paper hover:bg-iron-700";
    case "outline":
      return dark
        ? "border border-iron-600 text-paper hover:border-paper hover:bg-white/5"
        : "border border-line-strong text-ink bg-transparent hover:border-ink hover:bg-concrete-50";
    case "tertiary":
      return cn(
        "px-0! min-h-6! underline decoration-1 underline-offset-[5px] hover:decoration-2",
        dark ? "text-paper" : "text-ink",
      );
    case "destructive":
      return "border border-danger/30 bg-danger-soft text-danger hover:bg-danger hover:text-white";
    case "ghost":
      return dark ? "text-paper hover:bg-white/10" : "text-ink hover:bg-concrete-100";
  }
}

function Inner({ leadingIcon, trailingIcon, loading, children }: BaseProps & { children?: ReactNode }) {
  return (
    <>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : leadingIcon}
      {children}
      {trailingIcon && (
        <span aria-hidden className="transition-transform duration-150 group-hover/btn:translate-x-0.5">
          {trailingIcon}
        </span>
      )}
    </>
  );
}

export type ButtonProps = BaseProps & ComponentPropsWithoutRef<"button">;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", tone = "light", leadingIcon, trailingIcon, loading, fullWidth, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(base, sizes[size], variantClass(variant, tone), fullWidth && "w-full", className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      <Inner leadingIcon={leadingIcon} trailingIcon={trailingIcon} loading={loading}>
        {children}
      </Inner>
    </button>
  );
});

export type ButtonLinkProps = BaseProps & LinkProps;

export function ButtonLink({ variant = "primary", size = "md", tone = "light", leadingIcon, trailingIcon, fullWidth, className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={cn(base, sizes[size], variantClass(variant, tone), fullWidth && "w-full", className)} {...rest}>
      <Inner leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </Inner>
    </Link>
  );
}
