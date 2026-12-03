"use server";

import { updateTag } from "next/cache";
import { BLOG_CATEGORIES, BLOG_TAG, readingMinutes, SLUG_RE, type BlogPost, type PostDraft } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";
import { blockingErrors } from "@/lib/blog-seo";

export type SaveIntent = "save" | "publish" | "unpublish";
export type SaveResult = { ok: true; post: BlogPost } | { ok: false; error: string };

const httpsOrNull = (v: string | null | undefined) => {
  const s = (v ?? "").trim();
  return s.startsWith("https://") ? s : null;
};

/** An ISO date string, or null if missing or unparseable. */
function validDate(v: string | null | undefined) {
  if (!v) return null;
  const t = Date.parse(v);
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

/** Trims and bounds every field so the database checks never see surprising input. */
function clean(d: PostDraft): PostDraft {
  return {
    slug: d.slug.trim().toLowerCase(),
    title: d.title.trim().slice(0, 150),
    seo_title: d.seo_title?.trim().slice(0, 80) || null,
    description: d.description.trim().slice(0, 300),
    body: d.body.slice(0, 200000),
    tags: [...new Set(d.tags.map((t) => t.trim()).filter(Boolean))].slice(0, 8).map((t) => t.slice(0, 40)),
    category: BLOG_CATEGORIES.some((c) => c.slug === d.category) ? d.category : "",
    published_at: validDate(d.published_at),
    cover_image_url: httpsOrNull(d.cover_image_url),
    cover_image_alt: d.cover_image_alt.trim().slice(0, 250),
    author_name: d.author_name.trim().slice(0, 80),
    author_role: d.author_role.trim().slice(0, 120),
    author_bio: d.author_bio.trim().slice(0, 600),
    author_url: httpsOrNull(d.author_url),
    noindex: Boolean(d.noindex),
  };
}

/**
 * Creates or updates a post. `markUpdated` stamps modified_at (shown as "Updated") on a post that is
 * already live; use it for substantial revisions only, not typo fixes.
 */
export async function savePost(id: string | null, draft: PostDraft, intent: SaveIntent, markUpdated = false): Promise<SaveResult> {
  const session = await getEditorSession();
  if (!session.ok) return { ok: false, error: "You need to be signed in as a blog editor." };
  const { supabase } = session;

  const fields = clean(draft);
  if (!fields.title) return { ok: false, error: "Add a title first." };
  if (!SLUG_RE.test(fields.slug)) return { ok: false, error: "The URL slug can only use lowercase letters, numbers and single hyphens." };

  let existing: Pick<BlogPost, "status" | "published_at"> | null = null;
  if (id) {
    const { data, error } = await supabase.from("blog_posts").select("status,published_at").eq("id", id).maybeSingle();
    if (error) return { ok: false, error: error.message };
    if (!data) return { ok: false, error: "That post no longer exists." };
    existing = data;
  }

  const now = new Date().toISOString();
  const goingLive = intent === "publish" || (intent === "save" && existing?.status === "published");
  if (goingLive) {
    const errors = blockingErrors(fields);
    if (errors.length) return { ok: false, error: `Fix before publishing: ${errors.map((e) => e.label).join(" ")}` };
  }

  const row: Partial<BlogPost> = { ...fields, reading_minutes: Math.min(120, readingMinutes(fields.body)) };
  // The editor's publish date wins: a past date back-dates the post, a future date schedules it
  // (row-level security keeps it hidden until then). Without one, keep the original date, or use now.
  if (!fields.published_at) delete row.published_at;
  if (intent === "publish") {
    row.status = "published";
    row.published_at = fields.published_at ?? existing?.published_at ?? now;
    if (markUpdated && existing?.status === "published") row.modified_at = now;
  } else if (intent === "unpublish") {
    row.status = "draft";
  } else if (markUpdated && existing?.status === "published") {
    row.modified_at = now;
  }

  const query = id ? supabase.from("blog_posts").update(row).eq("id", id) : supabase.from("blog_posts").insert(row);
  const { data, error } = await query.select("*").single();
  if (error) {
    if (error.code === "23505") return { ok: false, error: `Another post already uses the URL /blog/${fields.slug}. Pick a different slug.` };
    return { ok: false, error: error.message };
  }

  // Public pages read with this tag; expire it so readers see the change on their next request.
  updateTag(BLOG_TAG);
  return { ok: true, post: data as BlogPost };
}

export async function deletePost(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await getEditorSession();
  if (!session.ok) return { ok: false, error: "You need to be signed in as a blog editor." };
  const { error } = await session.supabase.from("blog_posts").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  updateTag(BLOG_TAG);
  return { ok: true };
}
