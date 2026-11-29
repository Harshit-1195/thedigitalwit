import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/agency/ContactCta";
import { Definition, Faq } from "@/components/agency/Faq";
import { JsonLd } from "@/components/JsonLd";
import { LogoRow } from "@/components/agency/LogoRow";
import type { LineArtIcon } from "@/components/LineArt";
import { ScrollPhoto } from "@/components/ScrollPhoto";
import { getService, mediaOwnersFor, platformsFor, REGIONS, SERVICES, serviceHref, TARGETING } from "@/lib/agency";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const PHOTO: Record<string, { src: string; alt: string; icon: LineArtIcon }> = {
  "programmatic": { src: "/photos/programmatic-data.jpg", alt: "Charts and campaign analytics on paper, phone and laptop", icon: "chart" },
  "social": { src: "/photos/social-phone.jpg", alt: "A young woman scrolling her social feed on her phone", icon: "phone" },
  "ctv": { src: "/photos/ctv-family.jpg", alt: "A family relaxing on the sofa watching streaming TV together", icon: "tv" },
  "audio": { src: "/photos/audio-headphones.jpg", alt: "A smiling woman enjoying music on her headphones", icon: "headphones" },
  "retail-media": { src: "/photos/retail-shopping.jpg", alt: "A woman shopping online on her laptop with a card in hand", icon: "bag" },
  "dooh": { src: "/photos/dooh-billboard.jpg", alt: "A giant 3D digital billboard lighting up a city plaza at night", icon: "billboard" },
  "earned-media": { src: "/photos/earned-creator.jpg", alt: "A smiling creator filming a video with a ring light", icon: "megaphone" },
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMetadata(serviceHref(s.slug), { title: s.seoTitle, description: s.seoDescription }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  const owners = mediaOwnersFor(s.slug);
  const platforms = platformsFor(s.slug);
  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <section className="wrap relative pt-10 pb-10 sm:pt-14 lg:pt-16">
        {PHOTO[s.slug] && (
          <ScrollPhoto {...PHOTO[s.slug]} preload sizes="22vw" className="absolute top-44 right-[4%] hidden aspect-[4/5] w-[clamp(15rem,20vw,19rem)] xl:block" />
        )}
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
        <p className="eyebrow mt-8 text-red">{s.name}</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.5rem,7vw,5.75rem)] xl:max-w-[min(64rem,calc(100%-22rem))] leading-[0.92] font-extrabold tracking-[-0.055em]">{s.headline}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{s.intro}</p>
        <div className="mt-10">
          <Definition {...s.definition} />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/contact?service=${s.slug}`} className="inline-flex h-14 items-center justify-between gap-6 rounded-full bg-red px-6 font-display font-semibold text-white hover:bg-red-strong">
            Get a proposal for {s.name} <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <div className="wrap grid gap-5 border-t-2 border-ink pt-10 pb-16 lg:grid-cols-2">
        {[s.buy, s.target].map((block) => (
          <section key={block.title} className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold">{block.title}</h2>
            <ul className="list-square mt-5 space-y-3 pl-5 leading-relaxed">
              {block.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="glass rounded-3xl p-6 sm:p-8 lg:col-span-2">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-extrabold">{s.measure.title}</h2>
              <p className="mt-3 text-muted">{s.measure.intro}</p>
              <p className="mt-3 text-sm text-muted">Each metric links to our free calculator, so you can check the math yourself.</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {s.measure.kpis.map((k) => (
                <li key={k.label}>
                  <Link href={k.href} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 font-display text-sm font-semibold shadow-sm hover:text-red">
                    {k.label} <span aria-hidden>↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {s.tool && (
            <p className="mt-8 border-t border-line pt-5 text-sm">
              <span className="eyebrow mr-2 text-red">Free tool</span>
              <Link href={s.tool.href} className="font-display font-semibold underline underline-offset-4 hover:text-red">
                {s.tool.label}
              </Link>
              <span className="text-muted">: {s.tool.blurb}</span>
            </p>
          )}
        </section>
      </div>

      {(platforms.length > 0 || owners) && (
        <section aria-labelledby="owners-h" className="wrap pb-16">
          <h2 id="owners-h" className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">
            {s.slug === "earned-media" ? "Where your story can run" : owners ? "Where your ads can run" : "Platforms we buy on"}
          </h2>
          {owners && <p className="mt-3 max-w-2xl text-muted">{owners.blurb}</p>}
          <div className="glass mt-6 divide-y divide-line rounded-3xl">
            {owners && (
              <div className="p-6 sm:p-8">
                <p className="eyebrow mb-5 text-muted">{s.slug === "earned-media" ? "Newsrooms and publishers" : "Premium media"}</p>
                <LogoRow items={owners.items} />
              </div>
            )}
            {platforms.length > 0 && (
              <div className="p-6 sm:p-8">
                <p className="eyebrow mb-5 text-muted">{s.slug === "social" ? "Platforms" : s.slug === "earned-media" ? "Content distribution and social platforms" : "Buying, data and verification platforms"}</p>
                <LogoRow items={platforms} />
              </div>
            )}
          </div>
        </section>
      )}

      <Faq faqs={s.faqs} />
      <p className="wrap -mt-8 pb-16 text-sm text-muted">
        Available across {REGIONS.map((r) => r.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, with{" "}
        <Link href={TARGETING.path} className="font-semibold text-ink underline underline-offset-4 hover:text-red">
          precise audience and geotargeting
        </Link>{" "}
        on every campaign.
      </p>

      <section aria-labelledby="more-h" className="wrap pb-16">
        <h2 id="more-h" className="eyebrow text-muted">
          Other services
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={serviceHref(o.slug)} className="glass inline-flex h-11 items-center rounded-full px-5 font-display text-sm font-semibold hover:text-red">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta title={`Ready to talk ${s.name}?`} />
    </>
  );
}
