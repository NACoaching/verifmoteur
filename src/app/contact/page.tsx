import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter la rédaction de VerifMoteur pour signaler une évolution technique, une erreur sur une fiche produit ou une question éditoriale.",
  alternates: { canonical: `${SITE_CONFIG.domain}/contact` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]} />

      <header>
        <h1 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          Contacter {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Une question sur une fiche technique, un changement de caractéristique constructeur à
          signaler ou une demande éditoriale ? Vous pouvez nous écrire directement par e-mail.
        </p>
      </header>

      <section className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-amber-400">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-900">Adresse de contact</h2>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm font-semibold text-amber-700 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          Note : {SITE_CONFIG.name} est un guide comparatif indépendant et ne gère ni les commandes,
          ni le service après-vente des produits achetés sur Amazon.fr. Pour toute question liée à
          une commande, veuillez contacter directement le support Amazon.
        </p>
      </section>
    </div>
  );
}
