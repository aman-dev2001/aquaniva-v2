import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { articles } from "@/data/articles";
import { species } from "@/data/species";

const staticPaths = ["/", "/about", "/solutions", "/species", "/projects", "/products", "/gallery", "/news", "/contact", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { path: string; lastModified?: string }[] = [
    ...staticPaths.map((path) => ({ path })),
    ...services.map((s) => ({ path: `/solutions/${s.slug}` })),
    ...species.map((s) => ({ path: `/species/${s.slug}` })),
    ...products.map((p) => ({ path: `/products/${p.slug}` })),
    ...projects.map((p) => ({ path: `/projects/${p.slug}` })),
    ...articles.map((a) => ({ path: `/news/${a.slug}`, lastModified: a.date })),
  ];
  return entries.map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified: lastModified ? new Date(lastModified) : undefined,
    changeFrequency: path.startsWith("/news") ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
