import Link from "next/link";
import { Wrench, Compass, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

const NAV_ITEMS = [
  { href: "/categorie/valises-obd2-ecran", label: "Valises OBD2" },
  { href: "/categorie/boitiers-obd2-bluetooth", label: "OBD2 Bluetooth" },
  { href: "/categorie/boosters-batterie", label: "Boosters" },
  { href: "/categorie/chargeurs-batterie", label: "Chargeurs" },
  { href: "/categorie/compresseurs-testeurs", label: "Compresseurs" },
  { href: "/guides", label: "Guides" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-zinc-900 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-amber-500">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-zinc-900">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[11px] font-medium text-zinc-500">
              Diagnostic OBD2 &amp; Atelier Auto
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-700 transition-colors hover:text-amber-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 lg:hidden"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guides</span>
          </Link>
          <Link
            href="/selecteur-valise-obd2"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-600 sm:text-sm"
          >
            <Compass className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>Sélecteur OBD2</span>
          </Link>
        </div>
      </div>

      <div className="border-t border-zinc-100 bg-zinc-50/80 lg:hidden">
        <div className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-2 text-xs font-medium text-zinc-700">
          {NAV_ITEMS.slice(0, 5).map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-amber-700">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
