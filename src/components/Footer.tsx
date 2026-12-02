import Link from "next/link";
import { Credentials } from "@/components/agency/Credentials";
import { INVESTMENT, REGIONS, SERVICES, serviceHref, TARGETING, TRACK_RECORD } from "@/lib/agency";
import { NAV_GROUPS, PILLARS, SITE, whatsappHref } from "@/lib/site";
import { Wordmark } from "./Wordmark";

type Col = { label: string; links: { href: string; label: string }[] };

export function Footer() {
  const wa = whatsappHref();
  const knowledge = NAV_GROUPS.find((g) => g.label === "Knowledge");
  const columns: Col[] = [
    { label: "Services", links: SERVICES.map((sv) => ({ href: serviceHref(sv.slug), label: sv.name })) },
    {
      label: "Agency",
      links: [
        { href: "/services", label: "All services" },
        { href: TARGETING.path, label: "Precision & geotargeting" },
        { href: INVESTMENT.path, label: "Media investment" },
        { href: "/contact", label: "Contact us" },
      ],
    },
    {
      label: "Free tools",
      links: [
        { href: "/tools", label: "All free tools" },
        { href: PILLARS.buy.href, label: "Buy-side calculators" },
        { href: PILLARS.sell.href, label: "Sell-side calculators" },
        ...NAV_GROUPS.filter((g) => g.label !== "Knowledge").flatMap((g) => g.links.map((l) => ({ href: l.href, label: l.label }))),
      ],
    },
    ...(knowledge ? [{ label: knowledge.label, links: knowledge.links.map((l) => ({ href: l.href, label: l.label })) }] : []),
  ];
  const headline = TRACK_RECORD.slice(0, 2);

  return (
    <footer className="focus-on-dark mt-16 rounded-t-[2.5rem] bg-ink text-white">
      {/* Memberships and certifications */}
      <div className="wrap border-b border-white/10 py-10">
        <p className="eyebrow mb-5 text-white/60">Partners &amp; standards</p>
        <Credentials />
      </div>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.1fr_2fr] lg:gap-16 lg:py-16">
        <div>
          <Link href="/" aria-label="thedigitalwit home">
            <Wordmark className="text-3xl! sm:text-4xl!" />
          </Link>
          <p className="mt-4 max-w-sm text-white/70">{SITE.tagline}</p>

          {headline.length > 0 && (
            <dl className="mt-6 flex gap-8">
              {headline.map((m) => (
                <div key={m.label} className="flex flex-col-reverse">
                  <dt className="mt-1 max-w-[9rem] text-xs text-white/60">{m.label}</dt>
                  <dd className="font-display text-3xl font-extrabold tracking-[-0.04em] text-red">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="mt-6 text-sm text-white/60">{REGIONS.map((r) => r.name).join(" · ")}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="inline-flex h-12 items-center gap-3 rounded-full bg-red px-5 font-display font-semibold text-white hover:bg-red-strong">
              Request a proposal <span aria-hidden>→</span>
            </Link>
            {SITE.bookingUrl && (
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-white/25 px-5 font-display font-semibold hover:bg-white/10">
                Book a meeting
              </a>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-white/25 px-5 font-display font-semibold hover:bg-white/10">
                WhatsApp
              </a>
            )}
          </div>
          <a href={`mailto:${SITE.contactEmail}`} className="mt-4 inline-block font-display font-semibold underline underline-offset-4 hover:text-white/80">
            {SITE.contactEmail}
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.label}>
              <p className="eyebrow mb-4 text-white/50">{col.label}</p>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/85 underline-offset-4 hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} thedigitalwit. Media &amp; advertising agency.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {[
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
              { href: "/gdpr", label: "GDPR" },
              { href: "/disclaimer", label: "Disclaimer" },
              { href: "/sitemap.xml", label: "Sitemap" },
              { href: "/login", label: "Log in" },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
