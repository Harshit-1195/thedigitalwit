"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitLead } from "@/app/contact/actions";
import type { PopupCopy } from "@/lib/agency";
import { COUNTRIES, countryFromLocale, DEFAULT_COUNTRY, dialCode, flag, isCountry } from "@/lib/countries";
import { validateLead, type LeadErrors } from "@/lib/leads";

// Page-specific enquiry pop-up, shown once per visit after 5 seconds on the homepage and service pages.
// Desktop: a centred dialog. Phones: a small bar at the bottom that opens the form when tapped, so the
// page itself is never covered (Google penalises intrusive interstitials on mobile).
// Not shown again for 3 days after it is closed, or ever again after an enquiry is sent.

const DELAY_MS = 5000;
const SHOWN_KEY = "tdw-popup-shown";
const SNOOZE_KEY = "tdw-popup-snooze-until";
const SENT_KEY = "tdw-lead-sent";

const store = {
  get(kind: "local" | "session", k: string) {
    try {
      return (kind === "local" ? localStorage : sessionStorage).getItem(k);
    } catch {
      return null;
    }
  },
  set(kind: "local" | "session", k: string, v: string) {
    try {
      (kind === "local" ? localStorage : sessionStorage).setItem(k, v);
    } catch {
      /* storage blocked: the pop-up may show again, which is fine */
    }
  },
};

const field = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 outline-none focus:border-red";

export function LeadPopup({ copy, service, path }: { copy: PopupCopy; service?: string; path: string }) {
  const [stage, setStage] = useState<"hidden" | "bar" | "open" | "sent">("hidden");
  const [v, setV] = useState({ name: "", email: "", phoneCountry: DEFAULT_COUNTRY, phone: "", company: "", message: "", consent: false });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [failure, setFailure] = useState("");
  const [pending, start] = useTransition();
  const startedAt = useRef(0);
  const picked = useRef(false);
  const firstInput = useRef<HTMLInputElement>(null);
  const [lift, setLift] = useState(12);

  // On phones, sit just above the privacy notice while it is showing, then drop down once it is closed.
  useEffect(() => {
    if (stage !== "bar") return;
    const measure = () => {
      const ribbon = document.querySelector('[aria-label="Privacy notice"]');
      setLift(ribbon ? Math.round(ribbon.getBoundingClientRect().height) + 20 : 12);
    };
    measure();
    const t = window.setInterval(measure, 800);
    return () => clearInterval(t);
  }, [stage]);

  useEffect(() => {
    if (store.get("local", SENT_KEY) || store.get("session", SHOWN_KEY)) return;
    if (Number(store.get("local", SNOOZE_KEY) ?? 0) > Date.now()) return;
    const t = window.setTimeout(() => {
      store.set("session", SHOWN_KEY, "1");
      startedAt.current = Date.now();
      setStage(matchMedia("(min-width: 768px)").matches ? "open" : "bar");
      const guess = countryFromLocale(navigator.language);
      if (guess) setV((p) => ({ ...p, phoneCountry: guess }));
      fetch("/api/geo")
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { country?: string } | null) => {
          if (d?.country && isCountry(d.country) && !picked.current) setV((p) => ({ ...p, phoneCountry: d.country! }));
        })
        .catch(() => {});
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (stage !== "open") return;
    firstInput.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [stage]);

  function close() {
    if (stage !== "sent") store.set("local", SNOOZE_KEY, String(Date.now() + 3 * 864e5));
    setStage("hidden");
  }

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k as keyof LeadErrors]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setFailure("");
    const input = {
      ...v,
      website: "",
      region: "",
      budget: "",
      services: service ? [service] : [],
      message: v.message.trim().length >= 10 ? v.message : `${copy.eyebrow} requested from the pop-up on ${path}.${v.message.trim() ? ` Note: ${v.message.trim()}` : ""}`,
    };
    const check = validateLead(input);
    if (!check.ok) {
      setErrors(check.errors);
      return;
    }
    start(async () => {
      const res = await submitLead({ ...input, startedAt: startedAt.current, source: `popup:${path}` });
      if (res.ok) {
        store.set("local", SENT_KEY, "1");
        setStage("sent");
      } else {
        if (res.errors) setErrors(res.errors);
        setFailure(res.error ?? "Please check the highlighted fields.");
      }
    });
  }

  if (stage === "hidden") return null;

  if (stage === "bar")
    return (
      <div className="fixed inset-x-3 z-[70] transition-[bottom] md:hidden" style={{ bottom: lift }}>
        <div className="flex items-center gap-2 rounded-full bg-ink py-2 pr-2 pl-5 text-white shadow-2xl">
          <button type="button" onClick={() => setStage("open")} className="flex-1 text-left font-display text-sm font-semibold">
            {copy.eyebrow} <span aria-hidden>→</span>
          </button>
          <button type="button" onClick={close} aria-label="Dismiss" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
            ✕
          </button>
        </div>
      </div>
    );

  const err = (k: keyof LeadErrors) => (errors[k] ? <p className="mt-1 text-xs font-semibold text-red">{errors[k]}</p> : null);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 backdrop-blur-sm md:items-center md:p-6" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[1.75rem] bg-white p-6 shadow-2xl sm:p-8 md:max-w-lg md:rounded-[1.75rem]"
      >
        <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink">
          ✕
        </button>

        {stage === "sent" ? (
          <div role="status" className="py-4">
            <p className="eyebrow text-red">Enquiry sent</p>
            <h2 id="lead-popup-title" className="mt-3 text-3xl font-extrabold">
              Thanks, {v.name.split(" ")[0]}.
            </h2>
            <p className="mt-3 text-muted">We&rsquo;ll reply to {v.email} within two working days.</p>
            <button type="button" onClick={() => setStage("hidden")} className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-display text-sm font-semibold text-white">
              Back to the page
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-3.5">
            <p className="eyebrow pr-10 text-red">{copy.eyebrow}</p>
            <h2 id="lead-popup-title" className="pr-8 text-[clamp(1.6rem,4vw,2.1rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
              {copy.title}
            </h2>
            <p className="text-sm text-muted">{copy.body}</p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <input ref={firstInput} aria-label="Name" placeholder="Name *" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={field} />
                {err("name")}
              </div>
              <div>
                <input aria-label="Work email" placeholder="Work email *" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={field} />
                {err("email")}
              </div>
              <div>
                <div className="flex rounded-xl border border-line bg-white focus-within:border-red">
                  <div className="relative flex shrink-0 items-center gap-1 border-r border-line pr-1.5 pl-2.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red">
                    <span aria-hidden>{flag(v.phoneCountry)}</span>
                    <span aria-hidden className="text-sm font-semibold tabular-nums">
                      +{dialCode(v.phoneCountry)}
                    </span>
                    <select
                      aria-label="Country code"
                      value={v.phoneCountry}
                      onChange={(e) => {
                        picked.current = true;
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
                  <input aria-label="Phone" placeholder="Phone *" type="tel" inputMode="tel" autoComplete="tel-national" value={v.phone} onChange={(e) => set("phone", e.target.value)} className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-2.5 outline-none" />
                </div>
                {err("phone")}
              </div>
              <div>
                <input aria-label="Company" placeholder="Company *" autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} className={field} />
                {err("company")}
              </div>
            </div>
            <textarea aria-label="Your goal" placeholder="Your goal, market or budget (optional)" rows={2} value={v.message} onChange={(e) => set("message", e.target.value)} className={field} />

            <label className="flex items-start gap-2.5 text-xs text-muted">
              <input type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-4 accent-[var(--red)]" />
              <span>
                I agree that thedigitalwit can store these details to reply, as described in the{" "}
                <Link href="/privacy" className="font-semibold underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </span>
            </label>
            {err("consent")}
            {failure && <p role="alert" className="rounded-xl bg-red-soft px-3 py-2 text-sm">{failure}</p>}

            <button type="submit" disabled={pending} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong disabled:opacity-60">
              {pending ? "Sending…" : copy.cta} <span aria-hidden>→</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
