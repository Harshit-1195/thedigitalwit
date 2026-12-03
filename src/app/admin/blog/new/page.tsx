import type { Metadata } from "next";
import { EditorGate } from "@/components/blog/admin/EditorGate";
import { PostEditor } from "@/components/blog/admin/PostEditor";
import type { PostDraft } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  const session = await getEditorSession();
  if (!session.ok) return <EditorGate reason={session.reason} next="/admin/blog/new" />;

  // Start from the author details of the most recent post, so the byline doesn't need retyping.
  const { data: last } = await session.supabase
    .from("blog_posts")
    .select("author_name,author_role,author_bio,author_url")
    .neq("author_name", "")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const draft: PostDraft = {
    slug: "",
    title: "",
    seo_title: null,
    description: "",
    body: "",
    tags: [],
    category: "",
    published_at: null,
    cover_image_url: null,
    cover_image_alt: "",
    author_name: last?.author_name ?? "",
    author_role: last?.author_role ?? "",
    author_bio: last?.author_bio ?? "",
    author_url: last?.author_url ?? null,
    noindex: false,
  };
  return <PostEditor initial={null} draft={draft} />;
}
