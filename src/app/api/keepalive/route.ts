import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isAuthConfigured, SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase/config";

// Called once a day by Vercel Cron (vercel.json). Supabase's free plan pauses a project after
// about a week without activity, which takes sign-in, saved items and the blog offline; one tiny
// read a day keeps it awake. When CRON_SECRET is set in Vercel, Vercel sends it and anyone else is refused.

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) return new NextResponse("Unauthorized", { status: 401 });
  if (!isAuthConfigured) return NextResponse.json({ ok: false, reason: "Supabase not configured" });

  const db = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await db.from("blog_posts").select("id", { head: true, count: "exact" }).limit(1);
  // A missing table still means the database answered, which is all the keep-alive needs.
  const ok = !error || error.code === "PGRST205" || error.code === "42P01";
  return NextResponse.json({ ok, at: new Date().toISOString(), ...(ok ? {} : { error: error?.message }) }, { status: ok ? 200 : 502 });
}
