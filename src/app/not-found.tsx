import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 text-center sm:p-12">
      <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Erreur 404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900">
        Cette page est introuvable
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
        Le lien que vous avez suivi n&apos;existe plus ou a été déplacé. Accédez directement à nos
        comparatifs techniques ou au sélecteur de valise OBD2.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
        >
          <span>Retour à l&apos;accueil</span>
        </Link>
        <Link
          href="/selecteur-valise-obd2"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
        >
          <Compass className="h-4 w-4 text-amber-600" aria-hidden="true" />
          <span>Sélecteur OBD2</span>
        </Link>
      </div>

      <div className="mt-8 border-t border-zinc-200 pt-6 text-left">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
          Pages les plus consultées
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <Link
              href="/guides/meilleure-valise-diagnostic-obd2-francais"
              className="inline-flex items-center gap-1.5 font-medium text-amber-700 hover:underline"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Meilleure valise diagnostic OBD2 en français sans abonnement</span>
            </Link>
          </li>
          <li>
            <Link
              href="/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw"
              className="inline-flex items-center gap-1.5 font-medium text-amber-700 hover:underline"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Valise diagnostic Peugeot, Citroën &amp; Stellantis (SGW)</span>
            </Link>
          </li>
          <li>
            <Link
              href="/guides/meilleur-booster-batterie-voiture-diesel"
              className="inline-flex items-center gap-1.5 font-medium text-amber-700 hover:underline"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Meilleur booster de batterie pour voiture diesel</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
