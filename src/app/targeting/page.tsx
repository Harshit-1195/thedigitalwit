import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { Definition, Faq } from "@/components/agency/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ScrollPhoto } from "@/components/ScrollPhoto";
import { TARGETING_PHOTOS } from "@/lib/photos";
import { Reveal } from "@/components/Reveal";
import { TARGETING } from "@/lib/agency";
import { pageMetadata, targetingJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(TARGETING.path, { title: TARGETING.seoTitle, description: TARGETING.seoDescription }, { photo: TARGETING_PHOTOS.banner });

export default function TargetingPage() {
  return (
    <>
      <JsonLd data={targetingJsonLd()} />
      <section className="wrap relative pt-10 pb-10 sm:pt-14 lg:pt-16">
        <ScrollPhoto {...TARGETING_PHOTOS.hero} icon="pin" preload sizes="24vw" className="absolute top-40 right-[max(2.5rem,calc((100vw-88rem)/2+2.5rem))] hidden aspect-[4/5] w-[clamp(16rem,22vw,21rem)] xl:block" />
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
        <p className="eyebrow mt-8 text-red">{TARGETING.name}</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.5rem,7vw,5.75rem)] xl:max-w-[min(64rem,calc(100%-22rem))] leading-[0.92] font-extrabold tracking-[-0.055em]">{TARGETING.headline}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{TARGETING.intro}</p>
        <div className="mt-10">
          <Definition {...TARGETING.definition} />
        </div>
      </section>

      <section aria-label="In real life" className="wrap pb-12">
        <ScrollPhoto {...TARGETING_PHOTOS.banner} captioned sizes="(min-width: 1400px) 1320px, 100vw" className="aspect-[4/3] sm:aspect-[21/9]" />
      </section>

      <section aria-labelledby="caps-h" className="wrap border-t-2 border-ink pt-10 pb-16">
        <h2 id="caps-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          The targeting toolkit
        </h2>
        <p className="mt-3 max-w-2xl text-muted">Every modern campaign needs these. We combine them per market and channel rather than relying on any one signal.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TARGETING.capabilities.map((c, i) => (
            <Reveal as="li" key={c.name} delay={(i % 3) * 80} className="glass rounded-3xl p-6">
              <span className="font-display text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-2 text-muted">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="geo-h" className="wrap pb-16">
        <h2 id="geo-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
          Geotargeting by channel
        </h2>
        <p className="mt-3 max-w-2xl text-muted">How finely each channel can be targeted by location. Precision varies by market and platform.</p>
        <div className="glass mt-6 max-w-4xl overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="border-b-2 border-ink px-5 py-3 font-display font-semibold">
                  Channel
                </th>
                <th scope="col" className="border-b-2 border-ink px-5 py-3 font-display font-semibold">
                  Location targeting options
                </th>
              </tr>
            </thead>
            <tbody>
              {TARGETING.geoByChannel.map((g) => (
                <tr key={g.channel}>
                  <th scope="row" className="border-b border-line px-5 py-3 font-display font-semibold">
                    {g.channel}
                  </th>
                  <td className="border-b border-line px-5 py-3">{g.options}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Faq faqs={TARGETING.faqs} />
      <ContactCta title="Find your buyers, wherever they are." />
    </>
  );
}
