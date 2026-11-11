import { getPublishedPosts } from "@/lib/blog-data";
import { llmsTxt } from "@/lib/llms";

export const revalidate = 3600;

export async function GET() {
  return new Response(llmsTxt(await getPublishedPosts()), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
