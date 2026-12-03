import Link from "next/link";
import { BLOG_CATEGORIES, BLOG_PATH, categoryHref, postHref, type BlogSummary } from "@/lib/blog";
import { PostMeta } from "./PostMeta";

/** A post on the blog index and category pages. */
export function PostCard({ post, eager = false }: { post: BlogSummary; eager?: boolean }) {
  return (
    <Link href={postHref(post.slug)} className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-0.5">
      {post.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.cover_image_url} alt={post.cover_image_alt} loading={eager ? "eager" : "lazy"} decoding="async" className="aspect-[1200/630] w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <PostMeta post={post} showAuthor />
        <h2 className="mt-4 text-[1.45rem] leading-[1.2] font-extrabold tracking-[-0.015em] group-hover:text-accent sm:text-[1.6rem]">{post.title}</h2>
        <p className="mt-3 text-muted">{post.description}</p>
        <span className="mt-auto pt-6 font-display text-sm font-semibold text-accent-strong">
          Read article <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

/** Category filter pills. Only categories that have posts are shown. */
export function CategoryNav({ posts, active }: { posts: BlogSummary[]; active?: string }) {
  const used = BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c.slug));
  if (used.length === 0) return null;
  const pill = "inline-flex h-10 items-center rounded-full px-4 font-display text-sm font-semibold";
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
      <Link href={BLOG_PATH} aria-current={!active ? "page" : undefined} className={`${pill} ${!active ? "bg-ink text-white" : "glass hover:text-accent"}`}>
        All
      </Link>
      {used.map((c) => (
        <Link key={c.slug} href={categoryHref(c.slug)} aria-current={active === c.slug ? "page" : undefined} className={`${pill} ${active === c.slug ? "bg-ink text-white" : "glass hover:text-accent"}`}>
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
