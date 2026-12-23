import { getAllPosts } from "@/lib/blog";
import { BASE_URL, renderSitemapIndexXml } from "@/lib/sitemap-data";

export const dynamic = "force-static";

export function GET() {
  const allPosts = [...getAllPosts("en"), ...getAllPosts("fa")];
  const latestPostDate = allPosts.reduce<Date>(
    (latest, post) => {
      const date = new Date(post.updated || post.date);
      return date > latest ? date : latest;
    },
    new Date("2026-09-15T00:00:00Z")
  );

  const xml = renderSitemapIndexXml([
    { url: `${BASE_URL}/sitemap-pages.xml`, lastModified: "2026-09-15T00:00:00Z" },
    { url: `${BASE_URL}/sitemap-blog.xml`, lastModified: latestPostDate },
  ]);

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
