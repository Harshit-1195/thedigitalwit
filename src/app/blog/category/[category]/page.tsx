import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryNav, PostCard } from "@/components/blog/PostCard";
import { BLOG_CATEGORIES, BLOG_PATH, categoryHref } from "@/lib/blog";
import { getPublishedPosts } from "@/lib/blog-data";
import { JsonLd } from "@/components/JsonLd";
import { blogCategoryJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === category);
  if (!c) return {};
  const posts = (await getPublishedPosts()).filter(
    (p) => p.category === c.slug,
  );
  // An empty category is a thin page: keep it out of search until it has posts.
  return pageMetadata(
    categoryHref(c.slug),
    { title: `${c.name}: media buying blog`, description: c.blurb },
    { noindex: posts.length === 0 },
  );
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === category);
  if (!c) notFound();
  const all = await getPublishedPosts();
  const posts = all.filter((p) => p.category === c.slug);
  return (
    <>
      <JsonLd data={blogCategoryJsonLd(c, posts)} />
      <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-muted">
            <li>
              <Link
                href={BLOG_PATH}
                className="text-accent hover:underline hover:underline-offset-4"
              >
                Blog
              </Link>
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.055em]">
          {c.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          {c.blurb}
        </p>
      </section>
      <div className="wrap border-t-2 border-ink pt-8 pb-20">
        <CategoryNav posts={all} active={c.slug} />
        {posts.length === 0 ? (
          <p className="mt-8 text-muted">No articles in this category yet.</p>
        ) : (
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.id}>
                <PostCard post={p} eager={i < 3} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
