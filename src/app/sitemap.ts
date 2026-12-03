import type { MetadataRoute } from "next";
import { BLOG_CATEGORIES, categoryHref, lastModified, postHref } from "@/lib/blog";
import { getPublishedPosts } from "@/lib/blog-data";
import { calculatorHref, SIDES, type Side } from "@/lib/calculators/data";
import { photosForPath } from "@/lib/photos";
import { ALL_PAGES, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ALL_PAGES.filter((p) => p.href !== "/saved" && p.href !== "/login").map((p) => p.href);
  const calculators = (["buy", "sell"] as Side[]).flatMap((side) => SIDES[side].calculators.map((c) => calculatorHref(side, c.id)));
  const fixed = [...pages, ...calculators].map<MetadataRoute.Sitemap[number]>((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.includes("/calculators/") ? 0.6 : 0.8,
    // Image sitemap: tells Google which photos belong to which page.
    ...(photosForPath(path).length > 0 && { images: photosForPath(path).map((ph) => `${SITE_URL}${ph.src}`) }),
  }));
  // Posts marked noindex stay out: a sitemap should list only pages you want indexed.
  const posts = (await getPublishedPosts())
    .filter((p) => !p.noindex)
    .map<MetadataRoute.Sitemap[number]>((p) => ({ url: `${SITE_URL}${postHref(p.slug)}`, lastModified: lastModified(p), changeFrequency: "monthly", priority: 0.7 }));
  // Category pages that have at least one indexable post.
  const live = (await getPublishedPosts()).filter((p) => !p.noindex);
  const categories = BLOG_CATEGORIES.filter((c) => live.some((p) => p.category === c.slug)).map<MetadataRoute.Sitemap[number]>((c) => ({
    url: `${SITE_URL}${categoryHref(c.slug)}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  return [...fixed, ...posts, ...categories];
}
