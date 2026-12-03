import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/agency/ContactForm";
import { REGIONS } from "@/lib/agency";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/contact", {
  title: "Contact: request a media buying proposal",
  description:
    "Tell us your market, audience and goals and get a channel plan for programmatic, social, CTV, retail media, DOOH and earned media.",
});

export default function ContactPage() {
  const wa = whatsappHref();
  const ways = [
    {
      label: "Email",
      value: SITE.contactEmail,
      href: `mailto:${SITE.contactEmail}`,
      external: false,
    },
    ...(SITE.bookingUrl
      ? [
          {
            label: "Book a meeting",
            value: "Pick a time that suits you",
            href: SITE.bookingUrl,
            external: true,
          },
        ]
      : []),
    ...(wa
      ? [
          {
            label: "WhatsApp",
            value: "Message us directly",
            href: wa,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/contact",
          name: "Contact: request a media buying proposal",
          description:
            "Tell us your market, audience and goals and get a channel plan for programmatic, social, CTV, retail media, DOOH and earned media.",
          type: "ContactPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
        })}
      />
      <>
        <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
          <p className="eyebrow text-red">Contact</p>
          <h1 className="mt-4 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">
            Let&rsquo;s plan your{" "}
            <span className="text-red">next campaign.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
            Tell us about your market, audience and goals. We&rsquo;ll reply
            within two working days with next steps, or book a time to talk
            straight away.
          </p>
        </section>

        <div className="wrap grid gap-10 border-t-2 border-ink pt-10 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <ContactForm />

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ul className="glass divide-y divide-line overflow-hidden rounded-3xl">
              {ways.map((w) => (
                <li key={w.label}>
                  <a
                    href={w.href}
                    {...(w.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center justify-between gap-4 p-5 hover:bg-white/60"
                  >
                    <span>
                      <span className="eyebrow block text-red">{w.label}</span>
                      <span className="mt-1 block font-display text-lg font-semibold break-all">
                        {w.value}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="text-2xl transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="glass rounded-3xl p-5">
              <p className="eyebrow text-muted">Markets we cover</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {REGIONS.map((r) => (
                  <li
                    key={r.name}
                    className="rounded-full bg-white px-3 py-1 font-display text-sm font-semibold shadow-sm"
                  >
                    {r.name}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </>
    </>
  );
}
