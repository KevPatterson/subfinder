import React from "react";
import Image from "components/AppImage";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const FavoriteCard = ({ subtitle, onRemove, onDownload }) => {
  const sourceColors = {
    OpenSubtitles: "var(--color-accent)",
    Subdl: "var(--color-secondary)",
  };

  const langLabels = {
    es: "Español",
    en: "English",
    fr: "Français",
    pt: "Português",
  };

  return (
    <div
      className="card-base flex flex-col gap-3 group transition-all duration-250 hover:border-[#E94560]"
      style={{ borderColor: "rgba(240,240,255,0.1)" }}
    >
      {/* Poster + badges row */}
      <div className="flex gap-3">
        <div className="w-14 h-20 md:w-16 md:h-24 flex-shrink-0 rounded-md overflow-hidden">
          <Image
            src={subtitle?.posterUrl}
            alt={subtitle?.posterAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          {/* Source + lang badges */}
          <div className="flex flex-wrap gap-1.5">
            <span
              className="text-xs font-mono px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${sourceColors?.[subtitle?.source] || "var(--color-muted)"}22`,
                color: sourceColors?.[subtitle?.source] || "var(--color-muted-foreground)",
                border: `1px solid ${sourceColors?.[subtitle?.source] || "var(--color-muted)"}44`,
              }}
            >
              {subtitle?.source}
            </span>
            <span
              className="text-xs font-mono px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: "rgba(240,240,255,0.06)",
                color: "var(--color-muted-foreground)",
                border: "1px solid rgba(240,240,255,0.1)",
              }}
            >
              {langLabels?.[subtitle?.language] || subtitle?.language}
            </span>
          </div>

          {/* Title */}
          <h3
            className="font-heading font-semibold text-sm md:text-base line-clamp-2 leading-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            {subtitle?.title}
          </h3>

          {/* Release name */}
          <p
            className="text-xs font-mono line-clamp-1"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            {subtitle?.releaseName}
          </p>

          {/* Download count */}
          <div className="flex items-center gap-1 mt-auto">
            <Icon name="Download" size={12} color="var(--color-muted-foreground)" />
            <span
              className="text-xs data-text"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              {subtitle?.downloadCount?.toLocaleString("es-ES")} descargas
            </span>
          </div>
        </div>
      </div>
      {/* Saved date */}
      <p
        className="text-xs"
        style={{ color: "var(--color-muted-foreground)" }}
      >
        Guardado el {subtitle?.savedAt}
      </p>
      {/* Actions */}
      <div className="flex gap-2 mt-auto pt-1 border-t border-subtle">
        <Button
          variant="default"
          size="sm"
          iconName="Download"
          iconPosition="left"
          iconSize={14}
          className="flex-1"
          onClick={() => onDownload(subtitle)}
        >
          Descargar
        </Button>
        <button
          onClick={() => onRemove(subtitle?.id)}
          className="flex items-center justify-center w-9 h-9 rounded-md transition-all duration-250 hover:bg-red-500/10 flex-shrink-0"
          style={{ border: "1px solid rgba(255,107,107,0.2)" }}
          aria-label="Eliminar de favoritos"
          title="Eliminar de favoritos"
        >
          <Icon name="Trash2" size={16} color="var(--color-destructive)" />
        </button>
      </div>
    </div>
  );
};

export default FavoriteCard;