"use server";

import { updateTag } from "next/cache";
import { plannedPosts } from "@/content/blog";
import { BLOG_AUTHOR } from "@/content/blog/author";
import { BLOG_TAG } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";
import { blockingErrors } from "@/lib/blog-seo";

export type PlannedResult = { ok: true; count: number; skipped?: string[] } | { ok: false; error: string };

/** Adds every planned post that isn't in the database yet, as a draft with its planned date. */
export async function importPlannedPosts(): Promise<PlannedResult> {
  const session = await getEditorSession();
  if (!session.ok) return { ok: false, error: "You need to be signed in as a blog editor." };
  const { supabase } = session;
  const { data: existing, error: readError } = await supabase.from("blog_posts").select("slug");
  if (readError) return { ok: false, error: readError.message };
  const have = new Set((existing ?? []).map((r) => r.slug as string));
  const rows = plannedPosts()
    .filter((p) => !have.has(p.slug))
    .map((p) => ({ ...p, status: "draft" as const }));
  if (rows.length === 0) return { ok: true, count: 0 };
  const { error } = await supabase.from("blog_posts").insert(rows);
  if (error) {
    if (error.code === "42703" || error.code === "PGRST204") return { ok: false, error: "Run migration 0005 (blog categories) in Supabase first, then try again." };
    return { ok: false, error: error.message };
  }
  updateTag(BLOG_TAG);
  return { ok: true, count: rows.length };
}

/**
 * Publishes every imported planned draft that passes the pre-publish checks. Past dates go live now
 * (pre-dated); future dates are scheduled and appear on their date by themselves.
 */
export async function publishPlannedDrafts(): Promise<PlannedResult> {
  const session = await getEditorSession();
  if (!session.ok) return { ok: false, error: "You need to be signed in as a blog editor." };
  const { supabase } = session;
  const slugs = plannedPosts().map((p) => p.slug);
  const { data, error } = await supabase.from("blog_posts").select("*").in("slug", slugs).eq("status", "draft");
  if (error) return { ok: false, error: error.message };
  let count = 0;
  const skipped: string[] = [];
  for (const post of data ?? []) {
    // Drafts imported before the author was set pick up the author details now.
    const author = post.author_name
      ? {}
      : { author_name: BLOG_AUTHOR.name, author_role: BLOG_AUTHOR.role, author_bio: BLOG_AUTHOR.bio, author_url: BLOG_AUTHOR.url };
    const merged = { ...post, ...author };
    if (!merged.published_at || blockingErrors(merged).length) {
      skipped.push(post.title as string);
      continue;
    }
    const { error: upErr } = await supabase.from("blog_posts").update({ ...author, status: "published" }).eq("id", post.id);
    if (upErr) skipped.push(post.title as string);
    else count++;
  }
  updateTag(BLOG_TAG);
  return { ok: true, count, skipped };
}
