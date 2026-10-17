import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { posts } from "@/data/blog";

const base = "https://www.baliyogpeeth.com";
const pages = ["", "/about-yoga-school-in-bali", "/our-teachers", "/accommodation-and-food", "/payment", "/contact", "/book", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...pages, ...courses.map((c) => `/${c.slug}`)].map((p) => ({
      url: `${base}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.includes("hour") ? 0.9 : 0.6,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
