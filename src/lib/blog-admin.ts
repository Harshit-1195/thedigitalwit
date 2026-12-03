import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isAuthConfigured } from "./supabase/config";
import { getServerSupabase } from "./supabase/server";

// Server-side editor check for the CMS pages and actions. This only decides what to show;
// the database enforces the real rule (row-level security lets only blog_editors write).

export type EditorSession =
  | { ok: true; supabase: SupabaseClient; user: User }
  | { ok: false; reason: "not-configured" | "signed-out" | "not-editor" | "not-set-up" };

/** The only account allowed into the blog CMS and enquiries. The database enforces the same rule (migration 0006). */
export const OWNER_EMAIL = "dabhiharshit11@gmail.com";

export async function getEditorSession(): Promise<EditorSession> {
  if (!isAuthConfigured) return { ok: false, reason: "not-configured" };
  const supabase = await getServerSupabase();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { ok: false, reason: "signed-out" };
  if (data.user.email?.toLowerCase() !== OWNER_EMAIL) return { ok: false, reason: "not-editor" };
  const { data: isEditor, error } = await supabase.rpc("is_blog_editor");
  if (error) return { ok: false, reason: "not-set-up" };
  if (!isEditor) return { ok: false, reason: "not-editor" };
  return { ok: true, supabase, user: data.user };
}
