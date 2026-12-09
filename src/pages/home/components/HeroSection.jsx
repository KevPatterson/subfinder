import React from "react";
import Icon from "components/AppIcon";

const HeroSection = () => {
  return (
    <div className="text-center mb-8 md:mb-12">
      <div className="flex justify-center mb-4 md:mb-6">
        <div
          className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(233,69,96,0.2), rgba(245,166,35,0.2))",
            border: "1px solid rgba(233,69,96,0.3)",
          }}
        >
          <Icon name="Film" size={32} color="var(--color-primary)" />
        </div>
      </div>
      <h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 brand-gradient"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        SubFinder
      </h1>
      <p
        className="text-sm md:text-base lg:text-lg max-w-lg mx-auto px-4"
        style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-body)" }}
      >
        Encuentra subtítulos para tus películas y series favoritas en múltiples idiomas
      </p>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-4 md:mt-6">
        {[
          { icon: "Globe", label: "Multi-idioma" },
          { icon: "Zap", label: "Búsqueda rápida" },
          { icon: "Download", label: "Descarga directa" },
        ]?.map((feature) => (
          <div
            key={feature?.label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm"
            style={{
              backgroundColor: "var(--color-surface-2)",
              color: "var(--color-muted-foreground)",
              border: "1px solid rgba(240,240,255,0.08)",
            }}
          >
            <Icon name={feature?.icon} size={13} color="var(--color-secondary)" />
            <span style={{ fontFamily: "var(--font-body)" }}>{feature?.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;