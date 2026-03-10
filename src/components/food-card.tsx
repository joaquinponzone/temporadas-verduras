"use client";

import type { FoodItem, Season } from "@/lib/seasonal-data";
import { SEASONS } from "@/lib/seasonal-data";
import { Clock, ChevronRight } from "lucide-react";

interface SeasonInfo {
  id: Season;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  mutedColor: string;
  months: string;
}

interface FoodCardProps {
  food: FoodItem;
  seasonInfo: SeasonInfo;
  onClick: () => void;
}

const CATEGORY_COLOR_VARS: Record<string, string> = {
  Verdura: "var(--category-verdura)",
  Fruta: "var(--category-fruta)",
  Hortaliza: "var(--category-hortaliza)",
};

const ALL_SEASONS_COUNT = 4;

export function FoodCard({ food, seasonInfo, onClick }: FoodCardProps) {
  const crossSeasonBadges = food.seasons.filter((s) => s !== seasonInfo.id);
  const isAllYear = food.seasons.length === ALL_SEASONS_COUNT;

  return (
    <button
      onClick={onClick}
      aria-label={`Ver detalle de ${food.name}`}
      className="group w-full text-left rounded-2xl border border-border bg-card overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring p-0"
    >
      {/* Banda superior de color */}
      <div
        className="h-24 flex items-end justify-center pb-3 relative"
        style={{ backgroundColor: seasonInfo.bgColor }}
        aria-hidden="true"
      >
        <span className="transition-transform duration-200 group-hover:scale-110 select-none text-5xl leading-none block">
          {food.emoji}
        </span>
        {/* Punto de categoria */}
        <span
          className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full"
          style={{
            backgroundColor:
              CATEGORY_COLOR_VARS[food.category] ?? "var(--muted-foreground)",
          }}
          title={food.category}
        />
      </div>

      {/* Cuerpo */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1 mb-1">
          <h3 className="text-sm font-semibold text-foreground leading-tight text-balance">
            {food.name}
          </h3>
          <ChevronRight
            size={14}
            className="shrink-0 text-muted-foreground mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-hidden="true"
          />
        </div>

        <span
          className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full mb-2"
          style={{
            backgroundColor: seasonInfo.mutedColor,
            color: seasonInfo.color,
          }}
        >
          {food.category}
        </span>

        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-2">
          {food.description}
        </p>

        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock size={10} aria-hidden="true" />
          <span>{food.peakMonths}</span>
        </div>

        <div className="mt-2 flex gap-1 flex-wrap min-h-6 items-center">
          {isAllYear ? (
            <span
              className="text-[10px] px-1.5 py-0.5 rounded-full border border-muted-foreground/30 text-muted-foreground bg-muted/50"
            >
              Todo el año
            </span>
          ) : (
            crossSeasonBadges.map((s) => {
              const info = SEASONS.find((si) => si.id === s)!;
              return (
                <span
                  key={s}
                  className="text-[10px] px-1.5 py-0.5 rounded-full border"
                  style={{
                    borderColor: info.color,
                    color: info.color,
                    backgroundColor: info.bgColor,
                  }}
                >
                  {info.emoji} {info.label}
                </span>
              );
            })
          )}
        </div>
      </div>
    </button>
  );
}
