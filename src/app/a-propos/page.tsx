import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "À propos et méthodologie de comparaison",
  description:
    "Découvrez qui rédige VerifMoteur, notre méthode d'analyse technique des valises OBD2 et outils auto, ainsi que notre politique d'indépendance.",
  alternates: { canonical: `${SITE_CONFIG.domain}/a-propos` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]} />

      <header>
        <h1 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          À propos de {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          {SITE_CONFIG.name} est un média comparatif indépendant créé en {SITE_CONFIG.publishedYear}
          , dédié aux outils de diagnostic automobile OBD2 et à l&apos;équipement d&apos;entretien
          batterie et pneus pour particuliers.
        </p>
      </header>

      <section className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 font-display text-base font-bold text-amber-400">
            {SITE_CONFIG.author.initials}
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-900">
              {SITE_CONFIG.author.name}
            </h2>
            <p className="text-xs font-medium text-zinc-500">{SITE_CONFIG.author.role}</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-zinc-700">{SITE_CONFIG.author.bio}</p>
      </section>

      <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-zinc-900">
          Notre méthodologie de comparaison
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Chaque fiche et chaque guide publiés sur {SITE_CONFIG.name} s&apos;appuient exclusivement
          sur les spécifications techniques vérifiables des constructeurs : calculateurs couverts,
          fonctions de service réelles, présence ou non d&apos;un abonnement annuel, contraintes
          liées aux passerelles SGW, ampérage et cylindrées supportées pour les boosters, chimies
          compatibles pour les chargeurs.
        </p>
        <p className="text-sm leading-relaxed text-zinc-700">
          Nous n&apos;attribuons aucune note chiffrée arbitraire et nous n&apos;inventons aucun
          essai en laboratoire fictif : notre rôle est de clarifier les fiches techniques et de
          signaler les limites réelles de chaque appareil avant achat. Pour structurer nos
          tableaux comparatifs, relire nos guides et vérifier la cohérence des données techniques,
          l&apos;éditeur s&apos;appuie ponctuellement sur des <strong>outils d&apos;assistance
          éditoriale et d&apos;IA</strong>. Chaque dossier est relu, contrôlé et publié sous la
          responsabilité de <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong> (SIRET{" "}
          <strong>991 351 032 00024</strong>, 63500 Orbeil, France).
        </p>
      </section>

      <section className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
        <h2 className="font-display text-xl font-bold text-zinc-900">Financement &amp; transparence</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          {SITE_CONFIG.affiliateDisclosure} Ce modèle nous permet de financer le site sans
          publicité intrusive et sans coût supplémentaire pour le lecteur.
        </p>
        <p className="flex flex-wrap gap-4 text-sm">
          <Link href="/selecteur-valise-obd2" className="font-semibold text-amber-700 underline">
            Accéder au sélecteur de valise OBD2
          </Link>
          <Link href="/contact" className="font-semibold text-zinc-700 underline">
            Contacter l&apos;éditeur
          </Link>
          <Link href="/mentions-legales" className="font-semibold text-zinc-700 underline">
            Mentions légales &amp; RGPD
          </Link>
        </p>
      </section>
    </div>
  );
}
