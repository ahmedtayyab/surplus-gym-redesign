import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Check, CircleCheck, Lock, Phone } from "lucide-react";
import { getProduct, img, usd } from "../data/products";
import { site } from "../data/site";
import { Breadcrumbs } from "../components/ui/Disclosure";
import { Alert } from "../components/ui/Feedback";
import { Button, ButtonLink } from "../components/ui/Button";
import { Checkbox, TextField } from "../components/ui/Field";
import { useMeta } from "../hooks/useMeta";
import { cn } from "../lib/cn";
import NotFound from "./NotFound";

const steps = ["Your details", "Review & pay"];

export default function Checkout() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const p = getProduct(slug ?? "");
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [data, setData] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);
  const [agree, setAgree] = useState(false);
  const [agreeErr, setAgreeErr] = useState(false);
  useMeta("Checkout (demo) — Surplus Gym & Fitness");
  if (!p || p.status === "sold") return <NotFound />;

  const o = p.fulfilment.find((f) => f.id === params.get("f")) ?? p.fulfilment[0];
  const card = params.get("card") !== "0";
  const isDelivery = o.kind === "delivery" || o.kind === "installed";
  const subtotal = p.price + (o.kind === "deposit" ? o.surcharge : o.surcharge);
  const fee = card ? Math.round(subtotal * p.cardFeePct) / 100 : 0;
  const total = subtotal + fee;

  const validate = (f: FormData) => {
    const er: Record<string, string> = {};
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (!v("name")) er.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er.email = "Enter a valid email, like you@example.com";
    if (v("phone").replace(/\D/g, "").length < 10) er.phone = "Enter a 10-digit phone number so we can schedule " + (isDelivery ? "delivery" : "pickup");
    if (isDelivery) {
      if (!v("street")) er.street = "Enter the delivery street address";
      if (!v("city")) er.city = "Enter a city";
      if (!/^\d{5}$/.test(v("zip"))) er.zip = "Enter a 5-digit ZIP code";
    }
    return er;
  };

  const next = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er = validate(f);
    setErrors(er);
    if (Object.keys(er).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`);
      first?.focus();
      return;
    }
    setData(Object.fromEntries([...f.entries()].map(([k, v]) => [k, String(v)])));
    setStep(1);
    window.scrollTo({ top: 0 });
  };

  const pay = () => {
    if (!agree) { setAgreeErr(true); return; }
    setPaying(true);
    setTimeout(() => navigate(`/order-confirmed`, { state: { name: data.name, email: data.email, product: `${p.brand} ${p.name}`, slug: p.slug, option: o.label, total, delivery: isDelivery } }), 1100);
  };

  return (
    <div className="container-page py-8 md:py-10">
      <Breadcrumbs items={[{ label: "Shop equipment", to: "/equipment" }, { label: p.name, to: `/equipment/${p.slug}` }, { label: "Checkout" }]} />
      <h1 className="display mt-4 text-4xl md:text-5xl">Checkout</h1>

      <ol className="mt-6 flex items-center gap-3 text-sm" aria-label="Checkout progress">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3" aria-current={i === step ? "step" : undefined}>
            <span className={cn("grid size-7 place-items-center rounded-full text-xs font-bold", i < step ? "bg-success text-white" : i === step ? "bg-ink text-paper" : "bg-concrete-100 text-muted")}>
              {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn(i === step ? "font-semibold" : "text-muted")}>{s}</span>
            {i < steps.length - 1 && <span aria-hidden className="h-px w-8 bg-line-strong" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_24rem]">
        <div>
          <Alert tone="warning" title="Demonstration checkout" className="mb-6">No payment is taken and nothing is sent to Surplus Gym &amp; Fitness. On the live site, payment is handled by PayPal.</Alert>

          {step === 0 ? (
            <form noValidate onSubmit={next} className="grid gap-5" aria-label="Your details">
              <TextField name="name" label="Full name" autoComplete="name" defaultValue={data.name} error={errors.name} />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={data.email} error={errors.email} hint="For your receipt" />
                <TextField name="phone" type="tel" label="Phone" autoComplete="tel" defaultValue={data.phone} error={errors.phone} hint={`So we can schedule ${isDelivery ? "delivery" : "pickup"}`} />
              </div>
              {isDelivery && (
                <fieldset className="grid gap-5 border-t border-line pt-5">
                  <legend className="mb-1 text-lg font-semibold">Delivery address</legend>
                  <TextField name="street" label="Street address" autoComplete="street-address" defaultValue={data.street} error={errors.street} />
                  <div className="grid gap-5 sm:grid-cols-[1fr_8rem_9rem]">
                    <TextField name="city" label="City" autoComplete="address-level2" defaultValue={data.city} error={errors.city} />
                    <TextField name="state" label="State" autoComplete="address-level1" defaultValue={data.state ?? "MI"} optional />
                    <TextField name="zip" label="ZIP" inputMode="numeric" autoComplete="postal-code" defaultValue={data.zip} error={errors.zip} />
                  </div>
                  <p className="text-sm text-muted">Curbside delivery: the machine is delivered to the curb. Plan for help moving it inside.</p>
                </fieldset>
              )}
              <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
                <Button type="submit" size="lg">Continue to review</Button>
                <ButtonLink to={`/equipment/${p.slug}`} variant="tertiary">Change pickup or delivery</ButtonLink>
              </div>
            </form>
          ) : (
            <div className="grid gap-6">
              <section className="rounded-sm border border-line bg-white p-5">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-semibold">Contact</h2>
                  <Button variant="tertiary" size="sm" onClick={() => setStep(0)}>Edit</Button>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{data.name}<br />{data.email} · {data.phone}</p>
                {isDelivery && <p className="mt-3 text-sm leading-6 text-muted"><span className="font-semibold text-fg">Deliver to</span><br />{data.street}, {data.city} {data.state} {data.zip}</p>}
              </section>
              <div>
                <Checkbox checked={agree} onChange={(e) => { setAgree(e.target.checked); setAgreeErr(false); }} aria-invalid={agreeErr || undefined} aria-describedby={agreeErr ? "agree-err" : undefined} label="I understand used equipment is sold as-is and can't be returned." description={o.kind === "deposit" ? site.policies.deposits : undefined} />
                {agreeErr && <p id="agree-err" role="alert" className="mt-1 text-sm font-medium text-danger">Please confirm you've read the returns policy.</p>}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" onClick={pay} loading={paying} leadingIcon={!paying && <Lock className="size-4" />}>{paying ? "Processing…" : `Pay ${usd(total)} (demo)`}</Button>
                <Button variant="tertiary" onClick={() => setStep(0)}>Back</Button>
              </div>
            </div>
          )}
        </div>

        <aside aria-labelledby="sum-h" className="h-fit rounded-sm border border-line bg-white p-5 lg:sticky lg:top-28">
          <h2 id="sum-h" className="font-semibold">Order summary</h2>
          <div className="mt-4 flex gap-4">
            <img src={img(p.images[0], "sm")} alt="" className="size-20 shrink-0 rounded-xs object-cover" />
            <div className="text-sm">
              <p className="font-semibold">{p.brand} {p.name}</p>
              <p className="mt-1 text-muted">{o.label}</p>
            </div>
          </div>
          <dl className="tabular mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Item</dt><dd>{usd(p.price)}</dd></div>
            {o.kind === "delivery" && o.surcharge > 0 && <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>{usd(o.surcharge)}</dd></div>}
            {o.kind === "deposit" && <div className="flex justify-between"><dt className="text-muted">Balance at collection</dt><dd>−{usd(-o.surcharge)}</dd></div>}
            {card && <div className="flex justify-between"><dt className="text-muted">Card surcharge ({p.cardFeePct}%)</dt><dd>{usd(fee)}</dd></div>}
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold"><dt>{o.kind === "deposit" ? "Due today" : "Total"}</dt><dd>{usd(total)}</dd></div>
          </dl>
          <p className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-sm text-muted"><Phone aria-hidden className="size-4" /> Questions? <a href={site.phoneHref} className="font-semibold text-fg hover:underline">{site.phone}</a></p>
        </aside>
      </div>
    </div>
  );
}

export function OrderConfirmed() {
  const { state } = useLocation() as { state?: { name: string; email: string; product: string; slug: string; option: string; total: number; delivery: boolean } };
  const reduce = useReducedMotion();
  useMeta("Order confirmed (demo) — Surplus Gym & Fitness");
  const ref = "SGF-" + (state ? String(Math.abs(state.total * 7919) % 100000).padStart(5, "0") : "00000");
  return (
    <div className="container-page max-w-2xl py-16 text-center md:py-24">
      <motion.div initial={reduce ? false : { scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="mx-auto grid size-16 place-items-center rounded-full bg-success text-white">
        <CircleCheck className="size-9" aria-hidden />
      </motion.div>
      <h1 className="display mt-6 text-4xl md:text-5xl">Order received</h1>
      <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-muted">Demonstration only — no payment taken</p>
      {state ? (
        <>
          <p className="mt-6 text-lg leading-8 text-muted">Thanks, {state.name.split(" ")[0]}. Your <strong className="text-fg">{state.product}</strong> is reserved. We'll contact you to schedule {state.delivery ? "curbside delivery" : "pickup"}.</p>
          <dl className="tabular mx-auto mt-8 grid max-w-sm gap-2 rounded-sm border border-line bg-white p-5 text-left text-sm">
            <div className="flex justify-between"><dt className="text-muted">Reference</dt><dd className="font-semibold">{ref}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Fulfilment</dt><dd className="text-right">{state.option}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Paid</dt><dd className="font-semibold">{usd(state.total)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Receipt to</dt><dd className="text-right">{state.email}</dd></div>
          </dl>
        </>
      ) : (
        <p className="mt-6 text-muted">There's no order in this session. <Link to="/equipment" className="link">Browse equipment</Link></p>
      )}
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink to="/equipment">Keep shopping</ButtonLink>
        <ButtonLink to="/contact" variant="outline">Visit the warehouse</ButtonLink>
      </div>
    </div>
  );
}
