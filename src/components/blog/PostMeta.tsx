import { formatPostDate, type BlogSummary } from "@/lib/blog";

/** Date and tags line, shared by the blog index cards and the post header. */
export function PostMeta({ post, minutes }: { post: BlogSummary; minutes?: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      {post.published_at && (
        <time dateTime={post.published_at} className="font-display font-semibold text-muted">
          {formatPostDate(post.published_at)}
        </time>
      )}
      {minutes !== undefined && <span className="font-display font-semibold text-muted">· {minutes} min read</span>}
      {post.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {post.tags.map((t) => (
            <li key={t} className="rounded-full bg-accent-soft px-2.5 py-0.5 font-display text-xs font-semibold">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
