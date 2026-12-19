import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales, hébergement, propriété intellectuelle et mention Partenaire Amazon de VerifMoteur.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/mentions-legales` },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]} />

      <h1 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
        Mentions légales
      </h1>

      <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700">
        <h2 className="font-display text-lg font-bold text-zinc-900">1. Éditeur du site</h2>
        <p>
          Le site <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.productionDomain}) est un site
          éditorial indépendant dédié à l&apos;information et à la comparaison d&apos;outils de
          diagnostic automobile et d&apos;entretien véhicule, édité par{" "}
          <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>.
        </p>
        <p>
          Directeur de publication : Nolwen Albanesi<br />
          SIRET : 991 351 032 00024 (SIREN : 991 351 032)<br />
          Domiciliation : 63500 Orbeil, France<br />
          Contact :{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-amber-700 font-semibold underline">
            {SITE_CONFIG.email}
          </a>{" "}
          — ou via la{" "}
          <Link href="/contact" className="text-amber-700 font-semibold underline">
            page Contact
          </Link>
          .
        </p>

        <h2 className="pt-2 font-display text-lg font-bold text-zinc-900">2. Hébergement</h2>
        <p>
          Le site est hébergé sur l&apos;infrastructure Cloudflare Pages (Cloudflare, Inc., 101
          Townsend St, San Francisco, CA 94107, États-Unis).
        </p>

        <h2 className="pt-2 font-display text-lg font-bold text-zinc-900">
          3. Programme Partenaires Amazon
        </h2>
        <p>{SITE_CONFIG.affiliateDisclosure}</p>
        <p>
          Les tranches budgétaires mentionnées sur le site sont purement indicatives.{" "}
          {SITE_CONFIG.availabilityNotice}.
        </p>

        <h2 className="pt-2 font-display text-lg font-bold text-zinc-900">4. Responsabilité</h2>
        <p>
          Les informations techniques publiées ont une vocation informative. Avant toute
          intervention sur votre véhicule (diagnostic, recharge batterie, démarrage au booster),
          reportez-vous toujours aux consignes de sécurité du manuel constructeur de votre voiture
          et de l&apos;équipement utilisé.
        </p>

        <h2 id="confidentialite" className="pt-2 font-display text-lg font-bold text-zinc-900">
          5. Données personnelles &amp; Confidentialité (RGPD)
        </h2>
        <p>
          Conformément au RGPD (UE 2016/679) et à la loi Informatique et Libertés,{" "}
          {SITE_CONFIG.name} ne propose ni création de compte utilisateur ni collecte de données
          personnelles à des fins publicitaires. Les échanges par e-mail à{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-amber-700 font-semibold underline">
            {SITE_CONFIG.email}
          </a>{" "}
          sont utilisés uniquement pour répondre à votre demande et peuvent être supprimés sur simple
          demande.
        </p>
      </section>
    </div>
  );
}
