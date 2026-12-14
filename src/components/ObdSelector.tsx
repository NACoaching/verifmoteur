"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";

type BrandGroup = "stellantis" | "renault" | "vag" | "other";
type VehicleAge = "before-2018" | "2018-plus";
type NeedType = "engine-only" | "four-systems" | "fap-pro" | "smartphone-no-sub";
type FormatPref = "no-sub" | "compact-phone" | "workshop-screen";

interface Recommendation {
  title: string;
  primaryProductSlug: string;
  primaryProductName: string;
  secondaryProductSlug: string;
  secondaryProductName: string;
  guideHref: string;
  guideAnchor: string;
  categoryHref: string;
  categoryAnchor: string;
  reason: string;
  sgwWarning: string | null;
}

function computeRecommendation(
  brand: BrandGroup,
  age: VehicleAge,
  need: NeedType,
  pref: FormatPref
): Recommendation {
  const hasSgwRisk =
    age === "2018-plus" && (brand === "stellantis" || brand === "renault");

  const sgwWarning = hasSgwRisk
    ? "Attention passerelle SGW : sur les véhicules Peugeot, Citroën, DS, Opel ou Renault/Dacia récents (2018+), la lecture des défauts moteur OBD2 reste accessible, mais les commandes actives et certains effacements avancés peuvent être bloqués sans accès passerelle constructeur."
    : null;

  if (need === "fap-pro" || pref === "workshop-screen") {
    return {
      title: "Tablette bidirectionnelle multi-services recommandée",
      primaryProductSlug: "autel-maxicom-mk808s",
      primaryProductName: "Autel MaxiCOM MK808S",
      secondaryProductSlug: "topdon-ad600s",
      secondaryProductName: "TOPDON AD600S (alternative sans abonnement)",
      guideHref: "/guides/valise-diagnostic-regeneration-fap",
      guideAnchor: "comparatif des valises OBD2 avec régénération FAP forcée",
      categoryHref: "/categorie/valises-obd2-ecran",
      categoryAnchor: "parcourir toutes les valises OBD2 à écran intégré",
      reason:
        "Pour les interventions poussées (tests actifs, 28+ services, codage injecteur ou suivi FAP), une tablette bidirectionnelle Android 11 évite les blocages rencontrés avec les petits lecteurs moteur.",
      sgwWarning,
    };
  }

  if (need === "four-systems") {
    return {
      title: "Valise autonome 4 systèmes sans abonnement recommandée",
      primaryProductSlug: "topdon-ad600s",
      primaryProductName: "TOPDON AD600S",
      secondaryProductSlug: "topdon-topscan-lite",
      secondaryProductName: "TOPDON Topscan Lite (alternative poche smartphone)",
      guideHref: "/guides/meilleure-valise-diagnostic-obd2-francais",
      guideAnchor: "voir notre sélection de valises OBD2 sans abonnement",
      categoryHref: "/categorie/valises-obd2-ecran",
      categoryAnchor: "parcourir toutes les valises OBD2 à écran intégré",
      reason:
        "La TOPDON AD600S couvre les 4 calculateurs clés (moteur, transmission, ABS, airbag) ainsi que 9 réinitialisations (vidange, purge ABS) avec mises à jour gratuites sans frais annuels.",
      sgwWarning,
    };
  }

  if (need === "smartphone-no-sub" || (pref === "compact-phone" && need !== "engine-only")) {
    return {
      title: "Boîtier OBD2 Bluetooth sans abonnement recommandé",
      primaryProductSlug: "klavkarr-210",
      primaryProductName: "klavkarr 210",
      secondaryProductSlug: "topdon-topscan-lite",
      secondaryProductName: "TOPDON Topscan Lite (plus complet la 1re année)",
      guideHref: "/guides/meilleur-boitier-obd2-bluetooth-smartphone",
      guideAnchor: "découvrir les adaptateurs OBD2 Bluetooth iOS et Android",
      categoryHref: "/categorie/boitiers-obd2-bluetooth",
      categoryAnchor: "voir tous les boîtiers OBD2 sur smartphone",
      reason:
        "Le klavkarr 210 offre une interface 100 % en français sur iPhone, Android, PC et Mac avec licence logicielle complète incluse et zéro abonnement annuel.",
      sgwWarning,
    };
  }

  if (pref === "compact-phone") {
    return {
      title: "Dongle OBD2 Bluetooth compact recommandé",
      primaryProductSlug: "topdon-topscan-lite",
      primaryProductName: "TOPDON Topscan Lite",
      secondaryProductSlug: "klavkarr-210",
      secondaryProductName: "klavkarr 210 (alternative sans abonnement)",
      guideHref: "/guides/meilleur-boitier-obd2-bluetooth-smartphone",
      guideAnchor: "découvrir les adaptateurs OBD2 Bluetooth iOS et Android",
      categoryHref: "/categorie/boitiers-obd2-bluetooth",
      categoryAnchor: "voir tous les boîtiers OBD2 sur smartphone",
      reason:
        "Pour garder un outil minuscule dans la boîte à gants tout en bénéficiant d'un diagnostic poussé sur smartphone, le Topscan Lite offre un excellent ticket d'entrée (avec 1 an inclus).",
      sgwWarning,
    };
  }

  return {
    title: "Lecteur de codes moteur autonome sans abonnement recommandé",
    primaryProductSlug: "ancel-ad310",
    primaryProductName: "Ancel AD310",
    secondaryProductSlug: "klavkarr-210",
    secondaryProductName: "klavkarr 210 (sur smartphone / PC)",
    guideHref: "/guides/meilleure-valise-diagnostic-obd2-francais",
    guideAnchor: "voir notre sélection de valises OBD2 sans abonnement",
    categoryHref: "/categorie/valises-obd2-ecran",
    categoryAnchor: "parcourir toutes les valises OBD2 à écran intégré",
    reason:
      "Si votre seul objectif est de lire et effacer un voyant moteur en français et contrôler l'état antipollution (I/M Readiness) sans application ni abonnement, l'Ancel AD310 va droit au but.",
    sgwWarning,
  };
}

export function ObdSelector() {
  const [brand, setBrand] = useState<BrandGroup>("stellantis");
  const [age, setAge] = useState<VehicleAge>("before-2018");
  const [need, setNeed] = useState<NeedType>("four-systems");
  const [pref, setPref] = useState<FormatPref>("no-sub");

  const rec = computeRecommendation(brand, age, need, pref);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            1. Groupe ou marque du véhicule
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {[
              { id: "stellantis", label: "Peugeot / Citroën / DS / Opel / Fiat" },
              { id: "renault", label: "Renault / Dacia / Nissan" },
              { id: "vag", label: "Volkswagen / Audi / Seat / Skoda" },
              { id: "other", label: "Autre marque européenne ou asiatique" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setBrand(item.id as BrandGroup)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  brand === item.id
                    ? "border-zinc-900 bg-zinc-900 text-amber-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            2. Année de mise en circulation
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {[
              { id: "before-2018", label: "Entre 2001 et 2017 (hors SGW)" },
              { id: "2018-plus", label: "2018 ou plus récent (vérification SGW)" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAge(item.id as VehicleAge)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  age === item.id
                    ? "border-zinc-900 bg-zinc-900 text-amber-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            3. Besoin principal de diagnostic
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {[
              { id: "engine-only", label: "Lire / effacer un voyant moteur" },
              { id: "four-systems", label: "Moteur + ABS / Airbag + vidange" },
              { id: "fap-pro", label: "FAP, codage injecteur, tests actifs" },
              { id: "smartphone-no-sub", label: "Diagnostic smartphone 100 % français" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setNeed(item.id as NeedType)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  need === item.id
                    ? "border-zinc-900 bg-zinc-900 text-amber-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            4. Préférence de format &amp; budget
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            {[
              { id: "no-sub", label: "Zéro abonnement prioritaire" },
              { id: "compact-phone", label: "Ultra-compact smartphone" },
              { id: "workshop-screen", label: "Tablette atelier complète" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPref(item.id as FormatPref)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  pref === item.id
                    ? "border-zinc-900 bg-zinc-900 text-amber-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setBrand("stellantis");
            setAge("before-2018");
            setNeed("four-systems");
            setPref("no-sub");
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Réinitialiser les choix</span>
        </button>
      </div>

      <div className="flex flex-col justify-between rounded-xl border-2 border-zinc-900 bg-zinc-900 p-6 text-white lg:col-span-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-400">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Recommandation instantanée
          </span>
          <p className="mt-3 font-display text-xl font-bold leading-snug text-white">
            {rec.title}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{rec.reason}</p>

          {rec.sgwWarning && (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <p>{rec.sgwWarning}</p>
            </div>
          )}

          <div className="mt-5 space-y-2.5">
            <Link
              href={`/${rec.primaryProductSlug}`}
              className="flex items-center justify-between rounded-lg bg-amber-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
            >
              <span>Voir la fiche : {rec.primaryProductName}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href={`/${rec.secondaryProductSlug}`}
              className="flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              <span>Alternative : {rec.secondaryProductName}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
          <p className="font-semibold text-zinc-300">Aller plus loin :</p>
          <ul className="mt-2 space-y-1.5">
            <li>
              <Link href={rec.guideHref} className="text-amber-400 underline hover:text-amber-300">
                {rec.guideAnchor}
              </Link>
            </li>
            <li>
              <Link href={rec.categoryHref} className="text-zinc-300 underline hover:text-white">
                {rec.categoryAnchor}
              </Link>
            </li>
            {brand === "stellantis" && (
              <li>
                <Link
                  href="/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw"
                  className="text-zinc-300 underline hover:text-white"
                >
                  consulter le guide compatibilité Stellantis SGW
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
