import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { getProductBySlug } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { AmazonButton } from "@/components/AmazonButton";
import { ProductCard } from "@/components/ProductCard";
import { FaqSection } from "@/components/FaqSection";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const canonical = `${SITE_CONFIG.domain}/guides/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${guide.metaTitle} | ${SITE_CONFIG.name}`,
      description: guide.metaDescription,
      images: [{ url: guide.image, width: 960, height: 720, alt: guide.imageAlt }],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const featuredProducts = guide.featuredProductSlugs
    .map((pSlug) => getProductBySlug(pSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const isNonCommercial =
    Boolean(guide.isInformational) ||
    (featuredProducts.length === 0 && guide.comparisonRows.length === 0);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    image: `${SITE_CONFIG.domain}${guide.image}`,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
      url: `${SITE_CONFIG.domain}/a-propos`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/images/og-default.jpg`,
      },
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
  };

  return (
    <article className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.metaTitle },
        ]}
      />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-bold text-amber-400">
            {SITE_CONFIG.author.initials}
          </span>
          <span>
            Par{" "}
            <Link href="/a-propos" className="font-semibold text-zinc-900 hover:text-amber-600 transition-colors">
              {SITE_CONFIG.author.name}
            </Link>
          </span>
          <span>·</span>
          <span>Publié le {guide.publishedAt}</span>
          <span>·</span>
          <span>Mis à jour le {guide.updatedAt}</span>
          <span>·</span>
          <span>Lecture {guide.readingTime}</span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
          {guide.title}
        </h1>

        <div className="rounded-xl border-l-4 border-amber-600 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            {guide.answerFirstLabel || "Réponse directe"}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-800 sm:text-base">
            {guide.answerFirst}
          </p>
        </div>
      </header>

      {!isNonCommercial && <AffiliateDisclaimer />}

      {!isNonCommercial && guide.comparisonRows.length > 0 && (
        <section aria-label="Tableau comparatif synthétique">
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            Tableau comparatif synthétique
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-900 text-xs uppercase tracking-wider text-white">
                  <th className="px-4 py-3">Modèle</th>
                  <th className="px-4 py-3">{guide.tableHeaders[0]}</th>
                  <th className="px-4 py-3">{guide.tableHeaders[1]}</th>
                  <th className="px-4 py-3">{guide.tableHeaders[2]}</th>
                  <th className="px-4 py-3">Budget indicatif</th>
                  <th className="px-4 py-3">Accès</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {guide.comparisonRows.map((row) => {
                  const prod = getProductBySlug(row.productSlug);
                  if (!prod) return null;
                  return (
                    <tr key={row.productSlug} className="hover:bg-zinc-50">
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/${prod.slug}`}
                          className="font-semibold text-zinc-900 hover:text-amber-700"
                        >
                          {prod.shortName}
                        </Link>
                        <p className="text-xs text-amber-700">{row.role}</p>
                      </td>
                      <td className="px-4 py-3.5 text-zinc-700">{row.criterion1}</td>
                      <td className="px-4 py-3.5 text-zinc-700">{row.criterion2}</td>
                      <td className="px-4 py-3.5 text-zinc-700">{row.criterion3}</td>
                      <td className="px-4 py-3.5 font-medium text-zinc-900">{row.budgetRange}</td>
                      <td className="px-4 py-3.5">
                        <AmazonButton href={prod.amazonUrl} label="Amazon.fr" size="sm" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            {SITE_CONFIG.budgetDisclaimer}. {SITE_CONFIG.availabilityNotice}.
          </p>
        </section>
      )}

      {!isNonCommercial && featuredProducts.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            Les modèles retenus en détail
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}

      {guide.referenceTable && (
        <section aria-label={guide.referenceTable.heading}>
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            {guide.referenceTable.heading}
          </h2>
          {guide.referenceTable.intro && (
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {guide.referenceTable.intro}
            </p>
          )}
          <div className="guide-table-scroll mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-900 text-xs uppercase tracking-wider text-white">
                  {guide.referenceTable.headers.map((header) => (
                    <th key={header} className="px-4 py-3">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {guide.referenceTable.rows.map((row) => (
                  <tr key={row[0]} className="hover:bg-zinc-50">
                    {row.map((cell, idx) => (
                      <td
                        key={`${row[0]}-${idx}`}
                        className={
                          idx === 0
                            ? "whitespace-nowrap px-4 py-3.5 font-mono font-bold text-amber-700"
                            : "px-4 py-3.5 text-zinc-700"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {guide.referenceTable.note && (
            <p className="mt-2 text-xs text-zinc-500">{guide.referenceTable.note}</p>
          )}
        </section>
      )}

      <section className="space-y-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        {guide.sections.map((section) => (
          <div key={section.heading} className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-zinc-900">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-zinc-700 sm:text-base">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-700">
                {section.bullets.map((item) => (
                  <li key={item.slice(0, 32)} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-900">
              {isNonCommercial
                ? "Méthodologie éditoriale et limites du diagnostic OBD2"
                : "Comment nous sélectionnons nos équipements"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {isNonCommercial ? (
                <>
                  Ce dossier pratique est rédigé et vérifié par {SITE_CONFIG.author.name} à partir
                  des spécifications publiques de la norme OBD2 / EOBD (ISO 15031-6 et SAE J2012)
                  et de la réglementation française du contrôle technique. Il ne contient aucun
                  lien affilié ni recommandation sponsorisée. Un code défaut reste un point de
                  départ d&apos;analyse et ne remplace pas un contrôle mécanique en atelier en cas
                  de doute sur la sécurité. Dernière vérification éditoriale : {guide.updatedAt}.
                </>
              ) : (
                <>
                  Les sélections de {SITE_CONFIG.name} sont établies par {SITE_CONFIG.author.name} à
                  partir des spécifications constructeurs vérifiables (calculateurs pris en charge,
                  politique d&apos;abonnement, compatibilité véhicules, ampérage et cylindrée
                  annoncés). Aucun classement n&apos;est sponsorisé par une marque. Dernière
                  vérification éditoriale : {guide.updatedAt}.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-zinc-900">Pour approfondir</h2>
        <ul className="mt-3 space-y-2">
          {guide.internalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:underline"
              >
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{link.anchor}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection title="Questions fréquentes" items={guide.faq} />
    </article>
  );
}
