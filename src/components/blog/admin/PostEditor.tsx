"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import { deletePost, savePost, type SaveIntent } from "@/app/admin/blog/actions";
import { Markdown } from "@/components/blog/Markdown";
import { BLOG_CATEGORIES, BLOG_IMAGES_BUCKET, postHref, readingMinutes, slugify, wordCount, type BlogPost, type PostDraft } from "@/lib/blog";
import { DESCRIPTION_MAX, seoChecks, seoScore, TITLE_MAX, type SeoCheck } from "@/lib/blog-seo";
import { SITE_URL } from "@/lib/site";
import { getBrowserSupabase } from "@/lib/supabase/client";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const input = "w-full rounded-xl border border-line bg-white/80 px-3 py-2.5 outline-none focus:border-accent";
const label = "mb-1.5 block font-display text-sm font-semibold";

type Status = { kind: "idle" } | { kind: "saved"; text: string } | { kind: "error"; text: string };

export function PostEditor({ initial, draft: start }: { initial: BlogPost | null; draft: PostDraft }) {
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(initial);
  const [d, setD] = useState<PostDraft>(start);
  const [tagsText, setTagsText] = useState(start.tags.join(", "));
  const [slugTouched, setSlugTouched] = useState(Boolean(start.slug));
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [markUpdated, setMarkUpdated] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [uploading, setUploading] = useState<null | "body" | "cover">(null);
  const [pending, startTransition] = useTransition();
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const live = post?.status === "published";
  const set = <K extends keyof PostDraft>(key: K, value: PostDraft[K]) => {
    setD((prev) => {
      const next = { ...prev, [key]: value };
      // The slug follows the title until it is edited by hand or the post has gone live (changing a live URL breaks links).
      if (key === "title" && !slugTouched && !post?.published_at) next.slug = slugify(String(value));
      return next;
    });
    setDirty(true);
  };

  const checks = useMemo(() => seoChecks(d), [d]);
  const score = seoScore(checks);
  const errors = checks.filter((c) => c.level === "error");

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const save = (intent: SaveIntent) => {
    if (intent === "unpublish" && !confirm("Unpublish this post? It will disappear from the blog and, after Google recrawls, from search results.")) return;
    setStatus({ kind: "idle" });
    startTransition(async () => {
      const res = await savePost(post?.id ?? null, d, intent, markUpdated);
      if (!res.ok) {
        setStatus({ kind: "error", text: res.error });
        return;
      }
      setPost(res.post);
      setD((prev) => ({ ...prev, slug: res.post.slug }));
      setDirty(false);
      setMarkUpdated(false);
      setStatus({
        kind: "saved",
        text: intent === "publish" ? (live ? "Published changes." : "Published.") : intent === "unpublish" ? "Unpublished; now a draft." : "Saved.",
      });
      if (!post) router.replace(`/admin/blog/${res.post.id}`);
    });
  };

  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current("save");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const remove = () => {
    if (!post || !confirm(`Delete "${post.title}" permanently? This can't be undone.`)) return;
    startTransition(async () => {
      const res = await deletePost(post.id);
      if (!res.ok) return setStatus({ kind: "error", text: res.error });
      setDirty(false);
      router.push("/admin/blog");
    });
  };

  /** Wraps the selection (or a placeholder) in the body textarea, or prefixes the current line. */
  const edit = (before: string, after = "", placeholder = "", linePrefix = false) => {
    const ta = bodyRef.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e, value } = ta;
    let next: string;
    let cursor: [number, number];
    if (linePrefix) {
      const lineStart = value.lastIndexOf("\n", s - 1) + 1;
      next = value.slice(0, lineStart) + before + value.slice(lineStart);
      cursor = [s + before.length, e + before.length];
    } else {
      const sel = value.slice(s, e) || placeholder;
      next = value.slice(0, s) + before + sel + after + value.slice(e);
      cursor = [s + before.length, s + before.length + sel.length];
    }
    set("body", next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(...cursor);
    });
  };

  const upload = async (file: File, target: "body" | "cover") => {
    const supabase = getBrowserSupabase();
    if (!supabase) return setStatus({ kind: "error", text: "Image upload needs Supabase configured." });
    if (!file.type.startsWith("image/")) return setStatus({ kind: "error", text: "That file isn't an image." });
    if (file.size > MAX_IMAGE_BYTES) return setStatus({ kind: "error", text: "Images must be 5 MB or smaller. Compress it (WebP works well) and try again." });
    setUploading(target);
    const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const now = new Date();
    const path = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from(BLOG_IMAGES_BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
    setUploading(null);
    if (error) return setStatus({ kind: "error", text: `Upload failed: ${error.message}` });
    const url = supabase.storage.from(BLOG_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
    if (target === "cover") set("cover_image_url", url);
    // Empty alt text on purpose: the SEO check blocks publishing until it's described.
    else edit(`\n![`, `](${url})\n`, "");
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/blog" className="eyebrow text-accent hover:underline hover:underline-offset-4">
          <span aria-hidden>← </span>All posts
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className={`rounded-full px-2.5 py-0.5 font-display text-xs font-semibold ${live ? "bg-accent text-on-accent" : "bg-ink/10"}`}>{live ? "Live" : post ? "Draft" : "New"}</span>
          {dirty ? <span className="text-muted">Unsaved changes</span> : post && <span className="text-muted">All changes saved</span>}
          {live && (
            <Link href={postHref(post.slug)} target="_blank" className="font-display font-semibold text-accent-strong underline underline-offset-4">
              View live ↗
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]">
        {/* ---------------- Main column ---------------- */}
        <div className="min-w-0 space-y-5">
          <div>
            <label htmlFor="title" className="sr-only">
              Title
            </label>
            <textarea
              id="title"
              rows={2}
              value={d.title}
              onChange={(e) => set("title", e.target.value.replace(/\n/g, ""))}
              placeholder="Post title"
              maxLength={150}
              className="w-full resize-none bg-transparent font-display text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-[-0.04em] outline-none placeholder:text-ink/25"
            />
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <label htmlFor="slug" className="font-display font-semibold text-muted">
                {SITE_URL.replace(/^https?:\/\//, "")}/blog/
              </label>
              <input
                id="slug"
                value={d.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-{2,}/g, "-"));
                }}
                onBlur={() => set("slug", slugify(d.slug))}
                className="min-w-48 flex-1 rounded-lg border border-line bg-white/80 px-2 py-1 font-mono text-sm outline-none focus:border-accent"
              />
            </div>
            {post?.published_at && d.slug !== post.slug && (
              <p className="mt-2 rounded-xl bg-red-soft px-3 py-2 text-sm">
                Changing the URL of a published post breaks existing links and resets its search ranking. Only do this if you must.
              </p>
            )}
          </div>

          <div className="glass overflow-hidden rounded-3xl">
            <div className="flex flex-wrap items-center gap-1 border-b border-line p-2">
              <div role="tablist" className="mr-2 flex rounded-full bg-ink/5 p-0.5">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    role="tab"
                    type="button"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className="rounded-full px-3 py-1 font-display text-sm font-semibold capitalize aria-selected:bg-white aria-selected:shadow-sm"
                  >
                    {t}
                  </button>
                ))}
              </div>
              {tab === "write" && (
                <>
                  <Tool onClick={() => edit("## ", "", "", true)} title="Section heading (H2)">H2</Tool>
                  <Tool onClick={() => edit("### ", "", "", true)} title="Sub-heading (H3)">H3</Tool>
                  <Tool onClick={() => edit("**", "**", "bold text")} title="Bold">
                    <b>B</b>
                  </Tool>
                  <Tool onClick={() => edit("_", "_", "italic text")} title="Italic">
                    <i>I</i>
                  </Tool>
                  <Tool onClick={() => edit("[", "](/buy-side/calculators/cpm)", "descriptive link text")} title="Link">
                    Link
                  </Tool>
                  <Tool onClick={() => edit("- ", "", "", true)} title="Bulleted list">
                    • List
                  </Tool>
                  <Tool onClick={() => edit("1. ", "", "", true)} title="Numbered list">
                    1. List
                  </Tool>
                  <Tool onClick={() => edit("> ", "", "", true)} title="Callout / quote">
                    Quote
                  </Tool>
                  <Tool onClick={() => edit("\n| Column | Column |\n|---|---|\n| Value | Value |\n")} title="Table">
                    Table
                  </Tool>
                  <label className="cursor-pointer rounded-lg px-2.5 py-1.5 font-display text-sm font-semibold hover:bg-ink/5">
                    {uploading === "body" ? "Uploading…" : "Image"}
                    <input type="file" accept="image/*" className="sr-only" disabled={!!uploading} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "body").then(() => (e.target.value = ""))} />
                  </label>
                </>
              )}
              <span className="ml-auto px-2 text-xs text-muted">
                {wordCount(d.body)} words · {readingMinutes(d.body)} min read
              </span>
            </div>
            {tab === "write" ? (
              <textarea
                ref={bodyRef}
                aria-label="Post body (Markdown)"
                value={d.body}
                onChange={(e) => set("body", e.target.value)}
                placeholder={"Write in Markdown.\n\n## Use H2 for sections\n\nLink to tools with [CPM calculator](/buy-side/calculators/cpm)."}
                className="block min-h-[60vh] w-full resize-y bg-white/60 p-5 font-mono text-[0.95rem] leading-relaxed outline-none"
              />
            ) : (
              <div className="min-h-[60vh] bg-white/60 p-5 text-lg leading-relaxed sm:p-8">
                {d.body.trim() ? <Markdown>{d.body}</Markdown> : <p className="text-muted">Nothing to preview yet.</p>}
              </div>
            )}
          </div>
          <MarkdownHelp />
        </div>

        {/* ---------------- Sidebar ---------------- */}
        <aside className="space-y-5">
          <Panel title="Publish">
            {status.kind !== "idle" && (
              <p role="status" className={`mb-3 rounded-xl px-3 py-2 text-sm ${status.kind === "error" ? "bg-red-soft" : "bg-accent-soft"}`}>
                {status.text}
              </p>
            )}
            {live && (
              <label className="mb-3 flex items-start gap-2 text-sm">
                <input type="checkbox" checked={markUpdated} onChange={(e) => setMarkUpdated(e.target.checked)} className="mt-1 accent-[var(--accent)]" />
                <span>
                  <b>Substantial update.</b> Shows an &ldquo;Updated&rdquo; date to readers and Google. Leave off for small fixes.
                </span>
              </label>
            )}
            <div className="grid grid-cols-2 gap-2">
              <button type="button" disabled={pending} onClick={() => save("save")} className="glass h-11 rounded-full font-display font-semibold disabled:opacity-50">
                {live ? "Save changes" : "Save draft"}
              </button>
              {live ? (
                <button type="button" disabled={pending} onClick={() => save("unpublish")} className="glass h-11 rounded-full font-display font-semibold disabled:opacity-50">
                  Unpublish
                </button>
              ) : (
                <button
                  type="button"
                  disabled={pending || errors.length > 0}
                  title={errors.length ? "Fix the items marked ✕ under SEO checks first" : undefined}
                  onClick={() => save("publish")}
                  className="h-11 rounded-full bg-accent font-display font-semibold text-on-accent hover:bg-accent-strong disabled:opacity-40"
                >
                  Publish
                </button>
              )}
            </div>
            {errors.length > 0 && !live && <p className="mt-2 text-xs text-muted">Fix the {errors.length} item{errors.length > 1 ? "s" : ""} marked ✕ below to publish.</p>}
            <p className="mt-3 text-xs text-muted">⌘S / Ctrl+S saves.</p>
            {post && (
              <button type="button" onClick={remove} disabled={pending} className="mt-3 text-sm font-semibold text-red underline underline-offset-4">
                Delete post
              </button>
            )}
          </Panel>

          <Panel title={`SEO checks · ${score}/100`}>
            <ul className="space-y-2 text-sm">
              {[...checks].sort((a, b) => rank(a) - rank(b)).map((c, i) => (
                <CheckRow key={`${c.id}-${i}`} c={c} />
              ))}
            </ul>
          </Panel>

          <Panel title="Google preview">
            <SerpPreview title={d.seo_title || d.title} slug={d.slug} description={d.description} />
          </Panel>

          <Panel title="Category & date">
            <Field id="category" label="Category">
              <select id="category" value={d.category} onChange={(e) => set("category", e.target.value)} className={input}>
                <option value="">No category</option>
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="published_at" label="Publish date">
              <input
                id="published_at"
                type="datetime-local"
                value={toLocalInput(d.published_at)}
                onChange={(e) => set("published_at", e.target.value ? new Date(e.target.value).toISOString() : null)}
                className={input}
              />
            </Field>
            <p className="text-xs text-muted">
              {!d.published_at
                ? "Leave empty to use the moment you publish."
                : new Date(d.published_at) > new Date()
                  ? "Future date: once you press Publish, the post stays hidden and goes live on this date by itself."
                  : "Past date: the post shows this date (pre-dated) when you publish."}
            </p>
          </Panel>

          <Panel title="Search & sharing">
            <Field id="seo_title" label="SEO title (optional)" count={(d.seo_title ?? "").length} max={TITLE_MAX}>
              <input id="seo_title" value={d.seo_title ?? ""} onChange={(e) => set("seo_title", e.target.value || null)} placeholder={d.title || "Defaults to the post title"} maxLength={80} className={input} />
            </Field>
            <Field id="description" label="Meta description" count={d.description.length} max={DESCRIPTION_MAX}>
              <textarea id="description" rows={3} value={d.description} onChange={(e) => set("description", e.target.value)} maxLength={300} placeholder="What will the reader learn? Shown under the title in Google and on the blog." className={input} />
            </Field>
            <Field id="tags" label="Tags (comma-separated)">
              <input
                id="tags"
                value={tagsText}
                onChange={(e) => {
                  setTagsText(e.target.value);
                  set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean));
                }}
                placeholder="Display, Pricing"
                className={input}
              />
            </Field>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" checked={d.noindex} onChange={(e) => set("noindex", e.target.checked)} className="mt-1 accent-[var(--accent)]" />
              <span>Hide from search engines (noindex). Also removes it from the sitemap and feeds.</span>
            </label>
          </Panel>

          <Panel title="Cover image">
            {d.cover_image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={d.cover_image_url} alt={d.cover_image_alt} className="mb-3 aspect-[1200/630] w-full rounded-xl object-cover" />
            )}
            <div className="flex flex-wrap gap-2">
              <label className="glass inline-flex h-10 cursor-pointer items-center rounded-full px-4 font-display text-sm font-semibold">
                {uploading === "cover" ? "Uploading…" : d.cover_image_url ? "Replace" : "Upload"}
                <input type="file" accept="image/*" className="sr-only" disabled={!!uploading} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "cover").then(() => (e.target.value = ""))} />
              </label>
              {d.cover_image_url && (
                <button type="button" onClick={() => set("cover_image_url", null)} className="text-sm font-semibold underline underline-offset-4">
                  Remove
                </button>
              )}
            </div>
            <p className="mt-2 text-xs text-muted">At least 1200 × 630 px. Used at the top of the post, in Google results and when shared.</p>
            <Field id="cover_alt" label="Alt text">
              <input id="cover_alt" value={d.cover_image_alt} onChange={(e) => set("cover_image_alt", e.target.value)} maxLength={250} placeholder="What the image shows" className={input} />
            </Field>
          </Panel>

          <Panel title="Author">
            <p className="mb-3 text-xs text-muted">Shown in the byline, an &ldquo;About the author&rdquo; box and the structured data Google reads.</p>
            <Field id="author_name" label="Name">
              <input id="author_name" value={d.author_name} onChange={(e) => set("author_name", e.target.value)} maxLength={80} className={input} />
            </Field>
            <Field id="author_role" label="Role">
              <input id="author_role" value={d.author_role} onChange={(e) => set("author_role", e.target.value)} maxLength={120} placeholder="e.g. Head of Programmatic, 10 years in ad tech" className={input} />
            </Field>
            <Field id="author_bio" label="Short bio" count={d.author_bio.length} max={600}>
              <textarea id="author_bio" rows={3} value={d.author_bio} onChange={(e) => set("author_bio", e.target.value)} maxLength={600} placeholder="Why this author knows the subject." className={input} />
            </Field>
            <Field id="author_url" label="Profile link (https://…)">
              <input id="author_url" type="url" value={d.author_url ?? ""} onChange={(e) => set("author_url", e.target.value || null)} placeholder="https://www.linkedin.com/in/…" className={input} />
            </Field>
          </Panel>
        </aside>
      </div>
    </div>
  );
}

const rank = (c: SeoCheck) => (c.level === "error" ? 0 : c.level === "warn" ? 1 : 2);

function CheckRow({ c }: { c: SeoCheck }) {
  const icon = c.level === "error" ? "✕" : c.level === "warn" ? "!" : "✓";
  const tone = c.level === "error" ? "bg-red text-white" : c.level === "warn" ? "bg-amber-400 text-ink" : "bg-accent text-on-accent";
  return (
    <li className="flex gap-2">
      <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-xs font-bold ${tone}`}>
        {icon}
      </span>
      <span>
        <span className="sr-only">{c.level === "error" ? "Must fix: " : c.level === "warn" ? "Suggestion: " : "Passed: "}</span>
        {c.label}
        {c.hint && c.level !== "ok" && <span className="block text-xs text-muted">{c.hint}</span>}
      </span>
    </li>
  );
}

function SerpPreview({ title, slug, description }: { title: string; slug: string; description: string }) {
  const host = SITE_URL.replace(/^https?:\/\//, "");
  const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
  return (
    <div className="rounded-xl bg-white p-4 font-sans">
      <p className="truncate text-xs text-[#4d5156]">
        {host} › blog › {slug || "…"}
      </p>
      <p className="mt-1 text-lg leading-snug text-[#1a0dab]">{cut(title || "Post title", TITLE_MAX)}</p>
      <p className="mt-1 text-sm leading-snug text-[#4d5156]">{description ? cut(description, DESCRIPTION_MAX) : "Add a meta description to control this snippet."}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="glass rounded-3xl p-5">
      <h2 className="eyebrow mb-3 text-muted">{title}</h2>
      {children}
    </section>
  );
}

function Field({ id, label: text, count, max, children }: { id: string; label: string; count?: number; max?: number; children: ReactNode }) {
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className={label}>
          {text}
        </label>
        {count !== undefined && max !== undefined && <span className={`text-xs tabular-nums ${count > max ? "font-semibold text-red" : "text-muted"}`}>{count}/{max}</span>}
      </div>
      {children}
    </div>
  );
}

function Tool({ onClick, title, children }: { onClick: () => void; title: string; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} title={title} aria-label={title} className="rounded-lg px-2.5 py-1.5 font-display text-sm font-semibold hover:bg-ink/5">
      {children}
    </button>
  );
}

function MarkdownHelp() {
  return (
    <details className="glass rounded-3xl p-5 text-sm">
      <summary className="cursor-pointer font-display font-semibold">Markdown and SEO cheat sheet</summary>
      <div className="mt-3 grid gap-x-8 gap-y-1 font-mono text-xs sm:grid-cols-2">
        <p>## Section heading</p>
        <p>### Sub-heading</p>
        <p>**bold** _italic_</p>
        <p>[link text](/buy-side/calculators/cpm)</p>
        <p>![describe the image](https://…)</p>
        <p>- bullet · 1. numbered</p>
        <p>&gt; callout</p>
        <p>| a | b | tables (|---|---|)</p>
      </div>
      <ul className="list-square mt-4 space-y-1.5 pl-5">
        <li>Write for people first: answer the reader&rsquo;s question fully, with your own experience and numbers.</li>
        <li>The title is the page&rsquo;s only H1. Use ## for sections, ### inside them, in order.</li>
        <li>Link text should say where it goes. Avoid &ldquo;click here&rdquo;.</li>
        <li>
          Paid or affiliate links: add the title <code>&quot;sponsored&quot;</code>, e.g. <code>[Tool](https://… &quot;sponsored&quot;)</code>. User-submitted links: <code>&quot;ugc&quot;</code>.
        </li>
        <li>Every image needs alt text describing what it shows.</li>
        <li>Tick &ldquo;Substantial update&rdquo; only for real revisions. Changing dates without changing content goes against Google&rsquo;s guidance.</li>
      </ul>
    </details>
  );
}

/** ISO timestamp -> the "YYYY-MM-DDTHH:mm" value a datetime-local input expects, in the editor's time zone. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
