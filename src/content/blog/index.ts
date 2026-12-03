import { readingMinutes } from "@/lib/blog";
import { BLOG_AUTHOR } from "./author";
import { PLAN, plannedDate } from "./plan";
import { BODIES_1 } from "./posts-1";
import { BODIES_2 } from "./posts-2";
import { BODIES_3 } from "./posts-3";
import { BODIES_4 } from "./posts-4";
import { BODIES_5 } from "./posts-5";
import { BODIES_6 } from "./posts-6";
import { BODIES_7 } from "./posts-7";
import { BODIES_8 } from "./posts-8";
import { BODIES_9 } from "./posts-9";
import { BODIES_10 } from "./posts-10";

const BODIES: Record<string, string> = {
  ...BODIES_1,
  ...BODIES_2,
  ...BODIES_3,
  ...BODIES_4,
  ...BODIES_5,
  ...BODIES_6,
  ...BODIES_7,
  ...BODIES_8,
  ...BODIES_9,
  ...BODIES_10,
};

/** Covers are served from the site itself; the database requires an absolute https URL. */
const COVER_BASE = "https://www.thedigitalwit.com/blog-covers";

/** Planned posts that have a written body, ready to import as drafts. */
export function plannedPosts() {
  return PLAN.filter((p) => BODIES[p.slug]).map((p) => {
    const body = BODIES[p.slug].trim();
    return {
      slug: p.slug,
      title: p.title,
      seo_title: p.seo_title ?? null,
      description: p.description,
      body,
      tags: p.tags.slice(0, 3),
      category: p.category,
      published_at: plannedDate(p.n),
      cover_image_url: `${COVER_BASE}/${p.slug}.jpg`,
      cover_image_alt: p.cover_alt,
      author_name: BLOG_AUTHOR.name,
      author_role: BLOG_AUTHOR.role,
      author_bio: BLOG_AUTHOR.bio,
      author_url: BLOG_AUTHOR.url,
      noindex: false,
      reading_minutes: Math.min(120, readingMinutes(body)),
    };
  });
}

export const PLANNED_TOTAL = PLAN.length;
