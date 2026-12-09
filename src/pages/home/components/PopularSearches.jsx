import React from "react";
import Icon from "components/AppIcon";

const popularSearches = [
  "Breaking Bad",
  "Oppenheimer",
  "The Last of Us",
  "Dune Part Two",
  "Succession",
  "Interstellar",
  "Game of Thrones",
  "Inception",
];

const PopularSearches = ({ onSelect }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8 md:mt-10">
      <div className="flex items-center gap-2 mb-3">
        <Icon name="TrendingUp" size={15} color="var(--color-secondary)" />
        <span
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-heading)" }}
        >
          Búsquedas populares
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {popularSearches?.map((term) => (
          <button
            key={term}
            onClick={() => onSelect(term)}
            className="px-3 py-1.5 rounded-lg text-xs md:text-sm transition-all duration-200 hover:border-[#E94560] hover:text-[#F0F0FF]"
            style={{
              backgroundColor: "var(--color-surface-1)",
              color: "var(--color-muted-foreground)",
              border: "1px solid rgba(240,240,255,0.1)",
              fontFamily: "var(--font-body)",
            }}
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PopularSearches;