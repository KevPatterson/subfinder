import React from "react";
import { useNavigate } from "react-router-dom";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const LANGUAGE_LABELS = {
  es: "Español",
  en: "English",
  fr: "Français",
  pt: "Português",
};

const ResultsHeader = ({ query, language, totalCount, isLoading, sourceCounts }) => {
  const navigate = useNavigate();

  // Build source breakdown dynamically from all available sources
  const sourceBreakdown = sourceCounts
    ? (() => {
        const parts = [];
        if (sourceCounts?.opensubtitles > 0) parts?.push(`${sourceCounts?.opensubtitles} de OpenSubtitles`);
        if (sourceCounts?.subdl > 0) parts?.push(`${sourceCounts?.subdl} de Subdl`);
        // Scraper sources — show any key that isn't opensubtitles/subdl
        const scraperKeys = Object.keys(sourceCounts)?.filter(k => k !== 'opensubtitles' && k !== 'subdl');
        // Deduplicate: 'subdivx' is legacy alias — skip if already counted via source name key
        const seen = new Set();
        for (const key of scraperKeys) {
          if (seen?.has(key)) continue;
          seen?.add(key);
          const count = sourceCounts?.[key];
          if (!count || count <= 0) continue;
          // Pretty-print the source name
          const label = key === 'subdivx' ? 'Subdivx'
            : key === 'subsource' ? 'SubSource'
            : key === 'sobsource' ? 'SubSource'
            : key === 'subcenter' ? 'Subcenter'
            : key === 'opensubtitlesorg' ? 'OpenSubtitles.org'
            : key === 'opensubtitlescom' ? 'OpenSubtitles.com'
            : key === 'mysubses' ? 'MySubs'
            : key === 'mysubs' ? 'MySubs'
            : key === 'subtitulamos' ? 'Subtitulamos'
            : key;
          parts?.push(`${count} de ${label}`);
        }
        return parts?.length > 0 ? parts?.join(' · ') : null;
      })()
    : null;

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      {/* Back button + breadcrumb */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          iconName="ArrowLeft"
          iconPosition="left"
          iconSize={16}
          onClick={() => navigate("/home")}
        >
          Nueva búsqueda
        </Button>
      </div>
      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-4">
        <div className="min-w-0">
          <h1
            className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl line-clamp-2"
            style={{ color: "var(--color-foreground)" }}
          >
            Resultados para{" "}
            <span className="brand-gradient">
              &ldquo;{query}&rdquo;
            </span>
          </h1>
        </div>
      </div>
      {/* Stats row */}
      <div className="flex flex-wrap items-center gap-3">
        {!isLoading && (
          <span
            className="inline-flex items-center gap-1.5 text-sm font-mono"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            <Icon name="FileText" size={14} color="var(--color-success)" />
            <span style={{ color: "var(--color-success)" }} className="font-semibold data-text">
              {totalCount?.toLocaleString("es-ES")}
            </span>
            {" "}subtítulos encontrados
            {sourceBreakdown && (
              <span className="ml-1 text-xs" style={{ color: "var(--color-muted-foreground)" }}>
                ({sourceBreakdown})
              </span>
            )}
          </span>
        )}
        {language && (
          <span
            className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-muted-foreground)", border: "1px solid var(--color-border)" }}
          >
            <Icon name="Globe" size={12} />
            {LANGUAGE_LABELS?.[language] || language}
          </span>
        )}
      </div>
    </div>
  );
};

export default ResultsHeader;