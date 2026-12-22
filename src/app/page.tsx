import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, Wrench, Gauge } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { GUIDES } from "@/data/guides";
import { ProductCard } from "@/components/ProductCard";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";

export const metadata: Metadata = {
  title: "Valise diagnostic OBD2 & entretien auto : comparatifs 2026",
  description:
    "Comparatifs techniques de valises diagnostic OBD2 en français, boîtiers Bluetooth sans abonnement, boosters diesel, chargeurs AGM et compresseurs sans fil.",
  openGraph: {
    url: `${SITE_CONFIG.domain}/`,
    title: "VerifMoteur — Comparatifs valises OBD2 et outils auto",
    description:
      "Comparez les valises OBD2 sans abonnement, compatibilités SGW, boosters diesel et chargeurs de batterie selon leurs fiches techniques vérifiées.",
  },
};

const FEATURED_SLUGS = [
  "topdon-ad600s",
  "klavkarr-210",
  "noco-boost-gb70",
  "ctek-mxs-5-0",
  "autel-maxicom-mk808s",
  "xiaomi-air-compressor-2",
];

export default function HomePage() {
  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    inLanguage: "fr-FR",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/images/og-default.jpg`,
  };

  return (
    <div className="space-y-14">
      <link rel="canonical" href={`${SITE_CONFIG.domain}/`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900 text-white">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-400">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              Diagnostic OBD2 &amp; autonomie auto 2026
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Choisir sa valise OBD2 et son matériel auto sans se tromper de compatibilité
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {SITE_CONFIG.name} compare les valises de diagnostic en français, boîtiers Bluetooth
              sans abonnement, boosters diesel, chargeurs AGM et compresseurs sans fil à partir de
              leurs caractéristiques techniques vérifiées : couverture calculateurs, passerelle SGW
              et coût réel des mises à jour.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/selecteur-valise-obd2"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Utiliser le sélecteur de valise OBD2 par véhicule</span>
              </Link>
              <Link
                href="/guides/meilleure-valise-diagnostic-obd2-francais"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500"
              >
                <span>Comparatif des valises de diagnostic OBD2 en français</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src="/images/hero-atelier.webp"
              alt="Équipement de diagnostic automobile OBD2 sur un établi d'atelier propre"
              width={1280}
              height={720}
              className="aspect-[16/10] w-full rounded-xl border border-zinc-700 object-cover"
            />
          </div>
        </div>
      </section>

      <AffiliateDisclaimer />

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-900">
              Nos 5 rayons diagnostic &amp; entretien auto
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Chaque rayon regroupe nos fiches techniques vérifiées, filtres par usage et guides
              d&apos;achat dédiés.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorie/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-zinc-100">
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-display text-lg font-bold text-zinc-900 group-hover:text-amber-700">
                  {cat.name}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                  {cat.heroIntro}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-amber-700">
                  <span>Explorer le rayon {cat.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-900">
              Sélection technique : les références clés de chaque catégorie
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Fiches vérifiées avec spécifications constructeurs, limites réelles et tranches
              budgétaires indicatives.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-900">
              Guides comparatifs et duels techniques
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Nos analyses détaillées pour arbitrer selon votre motorisation, votre budget et
              l&apos;année de votre véhicule.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800"
          >
            <span>Voir tous les guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition-colors hover:border-amber-400 hover:bg-white"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                {guide.isInformational ? "Guide diagnostic" : "Guide comparatif"} ·{" "}
                {guide.readingTime}
              </p>
              <p className="mt-1.5 font-display text-base font-bold leading-snug text-zinc-900 group-hover:text-amber-700">
                {guide.title}
              </p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                {guide.metaDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 md:grid-cols-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-bold text-zinc-900">
              Transparence abonnements &amp; SGW
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600">
              Nous signalons systématiquement les renouvellements annuels après 1 an et les
              contraintes de passerelle SGW sur les véhicules récents.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-bold text-zinc-900">
              Données constructeurs vérifiées
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600">
              Chaque fiche repose sur les caractéristiques techniques vérifiables (systèmes
              couverts, ampérage, cylindrée diesel, pression PSI), sans note inventée.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-bold text-zinc-900">
              Méthodologie indépendante
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600">
              Rédigé par {SITE_CONFIG.author.name}.{" "}
              <Link href="/a-propos" className="font-semibold text-amber-700 underline">
                Découvrir notre méthodologie
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
