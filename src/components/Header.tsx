"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wrench,
  Compass,
  BookOpen,
  Cpu,
  Bluetooth,
  Zap,
  BatteryCharging,
  Gauge,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const CATEGORY_ITEMS: NavItem[] = [
  { href: "/categorie/valises-obd2-ecran", label: "Valises OBD2", icon: Cpu },
  { href: "/categorie/boitiers-obd2-bluetooth", label: "OBD2 Bluetooth", icon: Bluetooth },
  { href: "/categorie/boosters-batterie", label: "Boosters", icon: Zap },
  { href: "/categorie/chargeurs-batterie", label: "Chargeurs", icon: BatteryCharging },
  { href: "/categorie/compresseurs-testeurs", label: "Compresseurs", icon: Gauge },
];

const DESKTOP_NAV_ITEMS: NavItem[] = [
  ...CATEGORY_ITEMS,
  { href: "/guides", label: "Guides", icon: BookOpen },
];

export function Header() {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateScrollState = () => {
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 180, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3.5 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-zinc-900 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-amber-500">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-display truncate text-base font-bold tracking-tight text-zinc-900 sm:text-lg">
              {SITE_CONFIG.name}
            </span>
            <span className="truncate text-[10px] font-medium text-zinc-500 sm:text-[11px]">
              Diagnostic OBD2 &amp; Atelier Auto
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1.5 lg:flex">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-amber-50 font-semibold text-amber-800 ring-1 ring-amber-200"
                    : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-2.5 py-2 text-xs font-semibold text-zinc-800 shadow-xs transition-colors hover:border-amber-500 hover:bg-amber-50/60 lg:hidden"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>Guides</span>
          </Link>
          <Link
            href="/selecteur-valise-obd2"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-600 sm:px-3.5 sm:text-sm"
          >
            <Compass className="h-3.5 w-3.5 shrink-0 text-amber-400 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Sélecteur OBD2</span>
          </Link>
        </div>
      </div>

      <div className="relative border-t border-zinc-200/80 bg-zinc-100/80 lg:hidden">
        <div
          ref={scrollRef}
          className="no-scrollbar mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-3.5 py-2.5 pr-12"
        >
          {CATEGORY_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-xs"
                    : "border-zinc-300 bg-white text-zinc-800 shadow-[0_1px_2px_rgba(24,24,27,0.06)] hover:border-amber-500 hover:bg-amber-50/70 hover:text-zinc-900"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-amber-400" : "text-amber-600"}`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {canScrollRight && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-zinc-100 via-zinc-100/90 to-transparent pl-6 pr-2.5">
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Voir les autres catégories"
              className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-colors hover:border-amber-500 hover:text-amber-700"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
