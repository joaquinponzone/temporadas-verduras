"use client";

import type { FoodItem, Season } from "@/lib/seasonal-data";
import { FoodCard } from "@/components/food-card";
import { Leaf } from "lucide-react";

interface SeasonInfo {
  id: Season;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  mutedColor: string;
  months: string;
}

interface FoodGridProps {
  foods: FoodItem[];
  seasonInfo: SeasonInfo;
  onSelectFood: (food: FoodItem) => void;
}

export function FoodGrid({ foods, seasonInfo, onSelectFood }: FoodGridProps) {
  if (foods.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
        <span className="text-5xl" aria-hidden="true">🔍</span>
        <h3 className="text-base font-semibold text-foreground">
          No se encontraron alimentos
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Probá ajustando la búsqueda o limpiando los filtros activos.
        </p>
      </div>
    );
  }

  const itemLabel = foods.length === 1 ? "resultado" : "resultados";

  return (
    <section aria-label={`Alimentos de ${seasonInfo.label}`}>
      <div className="flex items-center gap-2 mb-4">
        <Leaf size={14} style={{ color: seasonInfo.color }} aria-hidden="true" />
        <p className="text-xs text-muted-foreground">
          Mostrando{" "}
          <span className="font-semibold text-foreground">{foods.length}</span>{" "}
          {itemLabel}
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            seasonInfo={seasonInfo}
            onClick={() => onSelectFood(food)}
          />
        ))}
      </div>
    </section>
  );
}
