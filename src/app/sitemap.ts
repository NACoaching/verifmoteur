import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { GUIDES } from "@/data/guides";

export const dynamic = "force-static";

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

  // Les 12 fiches produits unitaires restent accessibles pour l'UX (noindex, follow)
  // mais sont volontairement exclues du sitemap.xml pour concentrer le budget de crawl
  // sur les guides piliers, les rayons et le sélecteur OBD2.
  return [...staticRoutes, ...categoryRoutes, ...guideRoutes];
}
