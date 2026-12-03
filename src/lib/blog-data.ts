import { createClient } from "@supabase/supabase-js";
import { BLOG_TAG, type BlogPost, type BlogSummary } from "./blog";
import { isAuthConfigured, SUPABASE_KEY, SUPABASE_URL } from "./supabase/config";

// Public, cached reads of published posts for server components and routes.
// Uses the anonymous key with no cookies, so row-level security returns only posts that
// are published and past their publish time, and pages stay cacheable. Every request is
// tagged BLOG_TAG (expired the moment an editor saves) and refreshed hourly so scheduled
// posts appear on time.

const SUMMARY_COLUMNS =
  "id,slug,title,seo_title,description,tags,category,reading_minutes,cover_image_url,cover_image_alt,author_name,author_role,author_bio,author_url,status,noindex,published_at,modified_at,created_at,updated_at";

/** PostgREST "table not in schema cache" and Postgres "undefined table". */
const TABLE_MISSING = new Set(["PGRST205", "42P01"]);

function publicDb() {
  if (!isAuthConfigured) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, next: { tags: [BLOG_TAG], revalidate: 3600 } }) },
  });
}

/** Published posts, newest first. Empty (never throws) if the blog isn't set up yet, so the rest of the site still builds. */
export async function getPublishedPosts(): Promise<BlogSummary[]> {
  const db = publicDb();
  if (!db) return [];
  const list = (columns: string) => db.from("blog_posts").select(columns).order("published_at", { ascending: false }).limit(500);
  let { data, error } = await list(SUMMARY_COLUMNS);
  // Before migration 0005 runs there is no category or reading_minutes column: read without them.
  if (error?.code === "42703") ({ data, error } = await list(SUMMARY_COLUMNS.replace(",category,reading_minutes", "")));
  if (error) {
    console.error("[blog] list failed:", error.message);
    return [];
  }
  return ((data ?? []) as unknown as Partial<BlogSummary>[]).map((p) => ({ category: "", reading_minutes: 0, ...p }) as BlogSummary);
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const db = publicDb();
  if (!db) return null;
  const { data, error } = await db.from("blog_posts").select("*").eq("slug", slug).maybeSingle();
  // Blog table not created yet (migration not run): there are no posts.
  if (error && TABLE_MISSING.has(error.code)) return null;
  // Throw rather than 404 on any other database error, so a brief outage can't cache "not found" for a real post.
  if (error) throw new Error(`[blog] read failed: ${error.message}`);
  return data as BlogPost | null;
}
