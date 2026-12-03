import type { Metadata } from "next";
import Link from "next/link";
import { EditorGate } from "@/components/blog/admin/EditorGate";
import { PlannedPosts } from "@/components/blog/admin/PlannedPosts";
import { plannedPosts, PLANNED_TOTAL } from "@/content/blog";
import { BLOG_AUTHOR } from "@/content/blog/author";
import { formatPostDate, postHref, type BlogSummary } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";

export const metadata: Metadata = { title: "Posts" };

export default async function AdminBlogPage() {
  const session = await getEditorSession();
  if (!session.ok) return <EditorGate reason={session.reason} next="/admin/blog" />;

  const { data, error } = await session.supabase
    .from("blog_posts")
    .select("id,slug,title,status,published_at,updated_at,noindex")
    .order("updated_at", { ascending: false });
  const posts = (data ?? []) as Pick<BlogSummary, "id" | "slug" | "title" | "status" | "published_at" | "updated_at" | "noindex">[];
  const now = Date.now();
  const planned = plannedPosts();
  const plannedSlugs = new Set(planned.map((p) => p.slug));
  const haveSlugs = new Set(posts.map((p) => p.slug));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">Blog CMS</p>
          <h1 className="mt-3 text-[clamp(2.5rem,6vw,4rem)] font-extrabold">Posts</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/leads" className="glass inline-flex h-11 items-center rounded-full px-5 font-display text-sm font-semibold">
            Enquiries
          </Link>
          <Link href="/admin/blog/new" className="inline-flex h-11 items-center rounded-full bg-accent px-6 font-display font-semibold text-on-accent hover:bg-accent-strong">
            New post
          </Link>
        </div>
      </div>

      <PlannedPosts
        ready={planned.length}
        total={PLANNED_TOTAL}
        notImported={planned.filter((p) => !haveSlugs.has(p.slug)).length}
        drafts={posts.filter((p) => plannedSlugs.has(p.slug) && p.status === "draft").length}
        authorSet={Boolean(BLOG_AUTHOR.name.trim())}
      />

      {error && <p className="mt-6 rounded-2xl bg-red-soft px-4 py-3 text-sm">Couldn&rsquo;t load posts: {error.message}</p>}

      {posts.length === 0 && !error ? (
        <p className="mt-10 text-muted">No posts yet. Start with &ldquo;New post&rdquo;.</p>
      ) : (
        <ul className="glass mt-8 divide-y divide-line overflow-hidden rounded-3xl">
          {posts.map((p) => {
            const scheduled = p.status === "published" && p.published_at && Date.parse(p.published_at) > now;
            const label = p.status === "draft" ? "Draft" : scheduled ? "Scheduled" : "Live";
            return (
              <li key={p.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-display text-xs font-semibold ${label === "Live" ? "bg-accent text-on-accent" : "bg-ink/10"}`}
                    >
                      {label}
                    </span>
                    {p.noindex && <span className="rounded-full bg-red-soft px-2.5 py-0.5 font-display text-xs font-semibold">noindex</span>}
                  </div>
                  <Link href={`/admin/blog/${p.id}`} className="mt-2 block truncate font-display text-lg font-bold hover:text-accent">
                    {p.title}
                  </Link>
                  <p className="text-sm text-muted">
                    /blog/{p.slug} · edited {formatPostDate(p.updated_at)}
                    {p.published_at && ` · published ${formatPostDate(p.published_at)}`}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link href={`/admin/blog/${p.id}`} className="glass inline-flex h-10 items-center rounded-full px-4 font-display text-sm font-semibold">
                    Edit
                  </Link>
                  {label === "Live" && (
                    <Link href={postHref(p.slug)} target="_blank" className="glass inline-flex h-10 items-center rounded-full px-4 font-display text-sm font-semibold">
                      View <span aria-hidden>&nbsp;↗</span>
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
