"use client";

import { useEffect, useCallback } from "react";
import { X, Clock, Lightbulb, Layers, Refrigerator } from "lucide-react";
import type { FoodItem, Season } from "@/lib/seasonal-data";
import { SEASONS } from "@/lib/seasonal-data";

interface SeasonInfo {
  id: Season;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  mutedColor: string;
  months: string;
}

interface FoodDetailModalProps {
  food: FoodItem;
  seasonInfo: SeasonInfo;
  onClose: () => void;
}

export function FoodDetailModal({
  food,
  seasonInfo,
  onClose,
}: FoodDetailModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const otherSeasons = food.seasons.filter((s) => s !== seasonInfo.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${food.name}`}
    >
      {/* Fondo */}
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full sm:max-w-md bg-card rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:fade-in duration-200">
        {/* Hero */}
        <div
          className="relative h-40 flex items-center justify-center"
          style={{ backgroundColor: seasonInfo.bgColor }}
          aria-hidden="true"
        >
          <span className="text-8xl leading-none select-none">{food.emoji}</span>
          {/* Barra de arrastre (movil) */}
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-foreground/20 sm:hidden"
            aria-hidden="true"
          />
        </div>

        {/* Boton cerrar */}
        <button
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-card/90 text-foreground hover:bg-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X size={16} />
        </button>

        {/* Contenido */}
        <div className="p-6 space-y-4">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h2 className="text-xl font-bold text-foreground">{food.name}</h2>
              <span
                className="mt-0.5 shrink-0 text-xs font-medium px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: seasonInfo.mutedColor,
                  color: seasonInfo.color,
                }}
              >
                {food.category}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {food.description}
            </p>
          </div>

          {/* Pico de temporada */}
          <div
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ backgroundColor: seasonInfo.bgColor }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: seasonInfo.mutedColor }}
            >
              <Clock
                size={16}
                style={{ color: seasonInfo.color }}
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: seasonInfo.color }}>
                Mejor momento
              </p>
              <p className="text-sm font-semibold text-foreground">
                {food.peakMonths}
              </p>
            </div>
          </div>

          {/* Consejo de cocina */}
          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-accent/20">
              <Lightbulb size={16} className="text-accent" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-accent mb-0.5">
                Consejo de cocina
              </p>
              <p className="text-sm text-foreground leading-relaxed">{food.tip}</p>
            </div>
          </div>

          {/* Consejo de conservación */}
          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-winter/15">
              <Refrigerator size={16} className="text-winter" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium mb-0.5" style={{ color: "var(--winter)" }}>
                Consejo de conservación
              </p>
              <p className="text-sm text-foreground leading-relaxed">{food.storage}</p>
            </div>
          </div>

          {/* Tambien en temporada */}
          {otherSeasons.length > 0 && (
            <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-muted">
                <Layers
                  size={16}
                  className="text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1.5">
                  También disponible en
                </p>
                <div className="flex gap-1.5 flex-wrap">
                  {otherSeasons.map((s) => {
                    const info = SEASONS.find((si) => si.id === s)!;
                    return (
                      <span
                        key={s}
                        className="text-xs px-2.5 py-1 rounded-full border font-medium"
                        style={{
                          borderColor: info.color,
                          color: info.color,
                          backgroundColor: info.bgColor,
                        }}
                      >
                        {info.emoji} {info.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
