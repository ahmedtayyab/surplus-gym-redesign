import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ArrowUpRight, CircleCheck, Search } from "lucide-react";
import { site } from "../data/site";
import { Breadcrumbs, Accordion } from "../components/ui/Disclosure";
import { Button, ButtonLink } from "../components/ui/Button";
import { TextArea, TextField } from "../components/ui/Field";
import { useMeta } from "../hooks/useMeta";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}`)}`;

export function Contact() {
  useMeta("Visit & contact — Surplus Gym & Fitness");
  const [params] = useSearchParams();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const er: Record<string, string> = {};
    if (!v("first")) er.first = "Enter your first name";
    if (!v("last")) er.last = "Enter your last name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er.email = "Enter a valid email, like you@example.com";
    if (v("message").length < 5) er.message = "Write a short message";
    setErrors(er);
    if (Object.keys(er).length) { e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus(); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setDone(true); }, 900);
  };
  return (
    <div className="container-page py-8 md:py-10">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Visit & contact" }]} />
      <h1 className="display mt-4 text-4xl md:text-5xl">Visit &amp; contact</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <section aria-labelledby="wh-h" className="space-y-6">
          <div className="on-dark rounded-sm bg-ink p-6 text-paper md:p-8">
            <h2 id="wh-h" className="eyebrow text-muted-inverse">Warehouse</h2>
            <address className="mt-3 text-2xl font-semibold not-italic leading-snug">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</address>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-paper px-5 font-semibold text-ink hover:bg-concrete-100"><MapPin aria-hidden className="size-4" /> Get directions <ArrowUpRight aria-hidden className="size-4" /><span className="sr-only">(opens Google Maps)</span></a>
              <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-iron-600 px-5 font-semibold hover:border-paper"><Phone aria-hidden className="size-4" /> {site.phone}</a>
            </div>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold"><Clock aria-hidden className="size-5" /> Hours</h2>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Warehouse opening hours</caption>
              <tbody className="divide-y divide-line border-y border-line">
                {site.hours.map((h) => (
                  <tr key={h.day}><th scope="row" className="py-3 text-left font-medium">{h.day}</th><td className="py-3 text-right">{h.time}{"note" in h && h.note ? <span className="ml-2 text-muted">· {h.note}</span> : null}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-muted">Visits are by appointment — call or send a message to book a time.</p>
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <a href={`mailto:${site.orderEmail}`} className="flex min-h-16 items-center gap-3 rounded-sm border border-line p-4 hover:border-ink"><Mail aria-hidden className="size-5 shrink-0" /><span><span className="block text-muted">Orders &amp; questions</span><span className="font-semibold">{site.orderEmail}</span></span></a>
            <a href={`mailto:${site.infoEmail}`} className="flex min-h-16 items-center gap-3 rounded-sm border border-line p-4 hover:border-ink"><Mail aria-hidden className="size-5 shrink-0" /><span><span className="block text-muted">Selling equipment</span><span className="font-semibold">{site.infoEmail}</span></span></a>
          </div>
        </section>

        <section aria-labelledby="msg-h">
          <h2 id="msg-h" className="text-2xl font-semibold">Send a message</h2>
          <p className="mt-1 text-muted">Ask about a machine, book a warehouse visit, or request a delivery quote.</p>
          {done ? (
            <div className="mt-6 rounded-sm border border-success/30 bg-success-soft p-6">
              <CircleCheck aria-hidden className="size-8 text-success" />
              <p className="mt-3 text-lg font-semibold">Message ready to send (demo)</p>
              <p className="mt-1 text-muted">Nothing was sent. On the live site this would reach the team at {site.orderEmail}.</p>
              <Button variant="tertiary" className="mt-3" onClick={() => setDone(false)}>Write another message</Button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField name="first" label="First name" autoComplete="given-name" error={errors.first} />
                <TextField name="last" label="Last name" autoComplete="family-name" error={errors.last} />
              </div>
              <TextField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
              <TextField name="phone" type="tel" label="Phone" optional autoComplete="tel" />
              <TextArea name="message" label="Message" rows={5} defaultValue={params.get("topic") ? `${params.get("topic")}\n\n` : ""} error={errors.message} />
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" loading={sending}>Send message</Button>
                <p className="text-xs text-muted">Demonstration form — not sent.</p>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export function Policies() {
  useMeta("Payments & buying policies — Surplus Gym & Fitness");
  return (
    <div className="container-page max-w-3xl py-8 md:py-10">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Payments & policies" }]} />
      <h1 className="display mt-4 text-4xl md:text-5xl">Payments &amp; buying policies</h1>
      <p className="mt-4 text-lg leading-8 text-muted">The short version of what to expect when you buy used equipment from us.</p>
      <dl className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
        {[{ t: "Returns", d: "Not accepted on used equipment" }, { t: "Card surcharge", d: "Usually 4%, shown per item" }, { t: "Deposit holds", d: "Collect within 3 weeks" }].map((x) => (
          <div key={x.t} className="bg-white p-5"><dt className="eyebrow text-muted">{x.t}</dt><dd className="mt-2 font-semibold">{x.d}</dd></div>
        ))}
      </dl>
      <Accordion className="mt-10" level={2} items={[
        { id: "pay", title: "How do I pay?", content: <>Each item page has its own checkout, where you choose pickup or a delivery tier and pay online. Paying by credit or debit card adds a surcharge — usually 4%, and up to 6% on some items. The exact rate is shown before you pay.</> },
        { id: "misc", title: "Paying for something not listed online", content: <>For miscellaneous equipment agreed with the team, use the miscellaneous payment option or call {site.phone}. (Payment is simulated in this demo.)</> },
        { id: "dep", title: "Deposits", content: site.policies.deposits },
        { id: "ret", title: "Returns", content: site.policies.returns },
        { id: "del", title: "Delivery", content: "Delivery is curbside. Tiers and prices differ by item and region, and are listed on each product. Some large items are quoted on request." },
        { id: "pick", title: "Pickup & visits", content: `Pickup and warehouse visits are by appointment, Sunday–Friday 11am–7pm, at ${site.address.street}, ${site.address.city}, ${site.address.region}.` },
      ]} />
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink to="/equipment">Shop equipment</ButtonLink>
        <ButtonLink to="/contact" variant="outline">Ask a question</ButtonLink>
      </div>
    </div>
  );
}

export default function NotFound() {
  useMeta("Page not found — Surplus Gym & Fitness");
  return (
    <div className="container-page max-w-xl py-24 text-center">
      <p className="display tabular text-7xl text-signal">404</p>
      <h1 className="mt-4 text-3xl font-bold">We couldn't find that page</h1>
      <p className="mt-3 text-muted">The machine may have sold, or the link may be out of date.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink to="/equipment" leadingIcon={<Search className="size-4" />}>Search equipment</ButtonLink>
        <ButtonLink to="/" variant="outline">Go home</ButtonLink>
      </div>
      <p className="mt-6 text-sm text-muted">Or call <a className="font-semibold text-fg underline" href={site.phoneHref}>{site.phone}</a> — <Link className="underline" to="/contact">visit &amp; contact</Link></p>
    </div>
  );
}
