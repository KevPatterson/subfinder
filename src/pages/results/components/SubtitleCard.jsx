import React from "react";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const SOURCE_COLORS = {
  OpenSubtitles: { bg: "rgba(108, 92, 231, 0.15)", border: "rgba(108, 92, 231, 0.4)", text: "#6C5CE7" },
  Subdl: { bg: "rgba(0, 212, 170, 0.15)", border: "rgba(0, 212, 170, 0.4)", text: "#00D4AA" },
  Subdivx: { bg: "rgba(245, 166, 35, 0.15)", border: "rgba(245, 166, 35, 0.4)", text: "#F5A623" },
  "OpenSubtitles.org": { bg: "rgba(74, 144, 226, 0.15)", border: "rgba(74, 144, 226, 0.4)", text: "#4A90E2" },
  MySubs: { bg: "rgba(162, 155, 254, 0.15)", border: "rgba(162, 155, 254, 0.4)", text: "#A29BFE" },
  Subtitulamos: { bg: "rgba(253, 203, 110, 0.15)", border: "rgba(253, 203, 110, 0.4)", text: "#FDCB6E" },
  SubSource: { bg: "rgba(85, 239, 196, 0.15)", border: "rgba(85, 239, 196, 0.4)", text: "#55EFC4" },
  // Legacy aliases kept for backward compat
  Sobsource: { bg: "rgba(85, 239, 196, 0.15)", border: "rgba(85, 239, 196, 0.4)", text: "#55EFC4" },
  "OpenSubtitles.com": { bg: "rgba(80, 120, 220, 0.15)", border: "rgba(80, 120, 220, 0.4)", text: "#5078DC" },
};

const SourceBadge = ({ source }) => {
  const style = SOURCE_COLORS?.[source] || { bg: "rgba(136,136,170,0.15)", border: "rgba(136,136,170,0.4)", text: "#8888AA" };
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium"
      style={{ backgroundColor: style?.bg, border: `1px solid ${style?.border}`, color: style?.text }}
    >
      {source}
    </span>
  );
};

const SubtitleCard = ({ subtitle, isFavorite, onToggleFavorite, onDownload, isAuthenticated }) => {
  const formatDownloads = (count) => {
    if (count >= 1000000) return `${(count / 1000000)?.toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000)?.toFixed(1)}K`;
    return count?.toString() || "0";
  };

  const heartTooltip = isAuthenticated
    ? (isFavorite ? "Quitar de favoritos" : "Agregar a favoritos")
    : "Inicia sesión para guardar";

  return (
    <div
      className="flex flex-col gap-3 p-4 rounded-xl border transition-all duration-250 group"
      style={{
        backgroundColor: "var(--color-card)",
        borderColor: "rgba(42,42,68,1)",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--color-primary)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(42,42,68,1)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <SourceBadge source={subtitle?.source} />
        <button
          onClick={() => onToggleFavorite(subtitle)}
          className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ backgroundColor: isFavorite ? "rgba(233,69,96,0.15)" : "var(--color-surface-2)" }}
          aria-label={heartTooltip}
          title={heartTooltip}
        >
          <Icon
            name="Heart"
            size={16}
            color={isFavorite ? "var(--color-primary)" : "var(--color-muted-foreground)"}
            strokeWidth={isFavorite ? 0 : 2}
            style={isFavorite ? { fill: "var(--color-primary)" } : {}}
          />
        </button>
      </div>
      {/* Title */}
      <div className="flex-1 min-w-0">
        <h3
          className="font-heading font-semibold text-sm md:text-base line-clamp-2 leading-snug mb-1"
          style={{ color: "var(--color-foreground)" }}
          title={subtitle?.title}
        >
          {subtitle?.title}
        </h3>
        {subtitle?.releaseName && (
          <p
            className="text-xs font-mono line-clamp-1"
            style={{ color: "var(--color-muted-foreground)" }}
            title={subtitle?.releaseName}
          >
            {subtitle?.releaseName}
          </p>
        )}
      </div>
      {/* Meta row */}
      <div className="flex items-center gap-3 flex-wrap">
        {subtitle?.language && (
          <span
            className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded"
            style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-muted-foreground)" }}
          >
            <Icon name="Globe" size={11} />
            {subtitle?.language}
          </span>
        )}
        {subtitle?.year && (
          <span className="text-xs" style={{ color: "var(--color-muted-foreground)" }}>
            {subtitle?.year}
          </span>
        )}
        <span
          className="inline-flex items-center gap-1 text-xs ml-auto"
          style={{ color: "var(--color-muted-foreground)" }}
        >
          <Icon name="Download" size={11} />
          <span className="data-text">{formatDownloads(subtitle?.downloadCount)}</span>
        </span>
      </div>
      {/* Download button */}
      <Button
        variant="outline"
        size="sm"
        iconName="Download"
        iconPosition="left"
        iconSize={14}
        fullWidth
        onClick={() => onDownload(subtitle)}
      >
        Descargar subtítulo
      </Button>
    </div>
  );
};

export default SubtitleCard;