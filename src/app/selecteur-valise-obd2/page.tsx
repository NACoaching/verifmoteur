import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ObdSelector } from "@/components/ObdSelector";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";

export const metadata: Metadata = {
  title: "Sélecteur de valise OBD2 par véhicule & SGW",
  description:
    "Outil interactif gratuit pour identifier le type de valise OBD2 compatible avec votre marque, année (alerte SGW) et besoin sans abonnement caché.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/selecteur-valise-obd2`,
  },
  openGraph: {
    url: `${SITE_CONFIG.domain}/selecteur-valise-obd2`,
    title: "Sélecteur de valise diagnostic OBD2 par véhicule | VerifMoteur",
    description:
      "Trouvez en 4 clics la valise OBD2 adaptée à votre voiture (Stellantis, Renault, VAG) et vérifiez les risques de blocage SGW.",
  },
};

export default function ObdSelectorPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Sélecteur de valise OBD2" },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Outil interactif gratuit — 100 % navigateur
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          Sélecteur de valise diagnostic OBD2 par véhicule
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Cet outil gratuit fonctionne entièrement dans votre navigateur (sans inscription ni envoi
          de données). En quatre critères — groupe constructeur, année de mise en circulation,
          besoin mécanique et préférence de format — il identifie le type de valise adapté et vous
          alerte sur les risques de blocage liés à la passerelle de sécurité SGW.
        </p>
      </header>

      <ObdSelector />

      <AffiliateDisclaimer />

      <section className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-zinc-900">
          Comment fonctionne ce sélecteur de compatibilité OBD2 ?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          En Europe, la prise OBD2/EOBD est obligatoire sur les voitures essence depuis 2001 et
          diesel depuis 2004, mais toutes les valises ne donnent pas accès aux mêmes calculateurs.
          Notre sélecteur croise votre profil avec les capacités réelles des modèles comparés sur{" "}
          {SITE_CONFIG.name} : lecture moteur seule, 4 systèmes (moteur, boîte, ABS, airbag),
          fonctions de service avancées (FAP, injecteurs) et absence d&apos;abonnement annuel.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/guides/meilleure-valise-diagnostic-obd2-francais"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Voir notre sélection de valises OBD2 sans abonnement
          </Link>
          <Link
            href="/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Consulter le guide compatibilité Stellantis SGW
          </Link>
          <Link
            href="/guides/valise-diagnostic-regeneration-fap"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Comparatif des valises OBD2 avec régénération FAP forcée
          </Link>
          <Link
            href="/guides/meilleur-boitier-obd2-bluetooth-smartphone"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Découvrir les adaptateurs OBD2 Bluetooth iOS et Android
          </Link>
          <Link
            href="/categorie/valises-obd2-ecran"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Parcourir toutes les valises OBD2 à écran intégré
          </Link>
          <Link
            href="/categorie/boitiers-obd2-bluetooth"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Voir tous les boîtiers OBD2 sur smartphone
          </Link>
          <Link
            href="/guides/voyant-moteur-allume-codes-defauts-obd2"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            Décrypter les 15 codes défauts OBD2 d&apos;un voyant moteur allumé
          </Link>
          <Link
            href="/guides/meilleur-booster-batterie-voiture-diesel"
            className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-900 hover:border-amber-400 hover:text-amber-700"
          >
            S&apos;équiper d&apos;un booster de batterie autonome pour diesel
          </Link>
        </div>
      </section>
    </div>
  );
}
