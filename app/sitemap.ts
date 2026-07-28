import type { MetadataRoute } from "next";

const SITE = "https://vidyaaibank.com";

/** Mirrors the routes and priorities published at /sitemap.xml in production. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: [string, number, "weekly" | "monthly"][] = [
    ["/", 1.0, "weekly"],
    ["/ai-agents", 0.9, "weekly"],
    ["/large-language-models", 0.9, "weekly"],
    ["/small-language-models", 0.9, "weekly"],
    ["/ai-platforms", 0.9, "weekly"],
    ["/compare", 0.7, "weekly"],
    ["/contact", 0.6, "monthly"],
    ["/about", 0.6, "monthly"],
    ["/faq", 0.5, "monthly"],
    ["/search", 0.5, "weekly"],
    ["/privacy-policy", 0.3, "monthly"],
  ];

  return routes.map(([path, priority, changeFrequency]) => ({
    url: `${SITE}${path}`,
    priority,
    changeFrequency,
  }));
}
