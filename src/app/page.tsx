"use client";

import { useState, useMemo, useCallback } from "react";
import type { Season, FoodCategory, FoodItem } from "@/lib/seasonal-data";
import { ALL_FOODS, SEASONS, CATEGORIES } from "@/lib/seasonal-data";
import { SeasonTabs } from "@/components/season-tabs";
import { SearchBar } from "@/components/search-bar";
import { FilterBar } from "@/components/filter-bar";
import { FoodGrid } from "@/components/food-grid";
import { FoodDetailModal } from "@/components/food-detail-modal";
import { ThemeToggle } from "@/components/theme-toggle";

export default function SeasonalFoodApp() {
  const [activeSeason, setActiveSeason] = useState<Season>("primavera");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState<FoodCategory[]>([]);
  const [sortOrder, setSortOrder] = useState<"az" | "za" | "default">("default");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const seasonInfo = SEASONS.find((s) => s.id === activeSeason)!;

  const filteredFoods = useMemo(() => {
    let foods = ALL_FOODS.filter((f) => f.seasons.includes(activeSeason));

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      foods = foods.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      );
    }

    if (activeCategories.length > 0) {
      foods = foods.filter((f) => activeCategories.includes(f.category));
    }

    if (sortOrder === "az") foods = [...foods].sort((a, b) => a.name.localeCompare(b.name, "es"));
    if (sortOrder === "za") foods = [...foods].sort((a, b) => b.name.localeCompare(a.name, "es"));

    return foods;
  }, [activeSeason, searchQuery, activeCategories, sortOrder]);

  const toggleCategory = useCallback((cat: FoodCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const handleSeasonChange = useCallback((season: Season) => {
    setActiveSeason(season);
    setSearchQuery("");
    setActiveCategories([]);
    setSortOrder("default");
  }, []);

  const itemLabel = filteredFoods.length === 1 ? "alimento" : "alimentos";

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Encabezado */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl" aria-hidden="true">{seasonInfo.emoji}</span>
            <div>
              <h1 className="text-lg font-bold text-foreground leading-tight tracking-tight">De Temporada</h1>
              <p className="text-xs text-muted-foreground leading-tight">Guía de alimentos estacionales</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground border border-border">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: seasonInfo.color }} aria-hidden="true" />
              {seasonInfo.label} &bull; {seasonInfo.months}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-16">
        {/* Pestañas de estación */}
        <SeasonTabs
          seasons={SEASONS}
          activeSeason={activeSeason}
          onSeasonChange={handleSeasonChange}
        />

        {/* Banner de temporada */}
        <div
          className="rounded-2xl px-6 py-5 mb-6 flex items-center justify-between overflow-hidden"
          style={{ backgroundColor: seasonInfo.bgColor }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: seasonInfo.color }}>
              En temporada ahora
            </p>
            <h2 className="text-2xl font-bold text-balance text-card-foreground">
              {seasonInfo.label}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredFoods.length} {itemLabel} en su punto óptimo
            </p>
          </div>
          <span className="text-6xl select-none" aria-hidden="true" style={{ lineHeight: 1 }}>
            {seasonInfo.emoji}
          </span>
        </div>

        {/* Busqueda */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={`Buscar en ${seasonInfo.label.toLowerCase()}…`}
        />

        {/* Filtros */}
        <FilterBar
          categories={CATEGORIES}
          activeCategories={activeCategories}
          onToggleCategory={toggleCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          onClearAll={() => {
            setActiveCategories([]);
            setSortOrder("default");
            setSearchQuery("");
          }}
        />

        {/* Grilla de alimentos */}
        <FoodGrid
          foods={filteredFoods}
          seasonInfo={seasonInfo}
          onSelectFood={setSelectedFood}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-4">
        <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col items-center gap-1.5 text-center">
          <p className="text-sm text-muted-foreground">
            Guía de alimentos frescos de temporada para el hemisferio sur.
          </p>
          <p className="text-sm text-muted-foreground">
            Hecho con{" "}
            <span className="text-red-500" aria-label="amor">♥</span>
            {" "}por{" "}
            <a
              href="https://github.com/joaquinponzone"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors underline underline-offset-2"
            >
              @joaquinponzone
            </a>
          </p>
        </div>
      </footer>

      {/* Modal de detalle */}
      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          seasonInfo={seasonInfo}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
}
