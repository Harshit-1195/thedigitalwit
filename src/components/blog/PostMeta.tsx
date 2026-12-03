import Link from "next/link";
import { categoryHref, categoryName, formatPostDate, type BlogSummary } from "@/lib/blog";

/**
 * Byline row shared by blog cards and the post header: category, author, date, reading time and the top three tags.
 * `minutes` overrides the stored reading time (the post page computes it from the body it already has).
 */
export function PostMeta({ post, minutes, showAuthor = false, linkCategory = false, center = false }: { post: BlogSummary; minutes?: number; showAuthor?: boolean; linkCategory?: boolean; center?: boolean }) {
  const mins = minutes ?? (post.reading_minutes > 0 ? post.reading_minutes : undefined);
  const cat = categoryName(post.category);
  const parts = [
    showAuthor && post.author_name ? <span key="a">{post.author_name}</span> : null,
    post.published_at ? (
      <time key="d" dateTime={post.published_at}>
        {formatPostDate(post.published_at)}
      </time>
    ) : null,
    mins ? <span key="m">{mins} min read</span> : null,
  ].filter(Boolean);

  return (
    <div className="space-y-3 text-sm">
      <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-display font-semibold text-muted ${center ? "justify-center" : ""}`}>
        {cat &&
          (linkCategory ? (
            <Link href={categoryHref(post.category)} className="mr-1 rounded-full bg-ink px-3 py-1 text-xs text-white hover:bg-accent-strong">
              {cat}
            </Link>
          ) : (
            <span className="mr-1 rounded-full bg-ink px-3 py-1 text-xs text-white">{cat}</span>
          ))}
        {parts.map((p, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>·</span>}
            {p}
          </span>
        ))}
      </div>
      {post.tags.length > 0 && (
        <ul className={`flex flex-wrap gap-1.5 ${center ? "justify-center" : ""}`} aria-label="Tags">
          {post.tags.slice(0, 3).map((t) => (
            <li key={t} className="rounded-full bg-accent-soft px-2.5 py-0.5 font-display text-xs font-semibold">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
