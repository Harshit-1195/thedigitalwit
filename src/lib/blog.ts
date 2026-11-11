// Blog types and pure helpers, safe to import from server and client code.
// Database reads for public pages are in blog-data.ts; editor writes are in app/admin/blog/actions.ts.

export type PostStatus = "draft" | "published";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  /** Overrides the title in the browser tab and Google results. */
  seo_title: string | null;
  /** Meta description: the snippet under the title in Google results. */
  description: string;
  /** Markdown. */
  body: string;
  tags: string[];
  cover_image_url: string | null;
  cover_image_alt: string;
  author_name: string;
  author_role: string;
  author_bio: string;
  author_url: string | null;
  status: PostStatus;
  noindex: boolean;
  published_at: string | null;
  /** Set only for substantial revisions; shown as "Updated". */
  modified_at: string | null;
  created_at: string;
  updated_at: string;
};

/** A post without its body, for lists. */
export type BlogSummary = Omit<BlogPost, "body">;

/** The fields an editor fills in. */
export type PostDraft = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "seo_title"
  | "description"
  | "body"
  | "tags"
  | "cover_image_url"
  | "cover_image_alt"
  | "author_name"
  | "author_role"
  | "author_bio"
  | "author_url"
  | "noindex"
>;

export const BLOG_PATH = "/blog";
/** Cache tag on every public blog read; editors' saves expire it. */
export const BLOG_TAG = "blog";
export const BLOG_IMAGES_BUCKET = "blog-images";

export function postHref(slug: string) {
  return `${BLOG_PATH}/${slug}`;
}

export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** "CPM vs vCPM: what's new?" -> "cpm-vs-vcpm-whats-new" */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

/** ISO timestamp -> "11 November 2026", in UTC so the server's timezone can't shift the day. */
export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** The date readers and search engines should treat as the last meaningful change. */
export function lastModified(p: Pick<BlogPost, "published_at" | "modified_at" | "created_at">) {
  return p.modified_at ?? p.published_at ?? p.created_at;
}

/** Markdown with code blocks removed, so headings, links and images inside code are ignored. */
export function stripCode(md: string) {
  return md.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").replace(/`[^`\n]*`/g, "");
}

export function wordCount(md: string) {
  const text = stripCode(md)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_|~-]+/g, " ");
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Minutes at 220 words a minute, at least 1. */
export function readingMinutes(md: string) {
  return Math.max(1, Math.round(wordCount(md) / 220));
}
