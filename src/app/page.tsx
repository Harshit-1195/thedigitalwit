import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { CountUp } from "@/components/agency/CountUp";
import { Credentials } from "@/components/agency/Credentials";
import { LeadPopup } from "@/components/agency/LeadPopup";
import { MediaOwners } from "@/components/agency/MediaOwners";
import { Faq } from "@/components/agency/Faq";
import { ScrollProgress } from "@/components/home/ScrollProgress";
import { JsonLd } from "@/components/JsonLd";
import { ScrollPhoto } from "@/components/ScrollPhoto";
import { CITIES, HOME_GALLERY, HOME_PHOTOS } from "@/lib/photos";
import { Reveal } from "@/components/Reveal";
import { APPROACH, CLIENT_BRANDS, HOME_FAQS, INVESTMENT, REGIONS, MEDIA_OWNERS, MORE_METRICS, PLATFORMS, SECTORS, SERVICES, serviceHref, TARGETING, TRACK_RECORD, HOME_POPUP } from "@/lib/agency";
import { COUNTS } from "@/lib/calculators/data";
import { agencyJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/", {
  title: { absolute: "Media buying agency for programmatic, CTV & DOOH | thedigitalwit" },
  description:
    "Media buying agency for programmatic, paid social, CTV, audio, retail media and DOOH, with AI-led audience and geotargeting. B2B, B2C and D2C across the Americas, Europe, GCC, Asia and CIS.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={agencyJsonLd()} />
      <Hero />
      <Proof />
      <Channels />
      <Platforms />
      <PremiumMedia />
      <Targeting />
      <Approach />
      <Gallery />
      <Investment />
      <Sectors />
      <Regions />
      <Toolkit />
      <div className="relative">
        <ScrollPhoto {...HOME_PHOTOS.faq} icon="pin" className="absolute top-36 right-10 hidden aspect-[4/5] w-[clamp(18rem,26vw,25rem)] xl:block" />
        <Faq id="home-faq" title="Questions, answered" faqs={HOME_FAQS} />
      </div>
      <ContactCta />
      <LeadPopup copy={HOME_POPUP} path="/" />
    </>
  );
}

/* -------------------------------------------------------------------- */

function Hero() {
  // Lines rise in one after another (CSS), then drift apart as you scroll (ScrollProgress sets --p).
  const lines = [
    { text: "Media that", cls: "[transform:translateX(calc(var(--p)*-14%))]" },
    { text: "finds the", cls: "pl-[6vw] [transform:translateX(calc(var(--p)*10%))]" },
    { text: "buyer.", cls: "text-red [transform:translateX(calc(var(--p)*-24%))]", sweep: true },
  ];
  const tape = [...SERVICES.map((s) => s.name), "Geotargeting", "Geofencing", "Audience data", "AI optimisation"];
  return (
    <ScrollProgress className="relative overflow-hidden border-b-2 border-ink">
      <ScrollPhoto {...HOME_PHOTOS.hero} icon="tv" preload sizes="22vw" className="absolute top-20 right-[max(2.5rem,calc((100vw-88rem)/2+2.5rem))] hidden aspect-[4/5] w-[clamp(16rem,calc(26vw-3rem),26rem)] xl:block" />
      <div className="wrap pt-10 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
        <p className="eyebrow text-red">Media &amp; advertising agency · Americas · Europe · GCC · Asia · CIS</p>
        <h1 className="display-xl mt-8 sm:mt-12">
          {lines.map((l, i) => (
            <span key={l.text} className={`block will-change-transform ${l.cls}`}>
              <span className="hero-line">
                <span className={l.sweep ? "hero-sweep" : undefined} style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
                  {l.text}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
            We plan and buy media across programmatic, social, search and growth marketing, connected TV, audio, retail media,
            digital out-of-home and earned media. AI, data and live audience behaviour decide where every dollar goes, and{" "}
            <strong className="font-semibold">precise audience and geotargeting put it in front of the people most likely to buy.</strong>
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
      </div>

      {/* Channel tape: drifts sideways as you scroll. Decorative; the same words are links further down. */}
      <div aria-hidden className="overflow-hidden border-t border-ink/10 bg-white/50 py-3 backdrop-blur">
        <p className="font-display text-sm font-semibold whitespace-nowrap text-muted will-change-transform [transform:translateX(calc(var(--p)*-40%))]">
          {[...tape, ...tape, ...tape].map((t, i) => (
            <span key={i} className="mr-10">
              <span className="mr-10 text-red">●</span>
              {t}
            </span>
          ))}
        </p>
      </div>
    </ScrollProgress>
  );
}

/* -------------------------------------------------------------------- */

function Proof() {
  return (
    <section aria-labelledby="proof-h" className="focus-on-dark bg-ink text-white">
      <div className="wrap py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="proof-h" className="max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.05em]">
            The numbers behind <span className="text-red">the media.</span>
          </h2>
          <p className="max-w-sm text-white/70">What a CMO asks first: how much we manage, what it returns and who trusts us with it.</p>
        </div>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK_RECORD.map((m, i) => (
            <Reveal key={m.label} delay={i * 90} className="flex flex-col-reverse justify-end bg-ink p-6 sm:p-8">
              <dt className="mt-4">
                <span className="block font-display text-lg leading-tight font-bold">{m.label}</span>
                {m.detail && <span className="mt-2 block text-sm text-white/60">{m.detail}</span>}
              </dt>
              <dd>
                <CountUp value={m.value} className="block font-display text-[clamp(3.25rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.06em] text-red tabular-nums" />
              </dd>
            </Reveal>
          ))}
        </dl>
        {MORE_METRICS.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
            {MORE_METRICS.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="text-sm text-white/60">{m.label}</dt>
                <dd className="font-display text-3xl font-extrabold tracking-[-0.04em]">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {CLIENT_BRANDS.length > 0 && (
        <div className="bg-white text-ink">
          <div className="wrap py-10 sm:py-12">
            <p className="eyebrow text-center text-muted">Trusted by brands across finance, FMCG, travel, real estate and tech</p>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 sm:gap-x-14">
              {CLIENT_BRANDS.map((b) => (
                <li key={b.name} className="flex h-11 w-24 items-center justify-center sm:h-12 sm:w-32">
                  {b.logo ? (
                    <img src={b.logo} alt={b.name} title={b.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="font-display text-lg font-bold tracking-tight">{b.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Investment() {
  return (
    <section aria-labelledby="investment-h" className="wrap py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="eyebrow text-red">The business side</p>
          <h2 id="investment-h" className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
            Media spend, run like an investment.
          </h2>
          <p className="mt-4 max-w-md text-muted">{INVESTMENT.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {INVESTMENT.kpis.slice(0, 6).map((k) => (
              <li key={k.href}>
                <Link href={k.href} className="glass inline-flex h-9 items-center rounded-full px-4 font-display text-sm font-semibold hover:text-red">
                  {k.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={INVESTMENT.path} className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong">
            How we manage budgets <span aria-hidden>→</span>
          </Link>
          <ScrollPhoto {...HOME_PHOTOS.investment} icon="chart" className="mt-10 hidden aspect-[4/3] w-full max-w-lg lg:block" />
        </div>
        <ul className="grid content-start gap-4 sm:grid-cols-2">
          {INVESTMENT.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="glass rounded-3xl p-6">
              <h3 className="font-display text-xl font-bold tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </Reveal>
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
        <li aria-hidden className="hidden lg:block">
          <ScrollPhoto {...HOME_PHOTOS.channel} icon="billboard" sizes="30vw" className="h-full min-h-64" />
        </li>
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Platforms() {
  return (
    <section aria-labelledby="platforms-h" className="wrap pb-16 sm:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-red">Where we buy</p>
          <h2 id="platforms-h" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
            The platforms big budgets run on.
          </h2>
        </div>
        <p className="max-w-sm text-muted">Hands-on buying across the leading DSPs, social, retail, DOOH, data and verification platforms.</p>
      </div>
      <div className="mt-8 border-t-2 border-ink">
        {PLATFORMS.map((g) => (
          <div key={g.group} className="grid gap-4 border-b border-line py-6 lg:grid-cols-[14rem_1fr] lg:items-center">
            <h3 className="font-display text-sm font-semibold tracking-wide text-muted uppercase">{g.group}</h3>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-5 sm:gap-x-12">
              {g.items.map((p) => (
                <li key={p.name} className="flex h-9 items-center gap-2 sm:h-10">
                  <img
                    src={p.logo}
                    alt={p.caption ? "" : p.name}
                    title={p.name}
                    loading="lazy"
                    className={`h-full w-auto max-w-[8.5rem] object-contain ${p.caption ? "max-h-7" : ""} ${p.darken ? "brightness-0" : ""}`}
                  />
                  {p.caption && <span className="font-display text-sm leading-tight font-semibold">{p.caption}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-ink/[0.04] p-6">
        <p className="mb-4 font-display text-lg font-bold tracking-tight">Official partner of the platforms we buy on</p>
        <Credentials />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function PremiumMedia() {
  return (
    <section aria-labelledby="media-owners-h" className="wrap relative pb-16 sm:pb-24">
      <ScrollPhoto {...HOME_PHOTOS.premium} icon="headphones" sizes="16rem" className="absolute -top-6 right-10 hidden aspect-square w-60 xl:block" />
      <p className="eyebrow text-red">Premium media</p>
      <h2 id="media-owners-h" className="mt-3 max-w-4xl text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
        Streaming, screens and audio your buyers actually watch.
      </h2>
      <MediaOwners groups={MEDIA_OWNERS} />
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Targeting() {
  return (
    <section aria-labelledby="targeting-h" className="wrap pb-16 sm:pb-24">
      <div className="focus-on-dark grid gap-10 rounded-[2rem] bg-ink p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:p-14">
        <div>
          <p className="eyebrow text-white/60">Precision targeting</p>
          <h2 id="targeting-h" className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-extrabold tracking-[-0.05em]">
            Right buyer. Right place. <span className="text-red">Right moment.</span>
          </h2>
          <p className="mt-5 max-w-md text-white/80">
            Geotargeting and geofencing put ads where your buyers live, work and shop. Audience, intent and context signals make
            sure they&rsquo;re the ones who see them.
          </p>
          <Link href={TARGETING.path} className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong">
            How we target <span aria-hidden>→</span>
          </Link>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2">
          {TARGETING.capabilities.slice(0, 6).map((c) => (
            <li key={c.name} className="bg-ink p-5">
              <h3 className="font-display text-lg font-bold">{c.name}</h3>
              <p className="mt-1.5 text-sm text-white/70">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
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

function Gallery() {
  const [lead, ...rest] = HOME_GALLERY;
  const tile = "group relative block h-full overflow-hidden rounded-[1.75rem]";
  return (
    <section aria-labelledby="gallery-h" className="wrap py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-red">Media in real life</p>
          <h2 id="gallery-h" className="mt-3 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
            Where your buyers actually are.
          </h2>
        </div>
        <p className="max-w-sm text-muted">On the sofa, in the studio, in the feed, in the news and at the front door. We plan for real moments, not just placements.</p>
      </div>
      <ul className="mt-10 grid auto-rows-[15rem] grid-cols-2 gap-4 sm:auto-rows-[18rem] lg:grid-cols-4">
        <li className="col-span-2 row-span-2">
          <Link href={serviceHref(lead.slug)} className={tile}>
            <ScrollPhoto {...lead.photo} sizes="(min-width: 1024px) 50vw, 100vw" captioned className="h-full w-full" />
            <span className="absolute top-5 left-5 rounded-full bg-white/90 px-4 py-1.5 font-display text-sm font-semibold backdrop-blur group-hover:bg-red group-hover:text-white">
              {lead.label} →
            </span>
          </Link>
        </li>
        {rest.map((g) => (
          <li key={g.slug}>
            <Link href={serviceHref(g.slug)} className={tile}>
              <ScrollPhoto {...g.photo} sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full" />
              <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3.5 py-1 font-display text-sm font-semibold backdrop-blur group-hover:bg-red group-hover:text-white">
                {g.label} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------- */

function Sectors() {
  return (
    <section aria-labelledby="sectors-h" className="wrap relative py-16 sm:py-24">
      <ScrollPhoto {...HOME_PHOTOS.sectors} icon="megaphone" sizes="20rem" className="absolute top-10 right-10 hidden aspect-[16/10] w-96 xl:block" />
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
        <ul aria-label="Cities we run campaigns in" className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {CITIES.map((c, i) => (
            <li key={c.city} className={i === CITIES.length - 1 ? "col-span-2 sm:col-span-1" : undefined}>
              <figure className="relative">
                <ScrollPhoto {...c.photo} sizes="(min-width: 640px) 30vw, 50vw" className={i === CITIES.length - 1 ? "aspect-[2/1] sm:aspect-[4/3]" : "aspect-[4/3]"} />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[1.75rem] bg-gradient-to-t from-ink/80 to-transparent px-4 pt-10 pb-3 sm:px-5 sm:pb-4">
                  <span className="block font-display text-lg leading-tight font-bold sm:text-2xl">{c.city}</span>
                  <span className="block text-xs text-white/80 sm:text-sm">{c.country}</span>
                </figcaption>
              </figure>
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
