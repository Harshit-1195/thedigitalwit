"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitLead } from "@/app/contact/actions";
import { BUDGETS, LEAD_REGIONS, SERVICES } from "@/lib/agency";
import { COUNTRIES, countryFromLocale, DEFAULT_COUNTRY, dialCode, flag, isCountry } from "@/lib/countries";
import { validateLead, type LeadErrors, type LeadInput } from "@/lib/leads";
import { SITE } from "@/lib/site";

const field = "w-full rounded-xl border border-line bg-white/85 px-4 py-3 outline-none focus:border-red";
const labelCls = "mb-1.5 block font-display text-sm font-semibold";

export function ContactForm() {
  const [v, setV] = useState<LeadInput>({ name: "", email: "", phoneCountry: DEFAULT_COUNTRY, phone: "", company: "", website: "", region: "", services: [], budget: "", message: "", consent: false });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [failure, setFailure] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();
  const startedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const countryPicked = useRef(false);

  // Preselect a service when arriving from a service page (/contact?service=ctv).
  useEffect(() => {
    startedAt.current = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && SERVICES.some((x) => x.slug === s)) setV((p) => ({ ...p, services: [s] }));

    // Phone country: guess from the browser language now, then use the visitor's location (Vercel edge header)
    // unless they've already picked one themselves.
    const guess = countryFromLocale(navigator.language);
    if (guess) setV((p) => ({ ...p, phoneCountry: guess }));
    const ctrl = new AbortController();
    fetch("/api/geo", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { country?: string } | null) => {
        if (d?.country && isCountry(d.country) && !countryPicked.current) setV((p) => ({ ...p, phoneCountry: d.country! }));
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const set = <K extends keyof LeadInput>(k: K, val: LeadInput[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setFailure("");
    const check = validateLead(v);
    if (!check.ok) {
      setErrors(check.errors);
      document.getElementById(`lead-${Object.keys(check.errors)[0]}`)?.focus();
      return;
    }
    startTransition(async () => {
      const res = await submitLead({ ...v, trap: trap.current?.value, startedAt: startedAt.current, source: document.referrer });
      if (res.ok) {
        setSent(true);
        try {
          localStorage.setItem("tdw-lead-sent", "1");
        } catch {}
      }
      else {
        if (res.errors) setErrors(res.errors);
        setFailure(res.error ?? "Please check the highlighted fields.");
      }
    });
  };

  if (sent)
    return (
      <div role="status" className="glass rounded-3xl p-8">
        <p className="eyebrow text-red">Enquiry sent</p>
        <h2 className="mt-3 text-3xl font-extrabold">Thanks, {v.name.split(" ")[0]}.</h2>
        <p className="mt-3 text-muted">We&rsquo;ll reply to {v.email} within two working days.</p>
        {SITE.bookingUrl && (
          <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong">
            Book a meeting now →
          </a>
        )}
      </div>
    );

  const err = (k: keyof LeadInput) =>
    errors[k] ? (
      <p id={`lead-${k}-err`} className="mt-1.5 text-sm font-semibold text-red">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof LeadInput) => ({ id: `lead-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `lead-${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="glass relative space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className={labelCls}>
            Name *
          </label>
          <input {...aria("name")} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="lead-email" className={labelCls}>
            Work email *
          </label>
          <input {...aria("email")} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={field} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="lead-phone" className={labelCls}>
            Phone *
          </label>
          <div className="flex rounded-xl border border-line bg-white/85 focus-within:border-red">
            <div className="relative flex shrink-0 items-center gap-1.5 border-r border-line pr-2 pl-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red">
              <span aria-hidden className="text-lg leading-none">
                {flag(v.phoneCountry)}
              </span>
              <span aria-hidden className="text-sm font-semibold tabular-nums">
                +{dialCode(v.phoneCountry)}
              </span>
              <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="text-muted">
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <select
                aria-label="Country code"
                autoComplete="tel-country-code"
                value={v.phoneCountry}
                onChange={(e) => {
                  countryPicked.current = true;
                  set("phoneCountry", e.target.value);
                }}
                className="absolute inset-0 cursor-pointer opacity-0"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.name} (+{c.dial})
                  </option>
                ))}
              </select>
            </div>
            <input
              {...aria("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="Mobile number"
              value={v.phone}
              onChange={(e) => set("phone", e.target.value)}
              className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-3 outline-none"
            />
          </div>
          {err("phone")}
        </div>
        <div>
          <label htmlFor="lead-company" className={labelCls}>
            Company *
          </label>
          <input {...aria("company")} autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} className={field} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="lead-website" className={labelCls}>
            Website
          </label>
          <input {...aria("website")} type="url" placeholder="https://" value={v.website} onChange={(e) => set("website", e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="lead-region" className={labelCls}>
            Main market
          </label>
          <select {...aria("region")} value={v.region} onChange={(e) => set("region", e.target.value)} className={field}>
            <option value="">Choose a region</option>
            {LEAD_REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lead-budget" className={labelCls}>
            Monthly media budget (USD)
          </label>
          <select {...aria("budget")} value={v.budget} onChange={(e) => set("budget", e.target.value)} className={field}>
            <option value="">Choose a range</option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={labelCls}>Channels you&rsquo;re interested in</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const on = v.services.includes(s.slug);
            return (
              <label
                key={s.slug}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red ${on ? "border-red bg-red text-white" : "border-line bg-white/85 hover:border-red"}`}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => set("services", on ? v.services.filter((x) => x !== s.slug) : [...v.services, s.slug])} />
                {s.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="lead-message" className={labelCls}>
          What are you trying to achieve? *
        </label>
        <textarea
          {...aria("message")}
          rows={5}
          value={v.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Audience, markets, timing, current channels, what success looks like…"
          className={field}
        />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Fax
          <input ref={trap} tabIndex={-1} autoComplete="off" name="fax" />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-4 accent-[var(--red)]" />
          <span>
            I agree that thedigitalwit can store these details to reply to my enquiry, as described in the{" "}
            <Link href="/privacy" className="font-semibold underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err("consent")}
      </div>

      {failure && (
        <p role="alert" className="rounded-xl bg-red-soft px-4 py-3 text-sm">
          {failure}{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="font-semibold underline underline-offset-4">
            {SITE.contactEmail}
          </a>
        </p>
      )}

      <button type="submit" disabled={pending} className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-red px-8 font-display font-semibold text-white hover:bg-red-strong disabled:opacity-60 sm:w-auto">
        {pending ? "Sending…" : "Send enquiry"} <span aria-hidden>→</span>
      </button>
    </form>
  );
}
