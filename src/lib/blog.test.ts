import { describe, expect, it } from "vitest";
import { formatPostDate, lastModified, postHref, readingMinutes, slugify, wordCount, type BlogSummary, type PostDraft } from "./blog";
import { blogRss } from "./blog-feed";
import { blockingErrors, headings, images, links, seoChecks, seoScore } from "./blog-seo";
import { llmsTxt } from "./llms";
import { buildSearchIndex } from "./search-index";

const goodDraft: PostDraft = {
  slug: "cpm-vs-vcpm",
  title: "CPM vs vCPM: what you are really paying for",
  seo_title: null,
  description: "Why a cheap CPM can be an expensive impression, how to convert between CPM and vCPM, and when to buy on each.",
  body: `Intro paragraph.\n\n## The formulas\n\nSee the [CPM calculator](/buy-side/calculators/cpm).\n\n### Detail\n\n![Chart of CPM against vCPM](https://example.com/a.png)\n\n${"word ".repeat(320)}`,
  tags: ["Display", "Pricing"],
  cover_image_url: "https://example.com/cover.png",
  cover_image_alt: "A display ad on a news page",
  author_name: "A. Writer",
  author_role: "Media buyer",
  author_bio: "Ten years buying programmatic display.",
  author_url: null,
  noindex: false,
};

const summary = (over: Partial<BlogSummary> = {}): BlogSummary => ({
  id: "1",
  slug: "cpm-vs-vcpm",
  title: "CPM & vCPM <explained>",
  seo_title: null,
  description: "Desc",
  tags: ["Display"],
  cover_image_url: null,
  cover_image_alt: "",
  author_name: "A. Writer",
  author_role: "",
  author_bio: "",
  author_url: null,
  status: "published",
  noindex: false,
  published_at: "2026-11-11T09:00:00Z",
  modified_at: null,
  created_at: "2026-11-10T09:00:00Z",
  updated_at: "2026-11-11T09:00:00Z",
  ...over,
});

describe("blog helpers", () => {
  it("slugifies titles into URL-safe slugs", () => {
    expect(slugify("CPM vs vCPM: what's really paid?")).toBe("cpm-vs-vcpm-whats-really-paid");
    expect(slugify("  Café — ROAS 101  ")).toBe("cafe-roas-101");
    expect(slugify("x".repeat(100)).length).toBeLessThanOrEqual(80);
  });

  it("counts words without Markdown syntax, link URLs or code", () => {
    expect(wordCount("## Two words\n\n[link text](https://example.com/a-b-c) ![alt](x.png)\n\n```\nignored code here\n```")).toBe(4);
    expect(readingMinutes("word ".repeat(1100))).toBe(5);
    expect(readingMinutes("")).toBe(1);
  });

  it("formats dates in UTC and prefers modified_at for last-modified", () => {
    expect(formatPostDate("2026-01-01T00:30:00Z")).toBe("1 January 2026");
    expect(lastModified(summary())).toBe("2026-11-11T09:00:00Z");
    expect(lastModified(summary({ modified_at: "2026-12-01T00:00:00Z" }))).toBe("2026-12-01T00:00:00Z");
  });

  it("parses headings, images and links outside code blocks", () => {
    const md = "# One\n## Two ##\n```\n## not a heading\n[no](x)\n```\n![Alt](https://x/y.png \"t\") [Text](/a)";
    expect(headings(md)).toEqual([
      { level: 1, text: "One" },
      { level: 2, text: "Two" },
    ]);
    expect(images(md)).toEqual([{ alt: "Alt", src: "https://x/y.png" }]);
    expect(links(md)).toEqual([{ text: "Text", href: "/a" }]);
  });
});

describe("SEO checks", () => {
  it("passes a well-formed post with no errors", () => {
    expect(blockingErrors(goodDraft)).toEqual([]);
    expect(seoChecks(goodDraft).filter((c) => c.level === "warn")).toEqual([]);
    expect(seoScore(seoChecks(goodDraft))).toBe(100);
  });

  it("blocks publishing without title, description, author, body or valid slug", () => {
    const ids = blockingErrors({ ...goodDraft, title: "", description: "", author_name: "", body: "", slug: "Bad Slug" }).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["title", "description", "author", "body", "slug"]));
  });

  it("blocks images without alt text, including the cover", () => {
    expect(blockingErrors({ ...goodDraft, body: goodDraft.body + "\n![](https://x/y.png)" }).map((c) => c.id)).toContain("alt");
    expect(blockingErrors({ ...goodDraft, cover_image_alt: " " }).map((c) => c.id)).toContain("cover");
  });

  it("warns on long titles, H1s, skipped levels, vague links, no internal links and noindex", () => {
    const warns = seoChecks({
      ...goodDraft,
      seo_title: "x".repeat(70),
      body: `# Big\n\n## A\n\n#### Skipped\n\n[click here](https://example.com)\n\n${"word ".repeat(320)}`,
      noindex: true,
    })
      .filter((c) => c.level === "warn")
      .map((c) => c.id);
    expect(warns).toEqual(expect.arrayContaining(["title", "h1", "outline", "anchors", "internal", "noindex"]));
  });
});

describe("blog feeds and indexes", () => {
  it("escapes RSS text and leaves out noindex posts", () => {
    const rss = blogRss([summary(), summary({ id: "2", slug: "hidden", noindex: true })]);
    expect(rss).toContain("<title>CPM &amp; vCPM &lt;explained&gt;</title>");
    expect(rss).toContain(`${postHref("cpm-vs-vcpm")}</link>`);
    expect(rss).not.toContain("/blog/hidden");
    expect(rss).toContain("<dc:creator>A. Writer</dc:creator>");
    expect(rss).toContain("<lastBuildDate>Wed, 11 Nov 2026 09:00:00 GMT</lastBuildDate>");
  });

  it("adds posts to llms.txt (except noindex) and to site search", () => {
    const posts = [summary(), summary({ id: "2", slug: "hidden", noindex: true })];
    const txt = llmsTxt(posts);
    expect(txt).toContain("## Blog");
    expect(txt).toContain(`${postHref("cpm-vs-vcpm")})`);
    expect(txt).not.toContain("/blog/hidden");
    expect(llmsTxt([])).not.toContain("## Blog");
    expect(buildSearchIndex(posts).filter((e) => e.group === "Blog")).toHaveLength(2);
  });
});
