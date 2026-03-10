"use client";

import { ArrowUpDown, X, SlidersHorizontal } from "lucide-react";
import type { FoodCategory } from "@/lib/seasonal-data";

interface FilterBarProps {
  categories: FoodCategory[];
  activeCategories: FoodCategory[];
  onToggleCategory: (cat: FoodCategory) => void;
  sortOrder: "az" | "za" | "default";
  onSortChange: (order: "az" | "za" | "default") => void;
  onClearAll: () => void;
}

const CATEGORY_EMOJIS: Record<FoodCategory, string> = {
  Verdura: "🥦",
  Fruta: "🍎",
  Hortaliza: "🌿",
};

export function FilterBar({
  categories,
  activeCategories,
  onToggleCategory,
  sortOrder,
  onSortChange,
  onClearAll,
}: FilterBarProps) {
  const hasFilters = activeCategories.length > 0 || sortOrder !== "default";

  const cycleSortOrder = () => {
    if (sortOrder === "default") onSortChange("az");
    else if (sortOrder === "az") onSortChange("za");
    else onSortChange("default");
  };

  const sortLabel =
    sortOrder === "az" ? "A → Z" : sortOrder === "za" ? "Z → A" : "Ordenar";

  return (
    <div className="mb-6 space-y-3">
      {/* Chips de categoria */}
      <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Filtrar por categoria">
        <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground shrink-0">
          <SlidersHorizontal size={13} aria-hidden="true" />
          Filtrar:
        </span>
        {categories.map((cat) => {
          const isActive = activeCategories.includes(cat);
          return (
            <button
              key={cat}
              onClick={() => onToggleCategory(cat)}
              aria-pressed={isActive}
              aria-label={`Filtrar por ${cat}`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                backgroundColor: isActive ? "var(--primary)" : "var(--card)",
                color: isActive ? "var(--primary-foreground)" : "var(--muted-foreground)",
                borderColor: isActive ? "var(--primary)" : "var(--border)",
              }}
            >
              <span aria-hidden="true">{CATEGORY_EMOJIS[cat]}</span>
              {cat}
            </button>
          );
        })}
      </div>

      {/* Ordenar + limpiar */}
      <div className="flex items-center gap-2">
        <button
          onClick={cycleSortOrder}
          aria-label={`Orden actual: ${sortLabel}`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{
            backgroundColor:
              sortOrder !== "default" ? "var(--accent)" : "var(--card)",
            color:
              sortOrder !== "default"
                ? "var(--accent-foreground)"
                : "var(--muted-foreground)",
            borderColor:
              sortOrder !== "default" ? "var(--accent)" : "var(--border)",
          }}
        >
          <ArrowUpDown size={12} aria-hidden="true" />
          {sortLabel}
        </button>

        {hasFilters && (
          <button
            onClick={onClearAll}
            aria-label="Limpiar todos los filtros"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X size={12} aria-hidden="true" />
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}
