import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { CategoryFilterGrid } from "@/components/CategoryFilterGrid";
import { FaqSection } from "@/components/FaqSection";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  const canonical = `${SITE_CONFIG.domain}/categorie/${category.slug}`;
  return {
    title: category.metaTitle,
    description: category.metaDescription,
    alternates: { canonical },
    openGraph: {
      url: canonical,
      title: `${category.metaTitle} | ${SITE_CONFIG.name}`,
      description: category.metaDescription,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="space-y-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: category.name },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Rayon comparatif — {products.length} références analysées
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          {category.heroIntro}
        </p>
      </header>

      <AffiliateDisclaimer />

      <section aria-label={`Produits du rayon ${category.name}`}>
        <CategoryFilterGrid
          products={products}
          filterLabel={category.filterLabel}
          filterOptions={category.filterOptions}
        />
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-zinc-900">
          {category.buyingGuideTitle}
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {category.buyingCriteria.map((criterion) => (
            <div key={criterion.title} className="rounded-xl bg-zinc-50 p-5">
              <p className="font-display text-base font-bold text-zinc-900">{criterion.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{criterion.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Guides comparatifs &amp; outils associés
          </p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {category.relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline"
                >
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{guide.anchor}</span>
                </Link>
              </li>
            ))}
            {(category.slug === "valises-obd2-ecran" ||
              category.slug === "boitiers-obd2-bluetooth") && (
              <li>
                <Link
                  href="/selecteur-valise-obd2"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-amber-700 hover:underline"
                >
                  <Compass className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>
                    {category.slug === "valises-obd2-ecran"
                      ? "Tester la compatibilité de votre véhicule avec notre sélecteur OBD2"
                      : "Trouver le boîtier OBD2 adapté à votre marque et année"}
                  </span>
                </Link>
              </li>
            )}
            {category.slug === "boosters-batterie" && (
              <>
                <li>
                  <Link
                    href="/categorie/chargeurs-batterie"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-amber-700 hover:underline"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>Voir les chargeurs de maintien pour préserver sa batterie</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categorie/compresseurs-testeurs"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-amber-700 hover:underline"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>Découvrir les compresseurs portables et outils contrôle technique</span>
                  </Link>
                </li>
              </>
            )}
            {category.slug === "chargeurs-batterie" && (
              <li>
                <Link
                  href="/categorie/boosters-batterie"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-amber-700 hover:underline"
                >
                  <ArrowRight className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>Voir la sélection de boosters de batterie d&apos;urgence</span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </section>

      <FaqSection title={`Questions fréquentes — ${category.shortTitle}`} items={category.faq} />
    </div>
  );
}
