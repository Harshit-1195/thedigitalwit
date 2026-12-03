import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Markdown } from "@/components/blog/Markdown";
import { PostMeta } from "@/components/blog/PostMeta";
import { PreferredSourceButton, PreferredSourceCard } from "@/components/blog/PreferredSource";
import { BLOG_PATH, categoryHref, categoryName, formatPostDate, postHref, readingMinutes } from "@/lib/blog";
import { getPublishedPost, getPublishedPosts } from "@/lib/blog-data";
import { blogPostJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Posts published after the build render on first visit, then stay cached until an editor saves.
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post || !post.published_at) return {};
  return pageMetadata(
    postHref(post.slug),
    { title: { absolute: post.seo_title || post.title }, description: post.description, authors: post.author_name ? [{ name: post.author_name, url: post.author_url ?? undefined }] : undefined },
    {
      noindex: post.noindex,
      article: {
        published: post.published_at,
        modified: post.modified_at ?? undefined,
        tags: post.tags,
        authors: post.author_url ? [post.author_url] : post.author_name ? [post.author_name] : [],
        image: post.cover_image_url ? { url: post.cover_image_url, alt: post.cover_image_alt } : undefined,
      },
    },
  );
}

export default async function PostPage({ params }: Props) {
  const post = await getPublishedPost((await params).slug);
  if (!post || !post.published_at) notFound();
  const others = (await getPublishedPosts()).filter((p) => p.slug !== post.slug);
  const more = [...others.filter((p) => p.category && p.category === post.category), ...others.filter((p) => !p.category || p.category !== post.category)].slice(0, 3);

  return (
    <>
      <JsonLd data={blogPostJsonLd(post)} />
      <article>
        <header className="wrap pt-10 pb-10 text-center sm:pt-14 lg:pt-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-2 font-display text-sm font-semibold text-muted">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={BLOG_PATH} className="text-accent hover:underline hover:underline-offset-4">
                  Blog
                </Link>
              </li>
              {categoryName(post.category) && (
                <>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href={categoryHref(post.category)} className="text-accent hover:underline hover:underline-offset-4">
                      {categoryName(post.category)}
                    </Link>
                  </li>
                </>
              )}
            </ol>
          </nav>
          <h1 className="mx-auto mt-6 max-w-4xl text-balance text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">{post.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl">{post.description}</p>
          <div className="mt-6 space-y-3">
            {post.author_name && (
              <p className="font-display font-semibold">
                By{" "}
                {post.author_url ? (
                  <a href={post.author_url} rel="author noopener" target="_blank" className="text-accent-strong underline underline-offset-4 hover:text-accent">
                    {post.author_name}
                  </a>
                ) : (
                  post.author_name
                )}
                {post.author_role && <span className="font-normal text-muted">, {post.author_role}</span>}
              </p>
            )}
            <PostMeta post={post} minutes={readingMinutes(post.body)} linkCategory center />
            <div className="pt-2">
              <PreferredSourceButton />
            </div>
            {post.modified_at && (
              <p className="text-sm text-muted">
                Updated <time dateTime={post.modified_at}>{formatPostDate(post.modified_at)}</time>
              </p>
            )}
          </div>
        </header>

        {post.cover_image_url && (
          <div className="wrap flex justify-center pb-8">
            {/* Above the fold: load eagerly with high priority (Largest Contentful Paint). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover_image_url}
              alt={post.cover_image_alt}
              fetchPriority="high"
              decoding="async"
              className="aspect-[1200/630] w-full max-w-5xl rounded-3xl object-cover"
            />
          </div>
        )}

        <div className="wrap border-t-2 border-ink pt-6 pb-12">
          <div className="mx-auto max-w-3xl min-w-0 text-lg leading-relaxed">
            <Markdown>{post.body}</Markdown>
            <PreferredSourceCard className="mt-14" />
          </div>

          {post.author_name && (post.author_bio || post.author_role) && (
            <section aria-labelledby="author-h" className="glass mx-auto mt-14 max-w-3xl rounded-3xl p-6 sm:p-7">
              <p className="eyebrow text-accent">About the author</p>
              <h2 id="author-h" className="mt-2 text-2xl font-extrabold">
                {post.author_name}
              </h2>
              {post.author_role && <p className="mt-1 font-display font-semibold text-muted">{post.author_role}</p>}
              {post.author_bio && <p className="mt-3 leading-relaxed">{post.author_bio}</p>}
              {post.author_url && (
                <a href={post.author_url} rel="author noopener" target="_blank" className="mt-4 inline-block font-display text-sm font-semibold text-accent-strong underline underline-offset-4">
                  Profile <span aria-hidden>↗</span>
                </a>
              )}
            </section>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <aside aria-labelledby="more-h" className="wrap pb-20">
          <div className="mx-auto max-w-6xl">
          <h2 id="more-h" className="eyebrow text-muted">
            More from the blog
          </h2>
          <ul className="mt-4 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.id}>
                <Link href={postHref(p.slug)} className="glass group block h-full rounded-3xl p-6">
                  <PostMeta post={p} showAuthor />
                  <p className="mt-3 font-display text-xl leading-[1.25] font-extrabold tracking-[-0.015em] group-hover:text-accent">{p.title}</p>
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </aside>
      )}
    </>
  );
}
