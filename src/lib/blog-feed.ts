import { BLOG_PATH, lastModified, postHref, type BlogSummary } from "./blog";
import { SITE, SITE_URL } from "./site";

// RSS 2.0 feed for the blog, served at /blog/rss.xml.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(iso).toUTCString();

export function blogRss(all: BlogSummary[]) {
  const posts = all.filter((p) => !p.noindex && p.published_at);
  const items = posts.map((p) => {
    const link = `${SITE_URL}${postHref(p.slug)}`;
    return [
      "<item>",
      `<title>${esc(p.title)}</title>`,
      `<link>${link}</link>`,
      `<guid isPermaLink="true">${link}</guid>`,
      `<description>${esc(p.description)}</description>`,
      `<pubDate>${rfc822(p.published_at!)}</pubDate>`,
      ...(p.author_name ? [`<dc:creator>${esc(p.author_name)}</dc:creator>`] : []),
      ...p.tags.map((t) => `<category>${esc(t)}</category>`),
      "</item>",
    ].join("");
  });
  const newest = posts.map(lastModified).sort().at(-1);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "<channel>",
    `<title>${esc(`${SITE.name} blog`)}</title>`,
    `<link>${SITE_URL}${BLOG_PATH}</link>`,
    `<atom:link href="${SITE_URL}${BLOG_PATH}/rss.xml" rel="self" type="application/rss+xml"/>`,
    `<description>${esc("Practical articles on ad metrics, pricing and planning.")}</description>`,
    "<language>en</language>",
    newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : "",
    ...items,
    "</channel>",
    "</rss>",
    "",
  ].join("\n");
}
