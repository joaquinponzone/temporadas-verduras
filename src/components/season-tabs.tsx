"use client";

import { Season } from "@/lib/seasonal-data";

interface SeasonInfo {
  id: Season;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  mutedColor: string;
  months: string;
}

interface SeasonTabsProps {
  seasons: SeasonInfo[];
  activeSeason: Season;
  onSeasonChange: (season: Season) => void;
}

export function SeasonTabs({ seasons, activeSeason, onSeasonChange }: SeasonTabsProps) {
  return (
    <nav aria-label="Navegación por estación" className="py-5">
      <div className="grid grid-cols-4 gap-2">
        {seasons.map((season) => {
          const isActive = activeSeason === season.id;
          return (
            <button
              key={season.id}
              onClick={() => onSeasonChange(season.id)}
              aria-pressed={isActive}
              aria-label={`Ver alimentos de ${season.label}`}
              className="relative flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group"
              style={{
                backgroundColor: isActive ? season.bgColor : "transparent",
                border: `2px solid ${isActive ? season.color : "var(--border)"}`,
              }}
            >
              <span
                className="text-2xl transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
                style={{ filter: isActive ? "none" : "saturate(0.5)" }}
              >
                {season.emoji}
              </span>
              <span
                className="text-xs font-semibold tracking-wide"
                style={{ color: isActive ? season.color : "var(--muted-foreground)" }}
              >
                {season.label}
              </span>
              {isActive && (
                <span
                  className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full"
                  style={{ backgroundColor: season.color }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
