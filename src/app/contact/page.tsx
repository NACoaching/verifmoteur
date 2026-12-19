import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Nolwen Albanesi (éditeur de VerifMoteur) pour signaler une incompatibilité OBD2, une évolution de valise diagnostic ou une question éditoriale.",
  alternates: { canonical: `${SITE_CONFIG.domain}/contact` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]} />

      <header className="space-y-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700">
          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retours atelier &amp; mises à jour OBD2</span>
        </p>
        <h1 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          Contacter {SITE_CONFIG.name}
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
          Une mise à jour logicielle sur une valise diagnostic, un booster dont l&apos;ampérage réel
          a changé ou une compatibilité véhicule à préciser sur un de nos dossiers ? Envoyez-nous un
          message direct.
        </p>
      </header>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-amber-400">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-900">E-mail de la rédaction</h2>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm font-semibold text-amber-700 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        <div className="border-t border-zinc-200 pt-4 text-sm leading-relaxed text-zinc-700 space-y-2">
          <h2 className="font-display text-base font-bold text-zinc-900">
            Éditeur du site
          </h2>
          <p>
            {SITE_CONFIG.name} est édité par{" "}
            <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié à 63500
            Orbeil (France) — SIRET <strong>991 351 032 00024</strong> (SIREN 991 351 032).
          </p>
          <p className="text-xs text-zinc-500">
            Rappel : nous ne sommes pas un garage ni un vendeur de matériel auto. Pour un retour de
            valise défectueuse ou un câble manquant sur Amazon.fr, contactez le support Amazon ou le
            fabricant. Voir aussi nos{" "}
            <Link href="/mentions-legales" className="font-semibold text-amber-700 underline">
              mentions légales et politique RGPD
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
