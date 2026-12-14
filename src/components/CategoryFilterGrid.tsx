"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface CategoryFilterGridProps {
  products: Product[];
  filterLabel: string;
  filterOptions: { value: string; label: string }[];
}

const BUDGET_OPTIONS = [
  { value: "all", label: "Tous les budgets" },
  { value: "moins-60", label: "Moins de 60 €" },
  { value: "60-150", label: "60 € à 150 €" },
  { value: "150-300", label: "150 € à 300 €" },
  { value: "plus-300", label: "Plus de 300 €" },
];

export function CategoryFilterGrid({
  products,
  filterLabel,
  filterOptions,
}: CategoryFilterGridProps) {
  const [selectedTag, setSelectedTag] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");

  const filtered = products.filter((product) => {
    const matchTag = selectedTag === "all" || product.filterTag === selectedTag;
    const matchBudget = selectedBudget === "all" || product.budgetBucket === selectedBudget;
    return matchTag && matchBudget;
  });

  const availableBudgets = new Set(products.map((p) => p.budgetBucket));
  const relevantBudgetOptions = BUDGET_OPTIONS.filter(
    (opt) => opt.value === "all" || availableBudgets.has(opt.value as Product["budgetBucket"])
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            {filterLabel} :
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelectedTag(opt.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedTag === opt.value
                  ? "bg-zinc-900 text-amber-400"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {relevantBudgetOptions.length > 2 && (
          <div className="flex items-center gap-2">
            <label htmlFor="budget-filter" className="text-xs font-semibold text-zinc-500">
              Budget :
            </label>
            <select
              id="budget-filter"
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800"
            >
              {relevantBudgetOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
          <p className="text-sm text-zinc-600">
            Aucun modèle ne combine exactement ces deux filtres dans ce rayon.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag("all");
              setSelectedBudget("all");
            }}
            className="mt-3 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-600"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
