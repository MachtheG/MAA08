import type { MetadataRoute } from "next";
import { navRoutes } from "@/lib/nav";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    ...navRoutes.map((r) => ({
      url: `${SITE_URL}${r.href}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
