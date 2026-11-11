import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PostMeta } from "@/components/blog/PostMeta";
import { BLOG_PATH, postHref } from "@/lib/blog";
import { getPublishedPosts } from "@/lib/blog-data";
import { blogIndexJsonLd, pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

const base = pageMetadata(BLOG_PATH, {
  title: "Blog: digital advertising metrics, explained",
  description: "Practical articles on ad metrics, media pricing and planning, each linked to a free calculator you can try.",
});

export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, types: { "application/rss+xml": `${BLOG_PATH}/rss.xml` } },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <JsonLd data={blogIndexJsonLd(posts)} />
      <section className="wrap pt-12 pb-10 sm:pt-16 lg:pt-20">
        <p className="eyebrow text-accent">Knowledge</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">
          The <span className="text-accent">blog.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          Practical articles on ad metrics, pricing and planning. Each one links to the calculators, so you can run the
          numbers as you read.
        </p>
      </section>

      <div className="wrap border-t-2 border-ink pt-10 pb-20">
        {posts.length === 0 ? (
          <p className="text-muted">No articles yet. Check back soon.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.id}>
                <Link href={postHref(p.slug)} className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-0.5">
                  {p.cover_image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.cover_image_url}
                      alt={p.cover_image_alt}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[1200/630] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <PostMeta post={p} />
                    <h2 className="mt-4 text-2xl font-extrabold group-hover:text-accent sm:text-[1.75rem]">{p.title}</h2>
                    <p className="mt-3 text-muted">{p.description}</p>
                    <span className="mt-auto pt-6 font-display text-sm font-semibold text-accent-strong">
                      Read article <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
