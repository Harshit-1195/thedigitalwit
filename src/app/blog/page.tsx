import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CategoryNav, PostCard } from "@/components/blog/PostCard";
import { PreferredSourceButton } from "@/components/blog/PreferredSource";
import { BLOG_PATH } from "@/lib/blog";
import { getPublishedPosts } from "@/lib/blog-data";
import { blogIndexJsonLd, pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

const base = pageMetadata(BLOG_PATH, {
  title: "Media buying blog: guides, measurement and industry news",
  description: "Practical guides to programmatic, social, search, CTV, audio, retail media and DOOH, plus measurement, case studies and industry news.",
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
          Practical guides to every media channel, measurement that finance trusts, case studies and the industry news
          that changes how media is bought.
        </p>
        <PreferredSourceButton className="mt-6" />
      </section>

      <div className="wrap border-t-2 border-ink pt-8 pb-20">
        <CategoryNav posts={posts} />
        {posts.length === 0 ? (
          <p className="mt-8 text-muted">No articles yet. Check back soon.</p>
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
