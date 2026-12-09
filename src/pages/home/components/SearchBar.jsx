import React from "react";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const SearchBar = ({ query, onQueryChange, onSubmit, isLoading }) => {
  const handleKeyDown = (e) => {
    if (e?.key === "Enter") onSubmit();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className="flex items-center gap-2 md:gap-3 rounded-xl border px-3 md:px-4 py-2 md:py-3 transition-all duration-250 focus-within:border-[#E94560]"
        style={{
          backgroundColor: "var(--color-surface-1)",
          borderColor: "rgba(240,240,255,0.15)",
        }}
      >
        <Icon name="Search" size={20} color="var(--color-muted-foreground)" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e?.target?.value)}
          onKeyDown={handleKeyDown}
          placeholder="Buscar película o serie..."
          className="flex-1 bg-transparent outline-none text-sm md:text-base placeholder:text-[#8888AA] min-w-0"
          style={{ color: "var(--color-foreground)", fontFamily: "var(--font-body)" }}
          aria-label="Buscar subtítulos"
          disabled={isLoading}
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            className="flex-shrink-0 text-[#8888AA] hover:text-[#F0F0FF] transition-colors"
            aria-label="Limpiar búsqueda"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
      <div className="mt-4 flex justify-center">
        <Button
          variant="default"
          size="lg"
          onClick={onSubmit}
          loading={isLoading}
          disabled={!query?.trim() || isLoading}
          iconName="Search"
          iconPosition="left"
          iconSize={18}
        >
          {isLoading ? "Buscando..." : "Buscar subtítulos"}
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;