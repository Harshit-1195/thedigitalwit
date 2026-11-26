import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/agency/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES, serviceHref } from "@/lib/agency";
import { pageMetadata, servicesIndexJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services", {
  title: "Media buying services: programmatic, social, CTV, retail media, DOOH",
  description:
    "Programmatic, paid social, connected TV, e-commerce and retail media, digital out-of-home and earned media, planned and bought as one data-led plan.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesIndexJsonLd()} />
      <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
        <p className="eyebrow text-red">Services</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">
          Six channels, <span className="text-red">one plan.</span>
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

      <ContactCta />
    </>
  );
}
