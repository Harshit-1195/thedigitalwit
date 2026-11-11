import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorGate } from "@/components/blog/admin/EditorGate";
import { PostEditor } from "@/components/blog/admin/PostEditor";
import type { BlogPost } from "@/lib/blog";
import { getEditorSession } from "@/lib/blog-admin";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getEditorSession();
  if (!session.ok) return <EditorGate reason={session.reason} next={`/admin/blog/${id}`} />;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const { data } = await session.supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as BlogPost;
  return <PostEditor key={post.id} initial={post} draft={post} />;
}
