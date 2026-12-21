import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, X, ArrowRight, UserCheck, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PRODUCTS, getProductBySlug, getProductsByCategory } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { AmazonButton } from "@/components/AmazonButton";
import { FaqSection } from "@/components/FaqSection";
import { ProductCard } from "@/components/ProductCard";
import { StickyProductBar } from "@/components/StickyProductBar";

// Fiches produits qui génèrent déjà du trafic organique et des clics vérifiés :
// conservées en index,follow ; les autres fiches fines restent en noindex,follow.
const INDEXED_PRODUCT_SLUGS = new Set<string>(["ctek-mxs-5-0"]);

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const canonical = `${SITE_CONFIG.domain}/${product.slug}`;
  const rawDesc = `${product.summary} Budget : ${product.budgetRange}.`;
  const description =
    rawDesc.length <= 158
      ? rawDesc
      : `${product.summary.slice(0, Math.max(80, 155 - product.budgetRange.length - 12)).replace(/\s+\S*$/, "")}… (${product.budgetRange}).`;

  return {
    title: `${product.shortName} : avis technique`,
    description,
    alternates: { canonical },
    robots: INDEXED_PRODUCT_SLUGS.has(product.slug)
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      url: canonical,
      title: `${product.shortName} : fiche technique & avis | ${SITE_CONFIG.name}`,
      description: product.summary,
      images: [{ url: product.image, width: 960, height: 720, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.category);
  const siblings = getProductsByCategory(product.category).filter(
    (p) => p.slug !== product.slug
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${product.shortName} : avis technique et fiche complète`,
    description: product.summary,
    image: `${SITE_CONFIG.domain}${product.image}`,
    datePublished: product.publishedAt,
    dateModified: product.updatedAt,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
      },
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/${product.slug}`,
  };

  return (
    <div className="space-y-10 pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          ...(category
            ? [{ label: category.shortTitle, href: `/categorie/${category.slug}` }]
            : []),
          { label: product.shortName },
        ]}
      />

      <AffiliateDisclaimer />

      <section className="grid gap-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
            <img
              src={product.image}
              alt={product.imageAlt}
              width={960}
              height={720}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-md bg-zinc-900/90 px-3 py-1 text-xs font-semibold text-amber-400">
              {product.badge}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              {product.brand} · Mis à jour le {product.updatedAt}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-zinc-900 sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{product.summary}</p>

            <div className="mt-5 rounded-xl bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Tranche budgétaire indicative
              </p>
              <p className="mt-1 font-display text-xl font-bold text-zinc-900">
                {product.budgetRange}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{SITE_CONFIG.availabilityNotice}.</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <AmazonButton
              href={product.amazonUrl}
              label={`Voir ${product.shortName} sur Amazon.fr`}
              size="lg"
            />
            <Link
              href={`/guides/${product.relatedGuideSlug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
            >
              <span>Voir dans le comparatif</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Repères techniques clés">
        <h2 className="font-display text-xl font-bold text-zinc-900">
          4 repères techniques vérifiés
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {product.keyMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-zinc-200 bg-white p-4 shadow-xs"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {metric.label}
              </dt>
              <dd className="mt-1.5 font-display text-sm font-bold text-zinc-900">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-6">
          <h2 className="font-display text-lg font-bold text-zinc-900">Atouts principaux</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
            {product.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-lg bg-white p-3.5 text-xs leading-relaxed text-zinc-700">
            <strong className="text-emerald-800">À choisir si : </strong>
            {product.chooseIf}
          </div>
        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-6">
          <h2 className="font-display text-lg font-bold text-zinc-900">Limites à connaître</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
            {product.cons.map((con) => (
              <li key={con} className="flex items-start gap-2.5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                <span>{con}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-lg bg-white p-3.5 text-xs leading-relaxed text-zinc-700">
            <strong className="text-rose-800">À éviter si : </strong>
            {product.avoidIf}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            Analyse technique : {product.shortName}
          </h2>
          {product.technicalAnalysis.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm leading-relaxed text-zinc-700">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-zinc-900">
            Fiche caractéristiques complète
          </h2>
          <dl className="mt-4 divide-y divide-zinc-100 text-sm">
            {product.fullSpecs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5 py-2.5">
                <dt className="text-xs font-semibold text-zinc-500">{spec.label}</dt>
                <dd className="font-medium text-zinc-900">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
          <div className="flex items-center gap-2 text-amber-700">
            <UserCheck className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-zinc-900">Pour quel profil ?</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">{product.idealProfile}</p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-zinc-900 bg-zinc-900 p-6 text-white">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                {SITE_CONFIG.author.initials}
              </span>
              <div>
                <p className="text-xs font-bold text-amber-400">
                  Synthèse de {SITE_CONFIG.author.name}
                </p>
                <p className="text-[11px] text-zinc-400">{SITE_CONFIG.author.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-200">{product.authorVerdict}</p>
          </div>
          <div className="mt-5">
            <AmazonButton
              href={product.amazonUrl}
              label={`Consulter ${product.shortName} sur Amazon.fr`}
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/70 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Guide comparatif associé
            </p>
            <p className="mt-0.5 font-display text-base font-bold text-zinc-900">
              {product.relatedGuideTitle}
            </p>
          </div>
        </div>
        <Link
          href={`/guides/${product.relatedGuideSlug}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-600"
        >
          <span>Lire le comparatif</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      <FaqSection title={`Questions fréquentes sur ${product.shortName}`} items={product.faq} />

      {siblings.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            Autres modèles du même rayon
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siblings.map((sibling) => (
              <ProductCard key={sibling.slug} product={sibling} />
            ))}
          </div>
        </section>
      )}

      <StickyProductBar
        name={product.shortName}
        budgetRange={product.budgetRange}
        amazonUrl={product.amazonUrl}
      />
    </div>
  );
}
