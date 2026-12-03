import Link from "next/link";
import type { EditorSession } from "@/lib/blog-admin";

type Reason = Extract<EditorSession, { ok: false }>["reason"];

const COPY: Record<Reason, { title: string; body: string }> = {
  "not-configured": { title: "Sign-in isn't set up", body: "Add the Supabase keys to the environment to use the blog CMS." },
  "signed-out": { title: "Sign in to manage the blog", body: "The blog CMS is for editors only." },
  "not-editor": { title: "This account doesn't have access", body: "The blog CMS and enquiries are limited to the site owner's account. Sign out and sign in with that account to continue." },
  "not-set-up": {
    title: "The blog database isn't set up yet",
    body: "Run supabase/migrations/0002_blog.sql in the Supabase SQL Editor, then reload this page.",
  },
};

/** What a non-editor sees on the CMS pages. */
export function EditorGate({ reason, next }: { reason: Reason; next: string }) {
  const c = COPY[reason];
  return (
    <section className="glass max-w-xl rounded-3xl p-7">
      <p className="eyebrow text-accent">Blog CMS</p>
      <h1 className="mt-3 text-3xl font-extrabold">{c.title}</h1>
      <p className="mt-3 text-muted">{c.body}</p>
      {reason === "signed-out" && (
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-accent px-6 font-display font-semibold text-on-accent hover:bg-accent-strong"
        >
          Log in
        </Link>
      )}
    </section>
  );
}
