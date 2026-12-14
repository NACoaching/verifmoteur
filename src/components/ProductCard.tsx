import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { AmazonButton } from "./AmazonButton";
import { SITE_CONFIG } from "@/config/site";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const topPros = product.pros.slice(0, 2);
  const topSpecs = product.keyMetrics.slice(0, 2);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs transition-shadow hover:shadow-md">
      <Link href={`/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-zinc-100">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={960}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-103"
        />
        <span className="absolute left-3 top-3 rounded-md bg-zinc-900/90 px-2.5 py-1 text-[11px] font-semibold text-amber-400">
          {product.badge}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          {product.brand}
        </p>
        <p className="mt-1 font-display text-lg font-bold leading-snug text-zinc-900">
          <Link href={`/${product.slug}`} className="hover:text-amber-700">
            {product.shortName}
          </Link>
        </p>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-zinc-900">{product.budgetRange}</span>
          <span className="text-[11px] text-zinc-500">({SITE_CONFIG.budgetDisclaimer})</span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-zinc-50 p-3 text-xs">
          {topSpecs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-zinc-500">{spec.label}</dt>
              <dd className="mt-0.5 font-semibold text-zinc-900">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-zinc-600">
          {topPros.map((pro) => (
            <li key={pro} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{pro}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2.5 pt-5">
          <AmazonButton href={product.amazonUrl} label="Voir sur Amazon.fr" fullWidth />
          <Link
            href={`/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
          >
            <span>Lire la fiche technique {product.shortName}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
