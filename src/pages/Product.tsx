import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MessageSquare, Ruler, Camera, Bell, ChevronLeft, ChevronRight } from "lucide-react";
import { getProduct, img, products, usd, type Product as P } from "../data/products";
import { site } from "../data/site";
import { Breadcrumbs, Accordion } from "../components/ui/Disclosure";
import { Badge, ConditionMeter, Alert } from "../components/ui/Feedback";
import { Button, ButtonLink } from "../components/ui/Button";
import { Modal, useToast } from "../components/ui/Overlay";
import { TextArea, TextField } from "../components/ui/Field";
import { ProductCard, SaveButton } from "../components/business/ProductCard";
import { useMeta } from "../hooks/useMeta";
import { cn } from "../lib/cn";
import NotFound from "./NotFound";

function Gallery({ p }: { p: P }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const n = p.images.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  return (
    <div>
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-concrete-100"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${p.brand} ${p.name} photos`}
        tabIndex={n > 1 ? 0 : -1}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={i}
            src={img(p.images[i])}
            alt={`${p.brand} ${p.name} — photo ${i + 1} of ${n}`}
            width={772}
            height={579}
            fetchPriority={i === 0 ? "high" : "auto"}
            initial={reduce || i === 0 ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn("absolute inset-0 size-full object-cover", p.status === "sold" && "grayscale")}
          />
        </AnimatePresence>
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-paper/95 shadow-card transition-opacity hover:bg-paper sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"><ChevronLeft className="size-5" /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-paper/95 shadow-card transition-opacity hover:bg-paper sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"><ChevronRight className="size-5" /></button>
            <p className="tabular absolute bottom-3 right-3 rounded-xs bg-ink/80 px-2 py-0.5 text-xs font-semibold text-paper" aria-live="polite">{i + 1} / {n}</p>
          </>
        )}
      </div>
      {n > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {p.images.map((k, j) => (
            <li key={k}>
              <button onClick={() => setI(j)} aria-label={`Show photo ${j + 1}`} aria-current={i === j} className={cn("block aspect-[4/3] w-full overflow-hidden rounded-xs border-2 transition-colors", i === j ? "border-ink" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={img(k, "sm")} alt="" className="size-full object-cover" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 flex items-center gap-2 text-xs text-muted"><Camera aria-hidden className="size-3.5" /> Photographed as-is in the warehouse. Weight plates and accessories shown are not included unless stated.</p>
    </div>
  );
}

function AskModal({ p, open, onClose }: { p: P; open: boolean; onClose: () => void }) {
  const toast = useToast();
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!String(f.get("name")).trim()) er.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) er.email = "Enter a valid email, like you@example.com";
    setErrors(er);
    if (Object.keys(er).length) return;
    setSending(true);
    setTimeout(() => { setSending(false); onClose(); toast({ tone: "success", title: "Question sent (demo)", body: "Nothing was sent to the business." }); }, 900);
  };
  return (
    <Modal open={open} onClose={onClose} title="Ask about this machine" description={`${p.brand} ${p.name} · ${usd(p.price)}`}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button form="ask-form" type="submit" loading={sending}>Send question</Button></>}>
      <form id="ask-form" noValidate onSubmit={submit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label="Name" autoComplete="name" error={errors.name} />
          <TextField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
        </div>
        <TextField name="phone" type="tel" label="Phone" optional autoComplete="tel" />
        <TextArea name="message" label="Your question" optional defaultValue={`Hi, I'm interested in the ${p.brand} ${p.name}. Could you tell me `} />
        <p className="text-xs text-muted">Prefer to talk? Call {site.phone}. This is a demonstration form — nothing is sent.</p>
      </form>
    </Modal>
  );
}

export default function Product() {
  const { slug } = useParams();
  const p = getProduct(slug ?? "");
  const navigate = useNavigate();
  const [opt, setOpt] = useState(p?.fulfilment[0]?.id ?? "");
  const [card, setCard] = useState(true);
  const [ask, setAsk] = useState(false);
  useMeta(p ? `${p.brand} ${p.name} — ${usd(p.price)} — Surplus Gym & Fitness` : "Not found");
  if (!p) return <NotFound />;

  const sold = p.status === "sold";
  const o = p.fulfilment.find((x) => x.id === opt);
  const deposit = o?.kind === "deposit";
  const subtotal = deposit ? p.price + (o?.surcharge ?? 0) : p.price + (o?.surcharge ?? 0);
  const fee = card ? Math.round(subtotal * p.cardFeePct) / 100 : 0;
  const total = subtotal + fee;
  const related = products.filter((x) => x.slug !== p.slug && x.status === "available" && (x.brand === p.brand || x.category === p.category)).slice(0, 4);

  return (
    <>
      <div className="container-page py-6 md:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs items={[{ label: "Shop equipment", to: "/equipment" }, { label: p.brand, to: `/equipment?brand=${encodeURIComponent(p.brand)}` }, { label: p.name }]} />
          <button onClick={() => (window.history.length > 2 ? navigate(-1) : navigate("/equipment"))} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline"><ChevronLeft aria-hidden className="size-4" /> Back to results</button>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start"><Gallery p={p} /></div>

          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-muted">{p.brand}{p.loading ? ` · ${p.loading}` : ""}</p>
                <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">{p.name}</h1>
              </div>
              {!sold && <SaveButton product={p} variant="inline" />}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className={cn("tabular text-4xl font-bold", sold ? "text-muted line-through" : "text-signal")}>{usd(p.price)}</p>
              {p.wasPrice && !sold && <p className="tabular text-muted"><span className="sr-only">Previously </span><s>{usd(p.wasPrice)}</s> · <span className="font-semibold text-fg">save {usd(p.wasPrice - p.price)}</span></p>}
              {sold ? <Badge tone="dark">Sold</Badge> : <Badge tone="success">Available</Badge>}
            </div>

            {p.condition && (
              <div className="mt-6 rounded-sm border border-line bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold">Condition</h2>
                  <a href="#condition-explained" className="inline-block py-1 text-xs font-semibold text-muted underline underline-offset-2 hover:text-fg">How we rate</a>
                </div>
                <ConditionMeter {...p.condition} />
              </div>
            )}

            {sold ? (
              <div className="mt-6 space-y-4">
                <Alert tone="info" title="This machine has been sold">Want to hear when a similar one arrives? Add it to your request list.</Alert>
                <ButtonLink to={`/wish-list?tab=request&item=${encodeURIComponent(`${p.brand} ${p.name}`)}`} leadingIcon={<Bell className="size-4" />}>Get alerted for similar</ButtonLink>
              </div>
            ) : (
              <form className="mt-6" onSubmit={(e) => { e.preventDefault(); navigate(`/checkout/${p.slug}?f=${opt}&card=${card ? 1 : 0}`); }}>
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">Pickup or delivery</legend>
                  <div className="grid gap-2">
                    {p.fulfilment.map((f) => {
                      const on = f.id === opt;
                      return (
                        <label key={f.id} className={cn("flex min-h-13 cursor-pointer items-center justify-between gap-3 rounded-sm border px-4 py-3 transition-[border-color,background-color,box-shadow] duration-150", on ? "border-ink bg-white shadow-[inset_0_0_0_1px_var(--color-ink)]" : "border-line-strong hover:border-iron-600")}>
                          <span className="flex items-center gap-3">
                            <input type="radio" name="fulfilment" value={f.id} checked={on} onChange={() => setOpt(f.id)} className="size-4.5 accent-signal" />
                            <span className="text-sm font-medium">{f.label}</span>
                          </span>
                          <span className="tabular text-sm text-muted">
                            {f.kind === "deposit" ? `${usd(p.price + f.surcharge)} today` : f.id === "quote" ? "Quote" : f.surcharge ? `+ ${usd(f.surcharge)}` : "Included"}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <dl className="tabular mt-5 space-y-2 border-t border-line pt-4 text-sm">
                  <div className="flex justify-between"><dt className="text-muted">Item</dt><dd>{usd(p.price)}</dd></div>
                  {o && o.kind === "delivery" && o.surcharge > 0 && <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>+ {usd(o.surcharge)}</dd></div>}
                  {deposit && <div className="flex justify-between"><dt className="text-muted">Balance due at collection</dt><dd>{usd(-o!.surcharge)}</dd></div>}
                  <div className="flex items-center justify-between">
                    <dt>
                      <label className="flex min-h-9 cursor-pointer items-center gap-2 text-muted">
                        <input type="checkbox" checked={card} onChange={(e) => setCard(e.target.checked)} className="size-4 accent-signal" />
                        Paying by card ({p.cardFeePct}% surcharge)
                      </label>
                    </dt>
                    <dd>{card ? `+ ${usd(fee)}` : "—"}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3 text-base">
                    <dt className="font-semibold">{deposit ? "Due today" : "Total"}</dt>
                    <dd className="text-2xl font-bold" aria-live="polite">{usd(total)}</dd>
                  </div>
                  {o?.id === "quote" && <p className="text-xs text-muted">Delivery for this item is quoted on request — we'll contact you before charging anything extra.</p>}
                </dl>

                <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <Button type="submit" size="lg" trailingIcon={<ArrowRight className="size-5" />}>Buy now</Button>
                  <Button type="button" size="lg" variant="outline" leadingIcon={<MessageSquare className="size-4" />} onClick={() => setAsk(true)}>Ask about this machine</Button>
                </div>
                <p className="mt-3 text-xs text-muted">Used equipment is sold as-is — no returns. <Link to="/policies" className="underline underline-offset-2">Buying policies</Link></p>
              </form>
            )}

            <div className="mt-10 grid gap-8">
              <section>
                <h2 className="text-lg font-semibold">Highlights</h2>
                <ul className="mt-3 space-y-2">
                  {p.highlights.map((h) => <li key={h} className="flex gap-3 text-[0.9375rem] leading-6"><span aria-hidden className="mt-2.5 h-0.5 w-3 shrink-0 bg-signal" />{h}</li>)}
                </ul>
              </section>
              <section>
                <h2 className="text-lg font-semibold">Specifications</h2>
                <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
                  <div className="grid grid-cols-[9rem_1fr] py-2.5"><dt className="text-muted">Brand</dt><dd className="font-medium">{p.brand}</dd></div>
                  {p.loading && <div className="grid grid-cols-[9rem_1fr] py-2.5"><dt className="text-muted">Resistance</dt><dd className="font-medium">{p.loading}</dd></div>}
                  {p.dimensions && <div className="grid grid-cols-[9rem_1fr] py-2.5"><dt className="text-muted">Dimensions</dt><dd className="tabular font-medium">{p.dimensions}</dd></div>}
                  {p.weight && <div className="grid grid-cols-[9rem_1fr] py-2.5"><dt className="text-muted">Weight</dt><dd className="tabular font-medium">{p.weight}</dd></div>}
                </dl>
                {!p.dimensions && !sold && (
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Ruler aria-hidden className="size-4" /> Need measurements? <button onClick={() => setAsk(true)} className="font-semibold text-fg underline underline-offset-2">Ask us</button> and we'll measure it.</p>
                )}
                {p.note && <p className="mt-3 text-xs text-muted">Note: {p.note}</p>}
              </section>
              <section id="condition-explained">
                <h2 className="text-lg font-semibold">Buying details</h2>
                <Accordion className="mt-2" items={[
                  { id: "cond", title: "How condition is rated", content: <>Each machine gets two scores out of 10. <strong className="text-fg">Functional</strong> describes how it works — 10/10 means it operates as intended. <strong className="text-fg">Cosmetic</strong> describes appearance: scuffs, worn upholstery, chipped paint. Photos show the actual machine.</> },
                  { id: "del", title: "Pickup & delivery", content: <>Choose local pickup or a curbside delivery tier above — the surcharge is shown before you pay. Pickup is by appointment, Sunday to Friday, 11am–7pm.</> },
                  { id: "dep", title: "Deposits", content: site.policies.deposits },
                  { id: "ret", title: "Returns", content: site.policies.returns },
                  { id: "fee", title: "Card surcharge", content: `This item carries a ${p.cardFeePct}% surcharge when paid by credit or debit card.` },
                ]} />
              </section>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="rel-h" className="border-t border-line bg-concrete-50">
          <div className="container-page py-14">
            <h2 id="rel-h" className="display text-3xl md:text-4xl">You might also like</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <li key={r.slug}><ProductCard product={r} /></li>)}
            </ul>
          </div>
        </section>
      )}
      <AskModal p={p} open={ask} onClose={() => setAsk(false)} />
    </>
  );
}
