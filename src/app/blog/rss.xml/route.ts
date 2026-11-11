import { blogRss } from "@/lib/blog-feed";
import { getPublishedPosts } from "@/lib/blog-data";

export const revalidate = 3600;

export async function GET() {
  return new Response(blogRss(await getPublishedPosts()), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
