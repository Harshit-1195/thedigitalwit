import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { APPROACH, REGIONS, SECTORS, SERVICES, serviceHref } from "@/lib/agency";
import { COUNTS } from "@/lib/calculators/data";
import { agencyJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/", {
  title: { absolute: "thedigitalwit: media buying agency for programmatic, social, CTV and DOOH" },
  description:
    "Media and advertising agency buying programmatic, paid social, CTV, retail media, DOOH and earned media, with AI, data and audience behaviour driving every decision. B2B, B2C and D2C across the Americas, Europe, GCC, Asia and CIS.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={agencyJsonLd()} />
      <Hero />
      <Channels />
      <Approach />
      <Sectors />
      <Regions />
      <Toolkit />
      <ContactCta />
    </>
  );
}

/* -------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink">
      <div className="wrap pt-10 pb-14 sm:pt-16 lg:pt-20 lg:pb-20">
        <p className="eyebrow text-red">Media &amp; advertising agency</p>
        <h1 className="display-xl mt-8 sm:mt-12">
          <span className="block">Media that</span>{" "}
          <span className="block pl-[6vw]">finds the</span>{" "}
          <span className="block text-red">buyer.</span>
        </h1>
        <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
            We plan and buy media across programmatic, social, connected TV, retail media, digital out-of-home and earned
            media. AI, data and live audience behaviour decide where every dollar goes, so you{" "}
            <strong className="font-semibold">reach the people most likely to buy.</strong>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex h-14 items-center justify-between gap-6 rounded-full bg-red px-6 font-display font-semibold text-white transition-colors hover:bg-red-strong">
              Request a proposal <span aria-hidden>→</span>
            </Link>
            <Link href="/services" className="glass inline-flex h-14 items-center justify-between gap-6 rounded-full px-6 font-display font-semibold">
              Our services <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
        <ul aria-label="Where we work" className="mt-10 flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <li key={r.name} className="glass rounded-full px-4 py-1.5 font-display text-sm font-semibold">
              {r.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Channels() {
  return (
    <section aria-labelledby="channels-h" className="wrap py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-red">What we buy</p>
          <h2 id="channels-h" className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
            Every major digital channel.
          </h2>
        </div>
        <p className="max-w-sm text-muted">One plan, one team, one set of numbers, so channels work together instead of competing for credit.</p>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 70} className="h-full">
            <Link href={serviceHref(s.slug)} className="glass group flex h-full flex-col rounded-3xl p-6 transition-transform hover:-translate-y-0.5 sm:p-8">
              <span className="font-display text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold group-hover:text-red">{s.name}</h3>
              <p className="mt-3 text-muted">{s.short}</p>
              <span className="mt-auto pt-8 font-display text-sm font-semibold">
                Explore <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Approach() {
  return (
    <section aria-labelledby="approach-h" className="border-y-2 border-ink bg-white/40">
      <div className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-red">How we decide</p>
          <h2 id="approach-h" className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
            AI, data and audience behaviour.
          </h2>
          <p className="mt-4 max-w-sm text-muted">
            Not hunches, not last year&rsquo;s plan. Targeting choices come from what audiences are doing online right now.
          </p>
        </div>
        <ol className="border-t-2 border-ink">
          {APPROACH.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 80} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-7 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-none font-bold tracking-[-0.04em]">{a.title}</h3>
                <p className="mt-3 max-w-xl text-muted">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Sectors() {
  return (
    <section aria-labelledby="sectors-h" className="wrap py-16 sm:py-24">
      <p className="eyebrow text-red">Who we work with</p>
      <h2 id="sectors-h" className="mt-3 max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
        B2B, B2C, D2C and curated industries.
      </h2>
      <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-[0_12px_40px_-16px_rgb(17_17_17/0.22)] sm:grid-cols-2 lg:grid-cols-4">
        {SECTORS.map((s) => (
          <div key={s.name} className="bg-white/70 p-6 backdrop-blur-xl sm:p-8">
            <dt className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-extrabold tracking-[-0.05em] text-red">{s.name}</dt>
            <dd className="mt-4 text-muted">{s.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Regions() {
  return (
    <section aria-labelledby="regions-h" className="focus-on-dark bg-red text-white">
      <div className="wrap py-16 sm:py-24">
        <p className="eyebrow text-white/80">Where we work</p>
        <h2 id="regions-h" className="mt-3 max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
          International brands, local precision.
        </h2>
        <ul className="mt-10 grid gap-x-10 border-t border-white/40 sm:grid-cols-2 lg:grid-cols-5">
          {REGIONS.map((r) => (
            <li key={r.name} className="border-b border-white/40 py-6 lg:border-b-0">
              <h3 className="font-display text-2xl font-bold">{r.name}</h3>
              <p className="mt-2 text-white/85">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Toolkit() {
  const links = [
    { href: "/tools", label: "All free tools" },
    { href: "/buy-side", label: "Buy-side calculators" },
    { href: "/sell-side", label: "Sell-side calculators" },
    { href: "/media-mix-model", label: "Media Mix Model" },
    { href: "/media-plan-generator", label: "Media Plan Generator" },
    { href: "/blog", label: "Blog" },
  ];
  return (
    <section aria-labelledby="toolkit-h" className="wrap py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="eyebrow text-red">Open toolkit</p>
          <h2 id="toolkit-h" className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
            The math we use, free for everyone.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            {COUNTS.total} KPI calculators, a media mix model, planning and creative tools: the same thinking behind our plans,
            open to any marketer. No login, no paywall.
          </p>
        </div>
        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="glass inline-flex h-11 items-center rounded-full px-5 font-display text-sm font-semibold hover:text-red">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
