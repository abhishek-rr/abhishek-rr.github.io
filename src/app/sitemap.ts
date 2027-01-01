import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { BLOG_PATH, absoluteUrl, postPath } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl(BLOG_PATH) },
    ...posts.map((post) => ({
      url: absoluteUrl(postPath(post.slug)),
      lastModified: post.date,
    })),
  ];
}
