import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de VerifMoteur : gestion des données, absence de compte utilisateur, fonctionnement local des outils et transparence affiliation.",
  alternates: { canonical: `${SITE_CONFIG.domain}/politique-confidentialite` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs
        items={[{ label: "Accueil", href: "/" }, { label: "Politique de confidentialité" }]}
      />

      <h1 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
        Politique de confidentialité
      </h1>

      <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700">
        <h2 className="font-display text-lg font-bold text-zinc-900">Collecte de données</h2>
        <p>
          {SITE_CONFIG.name} est un site statique sans création de compte utilisateur. Notre outil
          interactif de sélection de valise OBD2 fonctionne exclusivement dans votre navigateur :
          aucune donnée sur votre véhicule n&apos;est envoyée ni stockée sur un serveur.
        </p>

        <h2 className="pt-2 font-display text-lg font-bold text-zinc-900">Liens affiliés Amazon</h2>
        <p>
          Lorsque vous cliquez sur un lien sortant vers Amazon.fr, un identifiant de suivi
          partenaire permet d&apos;attribuer la recommandation à {SITE_CONFIG.name}. Le traitement
          des cookies sur Amazon.fr relève de la politique de confidentialité d&apos;Amazon.
        </p>

        <h2 className="pt-2 font-display text-lg font-bold text-zinc-900">Vos droits (RGPD)</h2>
        <p>
          Si vous nous contactez par e-mail ({SITE_CONFIG.email}), votre adresse est utilisée
          uniquement pour répondre à votre message et n&apos;est jamais cédée à des tiers. Vous
          pouvez demander la suppression de vos échanges à tout moment.
        </p>
      </section>
    </div>
  );
}
