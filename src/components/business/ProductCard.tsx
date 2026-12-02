import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { img, usd, type Product } from "../../data/products";
import { useSaved } from "../../hooks/useSaved";
import { useToast } from "../ui/Overlay";
import { Badge } from "../ui/Feedback";
import { cn } from "../../lib/cn";

export function SaveButton({ product, variant = "overlay" }: { product: Product; variant?: "overlay" | "inline" }) {
  const { isSaved, toggle } = useSaved();
  const toast = useToast();
  const on = isSaved(product.slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${product.brand} ${product.name} from wish list` : `Save ${product.brand} ${product.name} to wish list`}
      onClick={(e) => {
        e.preventDefault();
        const added = toggle(product.slug);
        toast({ tone: "success", title: added ? "Saved to your wish list" : "Removed from your wish list", body: `${product.brand} ${product.name}` });
      }}
      className={cn(
        "relative z-10 grid place-items-center rounded-sm transition-[background-color,transform] duration-150 active:scale-90",
        variant === "overlay" ? "size-11 bg-paper/95 text-ink shadow-card hover:bg-paper" : "size-13 border border-line-strong hover:border-ink",
      )}
    >
      <motion.span key={String(on)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>
        <Heart aria-hidden className={cn("size-5", on && "fill-signal text-signal")} />
      </motion.span>
    </button>
  );
}

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const sold = product.status === "sold";
  const saving = product.wasPrice ? product.wasPrice - product.price : 0;
  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-raised", sold && "opacity-75")}>
      <div className="relative aspect-[4/3] overflow-hidden bg-concrete-100">
        <img
          src={img(product.images[0], "sm")}
          alt=""
          width={480}
          height={360}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]", sold && "grayscale")}
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {sold ? <Badge tone="dark">Sold</Badge> : product.loading ? <Badge tone="neutral" className="bg-paper/95">{product.loading}</Badge> : null}
        </div>
        {!sold && <div className="absolute right-3 top-3"><SaveButton product={product} /></div>}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="eyebrow text-muted">{product.brand}</p>
          <h3 className="mt-1 text-base font-semibold leading-snug">
            <Link to={`/equipment/${product.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[a:focus-visible]:ring-0">
              {product.name}
            </Link>
          </h3>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
          <div>
            <p className={cn("tabular text-xl font-bold", sold ? "text-muted line-through" : "text-ink")}>{usd(product.price)}</p>
            {product.wasPrice && !sold && (
              <p className="tabular text-xs text-muted">
                <span className="sr-only">Previously </span><s>{usd(product.wasPrice)}</s> · save {usd(saving)}
              </p>
            )}
          </div>
          {product.condition && (
            <p className="tabular text-right text-xs leading-4 text-muted">
              Condition<br /><span className="font-semibold text-fg">{product.condition.functional}/10 · {product.condition.cosmetic}/10</span>
            </p>
          )}
        </div>
      </div>
      {/* focus ring for the stretched link */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-sm ring-signal ring-offset-2 group-has-[a:focus-visible]:ring-3" />
    </article>
  );
}
