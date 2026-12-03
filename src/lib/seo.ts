import type { Metadata } from "next";
import { INVESTMENT_PHOTOS, PHOTOS, SERVICE_PHOTOS, TARGETING_PHOTOS, type Photo } from "./photos";
import { BLOG_PATH, categoryHref, categoryName, lastModified, postHref, wordCount, type BlogPost, type BlogSummary } from "./blog";
import { calculatorHref, getCategory, oneLiner, SIDES, type Side } from "./calculators/data";
import type { Calculator } from "./calculators/types";
import { HOME_FAQS, INVESTMENT, PLATFORMS, REGIONS, SERVICES, serviceHref, TARGETING, type Service } from "./agency";
import { ALL_PAGES, SITE, SITE_URL } from "./site";

// Search and share metadata shared by every page, plus schema.org JSON-LD builders.

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}: media buying agency and free advertising tools` };

export const BASE_OPEN_GRAPH = { type: "website", siteName: SITE.name, locale: "en_US" } as const;

type ArticleMeta = { published: string; modified?: string; tags: string[]; authors: string[]; image?: { url: string; alt: string } };

/**
 * Adds the canonical URL, Open Graph and Twitter card fields to a page's metadata.
 * A page-level `openGraph` replaces the layout's wholesale (image included), so it is rebuilt in full here.
 */
/** Lets Google show large image previews (Search, Images and Discover) for every indexable page. */
const LARGE_PREVIEWS = { index: true, follow: true, "max-image-preview": "large", googleBot: { index: true, follow: true, "max-image-preview": "large" } } as const;

export function pageMetadata(
  path: string,
  meta: Metadata,
  { noindex = false, article, photo }: { noindex?: boolean; article?: ArticleMeta; photo?: Photo } = {},
): Metadata {
  const pageImage = photo ? { url: photo.src, width: photo.width, height: photo.height, alt: photo.alt } : OG_IMAGE;
  const image = article?.image ?? pageImage;
  return {
    ...meta,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...BASE_OPEN_GRAPH,
          type: "article",
          url: path,
          images: [image],
          publishedTime: article.published,
          modifiedTime: article.modified,
          authors: article.authors,
          tags: article.tags,
        }
      : { ...BASE_OPEN_GRAPH, url: path, images: [pageImage] },
    twitter: { card: "summary_large_image", images: [image.url] },
    robots: noindex ? { index: false, follow: true } : LARGE_PREVIEWS,
  };
}

const imageObject = (ph: Photo) => ({ "@type": "ImageObject", url: `${SITE_URL}${ph.src}`, contentUrl: `${SITE_URL}${ph.src}`, width: ph.width, height: ph.height, caption: ph.caption, description: ph.alt });

const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const PUBLISHER = { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE.name, url: `${SITE_URL}/`, logo: `${SITE_URL}/icon.svg` };

const FREE_OFFER = { "@type": "Offer", price: "0", priceCurrency: "USD" };

const LOGO = { "@type": "ImageObject", "@id": `${SITE_URL}/#logo`, url: `${SITE_URL}/logo.png`, contentUrl: `${SITE_URL}/logo.png`, width: 512, height: 512, caption: SITE.name };

/** The organisation behind the site, in full. Pages reference it by @id. */
function organization() {
  return {
    ...PUBLISHER,
    logo: LOGO,
    image: { "@id": LOGO["@id"] },
    description: SITE.tagline,
    email: SITE.contactEmail,
    slogan: "Media that finds the buyer.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.contactEmail,
        url: abs("/contact"),
        areaServed: ["Americas", "Europe", "GCC", "Asia", "CIS"],
        availableLanguage: ["English", "Arabic"],
      },
    ],
    knowsAbout: ["Media buying", "Media planning", "Programmatic advertising", "Paid social", "Growth marketing", "Connected TV advertising", "Digital audio advertising", "Retail media", "Digital out-of-home advertising", "Earned media", "Geotargeting", "Marketing measurement"],
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: SITE.name, url: `${SITE_URL}/`, description: SITE.tagline, publisher: { "@id": PUBLISHER["@id"] }, inLanguage: "en" },
    ],
  };
}

function breadcrumbs(items: { name: string; path: string }[]) {
  const last = items[items.length - 1]?.path ?? "/";
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(last)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

function webApp(name: string, path: string, description: string) {
  return {
    "@type": "WebApplication",
    name,
    url: abs(path),
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: FREE_OFFER,
    publisher: { "@id": PUBLISHER["@id"] },
  };
}

export function calculatorJsonLd(side: Side, calc: Calculator) {
  const meta = SIDES[side];
  const path = calculatorHref(side, calc.id);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...webApp(`${calc.name} calculator`, path, oneLiner(calc)), applicationSubCategory: getCategory(side, calc.cat).label },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: `${meta.label} calculators`, path: meta.hub },
        { name: calc.name, path },
      ]),
    ],
  };
}

/** For the tool pages listed in the site navigation (GTM Generator, Media Mix Model, ...). */
export function toolJsonLd(path: string) {
  const link = ALL_PAGES.find((p) => p.href === path);
  if (!link) throw new Error(`No nav entry for ${path}`);
  return {
    "@context": "https://schema.org",
    "@graph": [webApp(link.label, path, link.blurb), breadcrumbs([{ name: "Home", path: "/" }, { name: link.label, path }])],
  };
}

/**
 * A page entry (WebPage or a subtype) tied to the site and its breadcrumb trail, for pages without a
 * more specific schema. `items` adds an ItemList of the pages it links to, for hub pages.
 */
export function pageJsonLd({
  path,
  name,
  description,
  type = "WebPage",
  crumbs,
  items,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ContactPage" | "CollectionPage" | "AboutPage";
  crumbs: { name: string; path: string }[];
  items?: { name: string; path: string }[];
}) {
  const trail = breadcrumbs(crumbs);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${abs(path)}#webpage`,
        url: abs(path),
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#site` },
        about: { "@id": PUBLISHER["@id"] },
        breadcrumb: { "@id": trail["@id"] },
        ...(items?.length && {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: items.length,
            itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
          },
        }),
      },
      trail,
    ],
  };
}

export function blogIndexJsonLd(posts: BlogSummary[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${abs(BLOG_PATH)}#blog`,
        name: `${SITE.name} blog`,
        url: abs(BLOG_PATH),
        publisher: { "@id": PUBLISHER["@id"] },
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(postHref(p.slug)), datePublished: p.published_at })),
      },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: BLOG_PATH }]),
    ],
  };
}

/** BlogPosting per Google's Article structured data guidance: headline, images, dates and a named author. */
export function blogPostJsonLd(post: BlogPost) {
  const path = postHref(post.slug);
  const author = {
    "@type": "Person",
    "@id": `${SITE_URL}/#author-${post.author_name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name: post.author_name,
    worksFor: { "@id": PUBLISHER["@id"] },
    ...(post.author_url ? { url: post.author_url } : {}),
    ...(post.author_role ? { jobTitle: post.author_role } : {}),
    ...(post.author_bio ? { description: post.author_bio } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url: abs(path),
        mainEntityOfPage: abs(path),
        image: post.cover_image_url
          ? [
              {
                "@type": "ImageObject",
                url: post.cover_image_url,
                caption: post.cover_image_alt || post.title,
                // Covers uploaded through the editorial plan are 1600×840.
                ...(post.cover_image_url.includes("/blog-covers/") && { width: 1600, height: 840 }),
              },
            ]
          : [abs("/opengraph-image")],
        thumbnailUrl: post.cover_image_url ?? undefined,
        datePublished: post.published_at,
        dateModified: lastModified(post),
        author: post.author_name ? [author] : [{ "@id": PUBLISHER["@id"] }],
        breadcrumb: { "@id": `${abs(path)}#breadcrumb` },
        publisher: { "@id": PUBLISHER["@id"] },
        keywords: post.tags.join(", "),
        ...(categoryName(post.category) && { articleSection: categoryName(post.category) }),
        wordCount: wordCount(post.body),
        inLanguage: "en",
        isPartOf: { "@id": `${abs(BLOG_PATH)}#blog` },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Blog", path: BLOG_PATH },
        ...(categoryName(post.category) ? [{ name: categoryName(post.category), path: categoryHref(post.category) }] : []),
        { name: post.title, path },
      ]),
    ],
  };
}

/* ---------------- Agency ---------------- */

const AREAS = REGIONS.map((r) => ({ "@type": "Place", name: r.name }));

/** Question-and-answer markup. Google shows FAQ rich results only for some sites, but answer engines and AI assistants read it. */
function faqPage(path: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Homepage: the agency as a ProfessionalService offering each channel. */
export function agencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#agency`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        description: SITE.tagline,
        email: SITE.contactEmail,
        parentOrganization: { "@id": PUBLISHER["@id"] },
        areaServed: AREAS,
        image: [imageObject(PHOTOS.ctvFamily), imageObject(PHOTOS.london), imageObject(PHOTOS.dubai), imageObject(PHOTOS.newYork)],
        slogan: "Media that finds the buyer.",
        knowsAbout: [
          ...SERVICES.map((s) => s.name),
          "Media buying",
          "Media planning",
          "Geotargeting",
          "Geofencing",
          "Audience targeting",
          "Contextual targeting",
          "Account-based marketing",
          "Marketing data and AI",
          "Media investment management",
          "Marketing budget allocation",
          ...PLATFORMS.flatMap((g) => g.items.map((i) => i.name)),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Media buying services",
          itemListElement: [
            ...SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.seoTitle, url: abs(serviceHref(s.slug)) } })),
            { "@type": "Offer", itemOffered: { "@type": "Service", name: TARGETING.name, url: abs(TARGETING.path) } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: INVESTMENT.seoTitle, url: abs(INVESTMENT.path) } },
          ],
        },
      },
      faqPage("/", HOME_FAQS),
    ],
  };
}

export function servicesIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Media buying services",
        itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(serviceHref(s.slug)) })),
      },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
    ],
  };
}

export function serviceJsonLd(s: Service) {
  const path = serviceHref(s.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.seoTitle,
        serviceType: s.name,
        description: `${s.definition.a} ${s.intro}`,
        url: abs(path),
        provider: { "@id": PUBLISHER["@id"] },
        areaServed: AREAS,
        ...(SERVICE_PHOTOS[s.slug] && { image: [imageObject(SERVICE_PHOTOS[s.slug].banner), imageObject(SERVICE_PHOTOS[s.slug].hero)] }),
      },
      faqPage(path, [s.definition, ...s.faqs]),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: s.name, path },
      ]),
    ],
  };
}

export function targetingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: TARGETING.seoTitle,
        serviceType: "Ad targeting and geotargeting",
        description: `${TARGETING.definition.a} ${TARGETING.intro}`,
        url: abs(TARGETING.path),
        provider: { "@id": PUBLISHER["@id"] },
        areaServed: AREAS,
        image: [imageObject(TARGETING_PHOTOS.banner), imageObject(TARGETING_PHOTOS.hero)],
      },
      faqPage(TARGETING.path, [TARGETING.definition, ...TARGETING.faqs]),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: TARGETING.name, path: TARGETING.path },
      ]),
    ],
  };
}

export function investmentJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: INVESTMENT.seoTitle,
        serviceType: "Media investment management",
        description: `${INVESTMENT.definition.a} ${INVESTMENT.intro}`,
        url: abs(INVESTMENT.path),
        provider: { "@id": PUBLISHER["@id"] },
        areaServed: AREAS,
        image: [imageObject(INVESTMENT_PHOTOS.banner), imageObject(INVESTMENT_PHOTOS.hero)],
      },
      faqPage(INVESTMENT.path, [INVESTMENT.definition, ...INVESTMENT.faqs]),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: INVESTMENT.name, path: INVESTMENT.path },
      ]),
    ],
  };
}

export function blogCategoryJsonLd(category: { slug: string; name: string; blurb: string }, posts: BlogSummary[]) {
  const path = categoryHref(category.slug);
  return pageJsonLd({
    path,
    name: `${category.name}: media buying blog`,
    description: category.blurb,
    type: "CollectionPage",
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: BLOG_PATH },
      { name: category.name, path },
    ],
    items: posts.map((p) => ({ name: p.title, path: postHref(p.slug) })),
  });
}
