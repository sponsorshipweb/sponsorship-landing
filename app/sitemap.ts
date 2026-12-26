import type { MetadataRoute } from "next";
import { getAllPostsMeta, getAllPillars } from "@/utils/mdx";
import { SITE_URL } from "@/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Solo la portada del blog: "" resuelve a SITE_URL, que ya incluye /blog. La home del
  // dominio es de la app y la declara el sitemap de la app, no este.
  const staticRoutes = [""].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const pillars = getAllPillars().map((p) => ({
    url: `${SITE_URL}/pilar/${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const posts = getAllPostsMeta().map((p) => ({
    url: `${SITE_URL}${p.url}`,
    lastModified: new Date(p.updated || p.date),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...pillars, ...posts];
}
