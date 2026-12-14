import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-zinc-900 text-zinc-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-lg font-bold text-white">{SITE_CONFIG.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Comparatifs techniques indépendants d&apos;outils de diagnostic OBD2, boosters,
              chargeurs de batterie et compresseurs portables pour particuliers.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Rayons</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/categorie/valises-obd2-ecran" className="hover:text-white">
                  Valises OBD2 avec écran
                </Link>
              </li>
              <li>
                <Link href="/categorie/boitiers-obd2-bluetooth" className="hover:text-white">
                  Boîtiers OBD2 Bluetooth
                </Link>
              </li>
              <li>
                <Link href="/categorie/boosters-batterie" className="hover:text-white">
                  Boosters de batterie
                </Link>
              </li>
              <li>
                <Link href="/categorie/chargeurs-batterie" className="hover:text-white">
                  Chargeurs mainteneurs
                </Link>
              </li>
              <li>
                <Link href="/categorie/compresseurs-testeurs" className="hover:text-white">
                  Compresseurs sans fil
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Guides &amp; Outil
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/selecteur-valise-obd2" className="hover:text-white">
                  Sélecteur de valise OBD2
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/meilleure-valise-diagnostic-obd2-francais"
                  className="hover:text-white"
                >
                  Meilleure valise OBD2 en français
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw"
                  className="hover:text-white"
                >
                  Compatibilité Stellantis SGW
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/meilleur-booster-batterie-voiture-diesel"
                  className="hover:text-white"
                >
                  Boosters pour moteur diesel
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white">
                  Tous nos guides comparatifs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Informations</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/a-propos" className="hover:text-white">
                  À propos &amp; méthodologie
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-white">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/politique-confidentialite" className="hover:text-white">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 text-xs leading-relaxed text-zinc-400">
          <p>{SITE_CONFIG.affiliateDisclosure}</p>
          <p className="mt-2">
            © {SITE_CONFIG.publishedYear} {SITE_CONFIG.name}. Les tranches budgétaires affichées
            sont purement indicatives. {SITE_CONFIG.availabilityNotice}.
          </p>
        </div>
      </div>
    </footer>
  );
}
