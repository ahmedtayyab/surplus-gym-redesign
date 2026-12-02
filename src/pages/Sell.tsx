import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CircleCheck, Upload, X, MapPin, Mail } from "lucide-react";
import { site } from "../data/site";
import { Breadcrumbs } from "../components/ui/Disclosure";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Feedback";
import { TextArea, TextField, Select } from "../components/ui/Field";
import { useMeta } from "../hooks/useMeta";
import { cn } from "../lib/cn";

const steps = ["Location", "Equipment", "Contact"];

export default function Sell() {
  useMeta("Sell your gym equipment — Surplus Gym & Fitness");
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [region, setRegion] = useState("");
  const [regionErr, setRegionErr] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<{ name: string; url: string }[]>([]);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [vals, setVals] = useState<Record<string, string>>({});

  const keep = () => { if (formRef.current) setVals((v) => ({ ...v, ...Object.fromEntries([...new FormData(formRef.current!).entries()].map(([k, x]) => [k, String(x)])) })); };

  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []).slice(0, 8 - files.length).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }));
    setFiles((cur) => [...cur, ...list]);
    e.target.value = "";
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? vals[k] ?? "").trim();
    const er: Record<string, string> = {};
    if (step === 0) {
      if (!region) { setRegionErr("Choose where your facility is located"); return; }
      setRegionErr(""); keep(); setStep(1); return;
    }
    if (step === 1) {
      if (v("equipment").length < 5) er.equipment = "List at least one piece of equipment (brand and model if you know it)";
      setErrors(er);
      if (Object.keys(er).length) return;
      keep(); setStep(2); return;
    }
    if (!v("name")) er.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er.email = "Enter a valid email, like you@example.com";
    if (v("phone").replace(/\D/g, "").length < 10) er.phone = "Enter a 10-digit phone number";
    setErrors(er);
    if (Object.keys(er).length) return;
    keep();
    setSending(true);
    setTimeout(() => { setSending(false); setDone(true); }, 1000);
  };

  const regionObj = site.sellRegions.find((r) => r.id === region);

  return (
    <>
      <section className="on-dark bg-ink text-paper">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Breadcrumbs tone="dark" items={[{ label: "Home", to: "/" }, { label: "Sell your equipment" }]} />
            <h1 className="display mt-5 text-5xl md:text-6xl">Sell your gym equipment</h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted-inverse">Upgrading or closing a facility? Tell us what you have and we'll get back to you with next steps.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line-inverse bg-line-inverse sm:grid-cols-3 lg:grid-cols-1">
            {site.sellRegions.map((r) => (
              <li key={r.id} className="flex items-center gap-3 bg-ink px-4 py-3 text-sm"><MapPin aria-hidden className="size-4 shrink-0 text-signal-on-dark" /><span><strong className="font-semibold">{r.label}</strong> <span className="text-muted-inverse">— {r.detail}</span></span></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-2xl">
          {done ? (
            <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-sm border border-success/30 bg-success-soft p-8">
              <CircleCheck aria-hidden className="size-10 text-success" />
              <h2 className="mt-4 text-2xl font-semibold">Thanks — we've got your list (demo)</h2>
              <p className="mt-2 leading-7 text-muted">In the live version, the team would review your equipment in <strong className="text-fg">{regionObj?.label}</strong> and reply to <strong className="text-fg">{vals.email}</strong>. Nothing was sent in this demonstration.</p>
            </motion.div>
          ) : (
            <>
              <ol className="flex flex-wrap items-center gap-3 text-sm" aria-label="Form progress">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3" aria-current={i === step ? "step" : undefined}>
                    <span className={cn("grid size-7 place-items-center rounded-full text-xs font-bold transition-colors duration-200", i < step ? "bg-success text-white" : i === step ? "bg-ink text-paper" : "bg-concrete-100 text-muted")}>{i < step ? <Check aria-hidden className="size-4" /> : i + 1}</span>
                    <span className={cn(i === step ? "font-semibold" : "text-muted")}>{s}</span>
                    {i < steps.length - 1 && <span aria-hidden className="h-px w-6 bg-line-strong" />}
                  </li>
                ))}
              </ol>

              <form ref={formRef} noValidate onSubmit={submit} className="mt-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }} className="grid gap-5">
                    {step === 0 && (
                      <fieldset aria-describedby={regionErr ? "region-err" : undefined}>
                        <legend className="text-xl font-semibold">Where is your facility?</legend>
                        <p className="mt-1 text-sm text-muted">We currently buy equipment in these areas.</p>
                        <div className="mt-5 grid gap-3 sm:grid-cols-3">
                          {site.sellRegions.map((r) => (
                            <label key={r.id} className={cn("flex min-h-24 cursor-pointer flex-col gap-1 rounded-sm border p-4 transition-[border-color,box-shadow] duration-150", region === r.id ? "border-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : "border-line-strong hover:border-iron-600")}>
                              <span className="flex items-center gap-2"><input type="radio" name="region" value={r.id} checked={region === r.id} onChange={() => { setRegion(r.id); setRegionErr(""); }} className="size-4.5 accent-signal" /><span className="font-semibold">{r.label}</span></span>
                              <span className="pl-6.5 text-sm text-muted">{r.detail}</span>
                            </label>
                          ))}
                        </div>
                        {regionErr && <p id="region-err" role="alert" className="mt-3 text-sm font-medium text-danger">{regionErr}</p>}
                        <p className="mt-4 text-sm text-muted">Somewhere else? Email <a className="font-semibold text-fg underline underline-offset-2" href={`mailto:${site.infoEmail}`}>{site.infoEmail}</a> and we'll let you know.</p>
                      </fieldset>
                    )}
                    {step === 1 && (
                      <>
                        <h2 className="text-xl font-semibold">What are you selling?</h2>
                        <TextField name="facility" label="Facility name" optional defaultValue={vals.facility} />
                        <TextArea name="equipment" rows={5} label="Equipment list" hint="One item per line — brand, model and quantity if you know them" defaultValue={vals.equipment} error={errors.equipment} />
                        <Select name="timeline" label="When does it need to go?" optional defaultValue={vals.timeline ?? ""}>
                          <option value="">Not sure yet</option><option>Within 2 weeks</option><option>Within a month</option><option>1–3 months</option>
                        </Select>
                        <div>
                          <p className="text-sm font-semibold">Photos <span className="font-medium text-muted">· Optional, up to 8</span></p>
                          <label className="mt-2 flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed border-line-strong bg-concrete-50 p-4 text-center text-sm transition-colors hover:border-iron-600 focus-within:border-ink">
                            <Upload aria-hidden className="size-5 text-muted" />
                            <span><span className="font-semibold">Choose photos</span> <span className="text-muted">or drag them here</span></span>
                            <span className="text-xs text-muted">Previewed in your browser only — not uploaded in this demo</span>
                            <input type="file" accept="image/*" multiple onChange={onFiles} className="sr-only" />
                          </label>
                          {files.length > 0 && (
                            <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                              {files.map((f, i) => (
                                <li key={f.url} className="relative">
                                  <img src={f.url} alt={f.name} className="aspect-square w-full rounded-xs object-cover" />
                                  <button type="button" onClick={() => setFiles((c) => c.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-ink text-paper"><X className="size-3.5" /></button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </>
                    )}
                    {step === 2 && (
                      <>
                        <h2 className="text-xl font-semibold">How can we reach you?</h2>
                        <TextField name="name" label="Your name" autoComplete="name" defaultValue={vals.name} error={errors.name} />
                        <div className="grid gap-5 sm:grid-cols-2">
                          <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={vals.email} error={errors.email} />
                          <TextField name="phone" type="tel" label="Phone" autoComplete="tel" defaultValue={vals.phone} error={errors.phone} />
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <Button type="submit" size="lg" loading={sending}>{step < 2 ? "Continue" : "Send equipment list"}</Button>
                  {step > 0 && <Button type="button" variant="tertiary" onClick={() => { keep(); setStep(step - 1); }}>Back</Button>}
                </div>
              </form>
            </>
          )}
        </div>
        <aside className="h-fit space-y-4">
          <Alert tone="warning" title="Demonstration form">Submissions are not sent to Surplus Gym &amp; Fitness.</Alert>
          <div className="rounded-sm border border-line p-5 text-sm">
            <h2 className="font-semibold">Prefer email?</h2>
            <p className="mt-2 text-muted">Send your list and photos to</p>
            <a href={`mailto:${site.infoEmail}`} className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"><Mail aria-hidden className="size-4" /> {site.infoEmail}</a>
          </div>
        </aside>
      </div>
    </>
  );
}
