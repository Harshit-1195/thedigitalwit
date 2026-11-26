import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES, serviceHref, TARGETING } from "@/lib/agency";
import { pageMetadata, servicesIndexJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services", {
  title: "Media buying services: programmatic, social, CTV, audio, DOOH",
  description:
    "Programmatic, paid social, connected TV, digital audio, retail media, DOOH and earned media, bought as one data-led plan with precise audience and geotargeting.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesIndexJsonLd()} />
      <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
        <p className="eyebrow text-red">Services</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">
          Seven channels, <span className="text-red">one plan.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          We buy across every major digital channel and judge them on the same numbers, so budget moves to whatever is reaching
          and converting your buyers.
        </p>
      </section>

      <ol className="wrap border-t-2 border-ink pb-20">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-b border-line">
            <Link href={serviceHref(s.slug)} className="group grid gap-x-6 gap-y-2 py-8 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:px-4">
              <span className="font-display text-sm font-semibold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display text-[clamp(1.9rem,4.5vw,3.25rem)] leading-none font-bold tracking-[-0.045em] transition-transform group-hover:translate-x-2 motion-reduce:transition-none">
                  {s.name}
                </span>
                <span className="mt-3 block max-w-2xl text-muted">{s.short}</span>
              </span>
              <span aria-hidden className="hidden text-3xl text-red transition-transform group-hover:translate-x-1 sm:block">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <section className="wrap pb-16">
        <Link href={TARGETING.path} className="glass group flex flex-col gap-3 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <span>
            <span className="eyebrow block text-red">Across every channel</span>
            <span className="mt-2 block font-display text-[clamp(1.6rem,3.5vw,2.5rem)] font-bold tracking-[-0.04em]">{TARGETING.name}</span>
            <span className="mt-2 block max-w-2xl text-muted">Geotargeting, geofencing, audience, intent, contextual and account-based targeting.</span>
          </span>
          <span aria-hidden className="text-3xl text-red transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </section>

      <ContactCta />
    </>
  );
}
