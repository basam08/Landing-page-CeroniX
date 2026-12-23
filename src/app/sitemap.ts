import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    {
      url: "https://ceronix.es",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://ceronix.es/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://ceronix.es/peluquerias-madrid",
      lastModified: new Date("2026-12-19"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://ceronix.es/robots",
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://ceronix.es/ceronix-2030",
      lastModified: new Date("2026-12-19"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `https://ceronix.es/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
