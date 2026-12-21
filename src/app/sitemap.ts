import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { GUIDES } from "@/data/guides";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

const INDEXED_PRODUCT_SLUGS = new Set<string>(["ctek-mxs-5-0"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;
  const lastMod = SITE_CONFIG.lastGlobalUpdate;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: lastMod, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${baseUrl}/selecteur-valise-obd2`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${baseUrl}/guides`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/a-propos`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/contact`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.3 },
    {
      url: `${baseUrl}/politique-confidentialite`,
      lastModified: lastMod,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/categorie/${cat.slug}`,
    lastModified: cat.updatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: guide.updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const indexedProductRoutes: MetadataRoute.Sitemap = PRODUCTS.filter((p) =>
    INDEXED_PRODUCT_SLUGS.has(p.slug)
  ).map((p) => ({
    url: `${baseUrl}/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Seules les fiches produits qui génèrent déjà des clics organiques (ex. ctek-mxs-5-0)
  // restent indexées et présentes dans sitemap.xml ; les 11 autres restent en noindex, follow.
  return [...staticRoutes, ...categoryRoutes, ...guideRoutes, ...indexedProductRoutes];
}
