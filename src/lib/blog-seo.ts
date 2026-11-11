import { SLUG_RE, stripCode, wordCount, type PostDraft } from "./blog";

// Pre-publish checks drawn from Google Search Central guidance: unique descriptive titles and
// meta descriptions, one H1 with a logical heading outline, descriptive link text, alt text on
// every image, a large representative image for Article results and Discover, and a named
// author (Google's "who, how and why" guidance for helpful, people-first content).
// "error" blocks publishing; "warn" is advice.

export type CheckLevel = "error" | "warn" | "ok";
export type SeoCheck = { id: string; level: CheckLevel; label: string; hint?: string };

/** Google shows roughly this many characters before truncating. */
export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 70;
export const DESCRIPTION_MAX = 160;
export const MIN_WORDS = 300;

const GENERIC_LINK_TEXT = /^(click here|here|this|read more|more|link|this link|learn more)$/i;

export function headings(md: string) {
  return [...stripCode(md).matchAll(/^(#{1,6})\s+(.+?)\s*#*\s*$/gm)].map((m) => ({ level: m[1].length, text: m[2] }));
}

export function images(md: string) {
  return [...stripCode(md).matchAll(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => ({ alt: m[1].trim(), src: m[2] }));
}

export function links(md: string) {
  return [...stripCode(md).matchAll(/(?<!!)\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => ({ text: m[1].trim(), href: m[2] }));
}

export function seoChecks(d: PostDraft): SeoCheck[] {
  const out: SeoCheck[] = [];
  const add = (id: string, level: CheckLevel, label: string, hint?: string) => out.push({ id, level, label, hint });

  const title = d.title.trim();
  const shownTitle = (d.seo_title ?? "").trim() || title;
  if (!title) add("title", "error", "Add a title.");
  else if (shownTitle.length > TITLE_MAX)
    add("title", "warn", `Search title is ${shownTitle.length} characters; Google usually cuts it off after about ${TITLE_MAX}.`, "Set a shorter SEO title, or put the key words first.");
  else if (shownTitle.length < 20) add("title", "warn", "Title is very short.", "Describe what the reader will learn, not just the topic.");
  else add("title", "ok", "Title length works in search results.");

  if (!d.slug) add("slug", "error", "Add a URL slug.");
  else if (!SLUG_RE.test(d.slug)) add("slug", "error", "Slug can only use lowercase letters, numbers and single hyphens.");
  else if (d.slug.length > 60) add("slug", "warn", "Slug is long.", "Short, readable URLs are easier to share; keep the key words.");
  else add("slug", "ok", "URL slug is short and readable.");

  const desc = d.description.trim();
  if (!desc) add("description", "error", "Add a meta description.", "One or two sentences summarising the post. Google often shows it under the title.");
  else if (desc.length < DESCRIPTION_MIN) add("description", "warn", `Meta description is ${desc.length} characters.`, `Aim for ${DESCRIPTION_MIN}–${DESCRIPTION_MAX} so it fills the snippet.`);
  else if (desc.length > DESCRIPTION_MAX) add("description", "warn", `Meta description is ${desc.length} characters; Google may cut it off after about ${DESCRIPTION_MAX}.`);
  else add("description", "ok", "Meta description length is good.");

  if (!d.author_name.trim()) add("author", "error", "Add the author's name.", "Google's guidance asks that it be clear who wrote the content. The name appears in the byline and structured data.");
  else if (!d.author_bio.trim()) add("author", "warn", "Add a short author bio.", "Say why the author knows the subject: role, experience, what they work on.");
  else add("author", "ok", "Author name and bio are set.");

  const body = d.body.trim();
  const words = wordCount(body);
  if (!body) add("body", "error", "The post has no content.");
  else if (words < MIN_WORDS)
    add("body", "warn", `${words} words.`, "Google sets no minimum, but check the post fully answers the question a reader came with.");
  else add("body", "ok", `${words} words.`);

  const hs = headings(body);
  if (hs.some((h) => h.level === 1)) add("h1", "warn", "The post body uses a level-1 heading (#).", "The title is already the page's H1. Use ## for sections and ### below them.");
  const skip = hs.find((h, i) => i > 0 && h.level > hs[i - 1].level + 1);
  if (skip) add("outline", "warn", `Heading "${skip.text}" skips a level.`, "Go ## → ### → #### in order so the outline makes sense to readers and screen readers.");
  if (body && words >= MIN_WORDS && !hs.some((h) => h.level === 2)) add("outline", "warn", "No section headings.", "Break longer posts up with ## headings.");
  if (hs.length && !out.some((c) => c.id === "h1" || c.id === "outline")) add("outline", "ok", "Heading outline is in order.");

  const imgs = images(body);
  const noAlt = imgs.filter((i) => !i.alt);
  if (noAlt.length) add("alt", "error", `${noAlt.length} image${noAlt.length > 1 ? "s have" : " has"} no alt text.`, "Write ![what the image shows](url). Alt text is how search engines and screen readers understand images.");
  else if (imgs.length) add("alt", "ok", "Every image has alt text.");

  if (d.cover_image_url && !d.cover_image_alt.trim()) add("cover", "error", "Add alt text for the cover image.");
  else if (!d.cover_image_url) add("cover", "warn", "No cover image.", "Google recommends a large image (at least 1200px wide) for article results and Discover; it is also the social share image.");
  else add("cover", "ok", "Cover image has alt text.");

  const ls = links(body);
  const vague = ls.filter((l) => GENERIC_LINK_TEXT.test(l.text));
  if (vague.length) add("anchors", "warn", `Vague link text: "${vague[0].text}".`, "Describe the destination, e.g. [CPM calculator](/buy-side/calculators/cpm).");
  if (!ls.some((l) => l.href.startsWith("/"))) add("internal", "warn", "No links to other pages on the site.", "Link to the calculators or tools the post discusses; it helps readers and helps Google find related pages.");
  else add("internal", "ok", "Links to related pages on the site.");

  if (!d.tags.length) add("tags", "warn", "Add 1–5 tags.");
  else if (d.tags.length > 5) add("tags", "warn", "More than 5 tags.", "A few precise tags beat many loose ones.");

  if (d.noindex) add("noindex", "warn", "Hidden from search engines (noindex is on).", "Turn it off unless this post should stay out of Google.");

  return out;
}

export function blockingErrors(d: PostDraft) {
  return seoChecks(d).filter((c) => c.level === "error");
}

/** 0–100: share of checks passing, with errors counting double. */
export function seoScore(checks: SeoCheck[]) {
  const weight = (c: SeoCheck) => (c.level === "error" ? 2 : 1);
  const total = checks.reduce((s, c) => s + weight(c), 0);
  const passed = checks.filter((c) => c.level === "ok").reduce((s, c) => s + weight(c), 0);
  return total ? Math.round((passed / total) * 100) : 0;
}
