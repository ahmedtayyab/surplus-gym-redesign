import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Heart, Trash2, Bell, CircleCheck } from "lucide-react";
import { getProduct, img, usd } from "../data/products";
import { Tabs, Breadcrumbs } from "../components/ui/Disclosure";
import { Button, ButtonLink } from "../components/ui/Button";
import { EmptyState, Alert, Badge } from "../components/ui/Feedback";
import { TextArea, TextField, Select } from "../components/ui/Field";
import { useSaved } from "../hooks/useSaved";
import { useToast } from "../components/ui/Overlay";
import { categories } from "../data/products";
import { useMeta } from "../hooks/useMeta";

function Saved() {
  const { saved, remove } = useSaved();
  const toast = useToast();
  const items = saved.map(getProduct).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
  if (!items.length)
    return (
      <EmptyState icon={<Heart className="size-6" />} title="Nothing saved yet" action={<ButtonLink to="/equipment">Browse equipment</ButtonLink>}>
        Tap the heart on any machine to keep it here while you compare.
      </EmptyState>
    );
  const total = items.reduce((a, p) => a + (p.status === "available" ? p.price : 0), 0);
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((p) => (
          <li key={p.slug} className="flex gap-4 py-4">
            <Link to={`/equipment/${p.slug}`} className="shrink-0"><img src={img(p.images[0], "sm")} alt="" className="h-20 w-28 rounded-xs object-cover sm:h-24 sm:w-32" /></Link>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="eyebrow text-muted">{p.brand}</p>
                <Link to={`/equipment/${p.slug}`} className="font-semibold hover:underline">{p.name}</Link>
                {p.status === "sold" && <Badge tone="dark" className="ml-2">Sold</Badge>}
              </div>
              <div className="flex items-center gap-4">
                <p className="tabular text-lg font-bold">{usd(p.price)}</p>
                <Button variant="ghost" size="icon" aria-label={`Remove ${p.brand} ${p.name}`} onClick={() => { remove(p.slug); toast({ tone: "info", title: "Removed from wish list", body: `${p.brand} ${p.name}` }); }}>
                  <Trash2 className="size-4.5" />
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="tabular text-sm text-muted">{items.length} saved · <span className="font-semibold text-fg">{usd(total)}</span> combined (before delivery)</p>
        <ButtonLink to={`/contact?topic=${encodeURIComponent("Saved items: " + items.map((p) => `${p.brand} ${p.name}`).join(", "))}`} variant="secondary">Ask about these items</ButtonLink>
      </div>
      <p className="mt-3 text-xs text-muted">Saved items are stored in this browser only.</p>
    </div>
  );
}

function RequestForm({ prefill }: { prefill?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const er: Record<string, string> = {};
    if (!v("first")) er.first = "Enter your first name";
    if (!v("last")) er.last = "Enter your last name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er.email = "Enter a valid email, like you@example.com";
    if (v("phone").replace(/\D/g, "").length < 10) er.phone = "Enter a 10-digit phone number";
    if (v("items").length < 3) er.items = "Tell us which equipment you're looking for";
    setErrors(er);
    if (Object.keys(er).length) { e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus(); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setDone(v("email")); }, 900);
  };
  if (done)
    return (
      <div className="rounded-sm border border-success/30 bg-success-soft p-6">
        <CircleCheck aria-hidden className="size-8 text-success" />
        <h3 className="mt-3 text-xl font-semibold">Request saved (demo)</h3>
        <p className="mt-2 text-muted">When a match arrives, we'd email <strong className="text-fg">{done}</strong> first. Nothing was sent in this demonstration.</p>
        <Button variant="tertiary" className="mt-4" onClick={() => setDone(null)}>Request another item</Button>
      </div>
    );
  return (
    <form noValidate onSubmit={submit} className="grid max-w-2xl gap-5">
      <p className="text-muted">Looking for something that isn't listed? Tell us what you need. When it comes in, you'll be the first to know.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="first" label="First name" autoComplete="given-name" error={errors.first} />
        <TextField name="last" label="Last name" autoComplete="family-name" error={errors.last} />
        <TextField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
        <TextField name="phone" type="tel" label="Phone" autoComplete="tel" error={errors.phone} />
      </div>
      <Select name="type" label="Equipment type" optional defaultValue="">
        <option value="">Any type</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
      </Select>
      <TextArea name="items" label="What are you looking for?" hint="Brand, model, budget — e.g. “Hammer Strength iso-lateral row, under $1,500”" defaultValue={prefill} error={errors.items} />
      <div><Button type="submit" loading={sending} leadingIcon={!sending && <Bell className="size-4" />}>Notify me</Button></div>
    </form>
  );
}

export default function WishList() {
  const [params] = useSearchParams();
  const { saved } = useSaved();
  useMeta("Wish list — Surplus Gym & Fitness");
  return (
    <div className="container-page py-8 md:py-10">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Wish list" }]} />
      <h1 className="display mt-4 text-4xl md:text-5xl">Wish list</h1>
      <Alert tone="info" className="mt-6 max-w-3xl">Saved items and requests are two separate things: <strong>Saved</strong> keeps machines you're considering; <strong>Request an item</strong> asks us to alert you about stock we don't have yet.</Alert>
      <Tabs
        className="mt-8"
        label="Wish list sections"
        defaultId={params.get("tab") === "request" ? "request" : "saved"}
        items={[
          { id: "saved", label: "Saved equipment", count: saved.length, content: <Saved /> },
          { id: "request", label: "Request an item", content: <RequestForm prefill={params.get("item") ?? undefined} /> },
        ]}
      />
    </div>
  );
}
