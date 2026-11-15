import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllEssays, getAllProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/projects",
    "/writing",
    "/about",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-11-14"),
  }));

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects().map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  const essayRoutes: MetadataRoute.Sitemap = getAllEssays().map((e) => ({
    url: `${baseUrl}/writing/${e.slug}`,
    lastModified: new Date(e.date),
  }));

  return [...staticRoutes, ...projectRoutes, ...essayRoutes];
}
