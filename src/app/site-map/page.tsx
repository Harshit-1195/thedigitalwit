import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { INVESTMENT, SERVICES, serviceHref, TARGETING } from "@/lib/agency";
import { BLOG_CATEGORIES, BLOG_PATH, categoryHref, postHref } from "@/lib/blog";
import { getPublishedPosts } from "@/lib/blog-data";
import { calculatorHref, SIDES, type Side } from "@/lib/calculators/data";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { NAV_GROUPS, PILLARS } from "@/lib/site";

// A readable sitemap for people. Search engines use /sitemap.xml; this page links to everything
// grouped by section, so visitors (and crawlers) can find any page in two clicks.

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata(
  "/site-map",
  { title: "Sitemap: every page on thedigitalwit", description: "Every page on thedigitalwit in one place: agency services, blog articles by category, free tools, KPI calculators and policies." },
  // Useful for navigation, not a page anyone searches for: keep it out of results, but let crawlers follow its links.
  { noindex: true },
);

type Item = { label: string; href: string };

function Group({ title, href, items, columns = 1 }: { title: string; href?: string; items: Item[]; columns?: 1 | 2 | 3 }) {
  if (items.length === 0) return null;
  const cols = columns === 3 ? "sm:columns-2 lg:columns-3" : columns === 2 ? "sm:columns-2" : "";
  return (
    <section className="break-inside-avoid">
      <h2 className="text-[1.35rem] leading-snug font-extrabold tracking-[-0.015em]">
        {href ? (
          <Link href={href} className="hover:text-accent">
            {title}
          </Link>
        ) : (
          title
        )}
        <span className="ml-2 font-display text-sm font-semibold text-muted">{items.length}</span>
      </h2>
      <ul className={`mt-3 gap-x-8 space-y-2 border-t border-line pt-3 ${cols}`}>
        {items.map((i) => (
          <li key={i.href} className="break-inside-avoid">
            <Link href={i.href} className="text-ink/85 underline-offset-4 hover:text-accent hover:underline">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function calculators(side: Side) {
  const meta = SIDES[side];
  return meta.categories
    .map((cat) => ({
      title: cat.label,
      items: meta.calculators.filter((c) => c.cat === cat.code).map((c) => ({ label: c.name, href: calculatorHref(side, c.id) })),
    }))
    .filter((g) => g.items.length > 0);
}

export default async function SiteMapPage() {
  const posts = (await getPublishedPosts()).filter((p) => !p.noindex);
  const agency: Item[] = [
    { label: "Home", href: "/" },
    { label: "All services", href: "/services" },
    { label: TARGETING.name, href: TARGETING.path },
    { label: INVESTMENT.name, href: INVESTMENT.path },
    { label: "Contact", href: "/contact" },
  ];
  const services: Item[] = SERVICES.map((s) => ({ label: s.name, href: serviceHref(s.slug) }));
  const tools: Item[] = [
    { label: "All free tools", href: "/tools" },
    { label: `${PILLARS.buy.label} calculators`, href: PILLARS.buy.href },
    { label: `${PILLARS.sell.label} calculators`, href: PILLARS.sell.href },
    ...NAV_GROUPS.filter((g) => g.label !== "Knowledge").flatMap((g) => g.links.map((l) => ({ label: l.label, href: l.href }))),
  ];
  const knowledge: Item[] = NAV_GROUPS.filter((g) => g.label === "Knowledge").flatMap((g) => g.links.map((l) => ({ label: l.label, href: l.href })));
  const legal: Item[] = [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of use", href: "/terms" },
    { label: "GDPR and data protection", href: "/gdpr" },
    { label: "Disclaimer", href: "/disclaimer" },
  ];
  const blogGroups = BLOG_CATEGORIES.map((c) => ({
    ...c,
    items: posts.filter((p) => p.category === c.slug).map((p) => ({ label: p.title, href: postHref(p.slug) })),
  })).filter((g) => g.items.length > 0);
  const uncategorised = posts.filter((p) => !BLOG_CATEGORIES.some((c) => c.slug === p.category)).map((p) => ({ label: p.title, href: postHref(p.slug) }));

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/site-map",
          name: "Sitemap",
          description: "Every page on thedigitalwit, grouped by section.",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Sitemap", path: "/site-map" },
          ],
        })}
      />
      <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
        <p className="eyebrow text-accent">Sitemap</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.5rem,7vw,5rem)] leading-[1] font-extrabold tracking-[-0.04em]">Every page, in one place.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">Agency services, blog articles, free tools, calculators and policies, grouped so you can find anything quickly.</p>
        <nav aria-label="Sitemap sections" className="mt-8 flex flex-wrap gap-2">
          {[
            ["Agency", "#agency"],
            ["Blog", "#blog"],
            ["Free tools", "#tools"],
            ["Calculators", "#calculators"],
            ["Policies", "#policies"],
          ].map(([l, h]) => (
            <a key={h} href={h} className="glass inline-flex h-10 items-center rounded-full px-4 font-display text-sm font-semibold hover:text-accent">
              {l}
            </a>
          ))}
        </nav>
      </section>

      <div className="wrap space-y-16 border-t-2 border-ink pt-10 pb-20">
        <div id="agency" className="grid scroll-mt-28 gap-10 md:grid-cols-2">
          <Group title="Agency" items={agency} />
          <Group title="Services" href="/services" items={services} />
        </div>

        {(blogGroups.length > 0 || uncategorised.length > 0) && (
          <div id="blog" className="scroll-mt-28 space-y-10">
            <h2 className="eyebrow text-muted">
              <Link href={BLOG_PATH} className="hover:text-accent">
                Blog
              </Link>
            </h2>
            {blogGroups.map((g) => (
              <Group key={g.slug} title={g.name} href={categoryHref(g.slug)} items={g.items} columns={2} />
            ))}
            <Group title="More articles" items={uncategorised} columns={2} />
          </div>
        )}

        <div id="tools" className="grid scroll-mt-28 gap-10 md:grid-cols-2">
          <Group title="Free tools" href="/tools" items={tools} />
          <Group title="Knowledge" items={knowledge} />
        </div>

        <div id="calculators" className="scroll-mt-28 space-y-10">
          {(["buy", "sell"] as Side[]).map((side) => (
            <div key={side} className="space-y-8">
              <h2 className="eyebrow text-muted">
                <Link href={SIDES[side].hub} className="hover:text-accent">
                  {SIDES[side].label} calculators
                </Link>
              </h2>
              <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
                {calculators(side).map((g) => (
                  <Group key={g.title} title={g.title} items={g.items} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div id="policies" className="scroll-mt-28">
          <Group title="Policies" items={legal} columns={2} />
        </div>

        <p className="text-sm text-muted">
          Search engines: the machine-readable sitemap is at{" "}
          <a href="/sitemap.xml" className="underline underline-offset-4">
            /sitemap.xml
          </a>
          .
        </p>
      </div>
    </>
  );
}
