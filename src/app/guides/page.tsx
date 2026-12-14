import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GUIDES } from "@/data/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Guides comparatifs diagnostic OBD2 & batterie auto",
  description:
    "Tous nos guides techniques et duels comparatifs : valises OBD2 sans abonnement, compatibilité Stellantis SGW, FAP, boosters diesel et chargeurs AGM.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/guides`,
  },
  openGraph: {
    url: `${SITE_CONFIG.domain}/guides`,
    title: `Guides comparatifs auto | ${SITE_CONFIG.name}`,
    description:
      "Consultez l'ensemble de nos guides comparatifs pour choisir votre valise OBD2, booster de batterie, chargeur intelligent ou compresseur sans fil.",
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Guides comparatifs" },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Bibliothèque éditoriale — {GUIDES.length} guides comparatifs
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          Guides d&apos;achat et duels techniques auto
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Chaque guide répond directement à une question d&apos;achat précise avec tableau
          comparatif vérifié, vigilance sur les abonnements et compatibilité véhicules.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-zinc-100">
              <img
                src={guide.image}
                alt={guide.imageAlt}
                width={960}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                Mis à jour le {guide.updatedAt} · {guide.readingTime}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold leading-snug text-zinc-900 group-hover:text-amber-700">
                {guide.title}
              </p>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                {guide.metaDescription}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-amber-700">
                <span>Lire le guide complet</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
