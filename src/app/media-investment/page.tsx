import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { Definition, Faq } from "@/components/agency/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ScrollPhoto } from "@/components/ScrollPhoto";
import { INVESTMENT_PHOTOS } from "@/lib/photos";
import { Reveal } from "@/components/Reveal";
import { INVESTMENT, TRACK_RECORD } from "@/lib/agency";
import { investmentJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(INVESTMENT.path, { title: INVESTMENT.seoTitle, description: INVESTMENT.seoDescription }, { photo: INVESTMENT_PHOTOS.banner });

const th = "border-b-2 border-ink px-5 py-3 font-display font-semibold";
const td = "border-b border-line px-5 py-3 align-top";

export default function MediaInvestmentPage() {
  return (
    <>
      <JsonLd data={investmentJsonLd()} />
      <section className="wrap relative pt-10 pb-10 sm:pt-14 lg:pt-16">
        <ScrollPhoto {...INVESTMENT_PHOTOS.hero} icon="chart" preload sizes="24vw" className="absolute top-40 right-[max(2.5rem,calc((100vw-88rem)/2+2.5rem))] hidden aspect-[4/5] w-[clamp(16rem,22vw,21rem)] xl:block" />
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-muted">
            <li>
              <Link href="/" className="hover:text-red">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/services" className="text-red hover:underline hover:underline-offset-4">
                Services
              </Link>
            </li>
          </ol>
        </nav>
        <p className="eyebrow mt-8 text-red">{INVESTMENT.name}</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.5rem,7vw,5.75rem)] xl:max-w-[min(64rem,calc(100%-22rem))] leading-[0.92] font-extrabold tracking-[-0.055em]">{INVESTMENT.headline}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{INVESTMENT.intro}</p>
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {TRACK_RECORD.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{m.label}</dt>
              <dd className="font-display text-4xl font-extrabold tracking-[-0.05em] text-red">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <Definition {...INVESTMENT.definition} />
        </div>
      </section>

      <section aria-label="In real life" className="wrap pb-12">
        <ScrollPhoto {...INVESTMENT_PHOTOS.banner} captioned sizes="(min-width: 1400px) 1320px, 100vw" className="aspect-[4/3] sm:aspect-[21/9]" />
      </section>

      <section aria-labelledby="principles-h" className="wrap border-t-2 border-ink pt-10 pb-16">
        <h2 id="principles-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          How we manage the money
        </h2>
        <p className="mt-3 max-w-2xl text-muted">Six rules behind every plan, whatever the budget or market.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INVESTMENT.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 80} className="glass rounded-3xl p-6">
              <span className="font-display text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="funnel-h" className="wrap pb-16">
        <h2 id="funnel-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          Where the budget goes
        </h2>
        <p className="mt-3 max-w-2xl text-muted">Each stage of the funnel has its own job, channels and numbers. The split between them depends on your goal and how proven each stage is.</p>
        <div className="glass mt-6 overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[44rem] border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className={th}>Stage</th>
                <th scope="col" className={th}>Job</th>
                <th scope="col" className={th}>Typical channels</th>
                <th scope="col" className={th}>Judged on</th>
              </tr>
            </thead>
            <tbody>
              {INVESTMENT.funnel.map((f) => (
                <tr key={f.stage}>
                  <th scope="row" className={`${td} font-display font-semibold`}>{f.stage}</th>
                  <td className={td}>{f.goal}</td>
                  <td className={td}>{f.channels}</td>
                  <td className={td}>{f.kpis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="bands-h" className="border-y-2 border-ink bg-white/40">
        <div className="wrap py-16">
          <h2 id="bands-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
            What different budgets can do
          </h2>
          <p className="mt-3 max-w-2xl text-muted">A rough guide. Markets, channels and sales cycles change the picture, so every plan is built from your numbers.</p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {INVESTMENT.bands.map((b) => (
              <div key={b.budget} className="bg-white/80 p-6">
                <dt className="font-display text-xl font-bold tracking-[-0.03em] text-red">{b.budget}</dt>
                <dd className="mt-3 text-muted">{b.plan}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="kpis-h" className="wrap py-16">
        <h2 id="kpis-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          The numbers we answer to
        </h2>
        <p className="mt-3 max-w-2xl text-muted">Business metrics, not vanity metrics. Each one links to our free calculator so you can check the math yourself.</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INVESTMENT.kpis.map((k) => (
            <li key={k.href}>
              <Link href={k.href} className="glass group flex h-full flex-col rounded-2xl p-5 hover:-translate-y-0.5 transition-transform">
                <span className="font-display text-lg font-bold group-hover:text-red">{k.label}</span>
                <span className="mt-1 text-sm text-muted">{k.why}</span>
                <span className="mt-auto pt-4 font-display text-sm font-semibold">
                  Calculate <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reporting-h" className="wrap pb-16">
        <h2 id="reporting-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          What you see, and when
        </h2>
        <ol className="mt-8 border-t-2 border-ink">
          {INVESTMENT.reporting.map((r) => (
            <li key={r.when} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[10rem_1fr]">
              <span className="font-display text-xl font-bold text-red">{r.when}</span>
              <span className="text-muted">{r.what}</span>
            </li>
          ))}
        </ol>
      </section>

      <Faq faqs={INVESTMENT.faqs} />
      <ContactCta title="Make every media dollar earn its place." />
    </>
  );
}
