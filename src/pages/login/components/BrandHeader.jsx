import React from "react";
import Icon from "components/AppIcon";

const BrandHeader = () => {
  return (
    <div className="flex flex-col items-center mb-8">
      {/* Logo */}
      <div
        className="flex items-center justify-center w-14 h-14 rounded-xl mb-4"
        style={{
          background: "linear-gradient(135deg, rgba(233,69,96,0.2), rgba(245,166,35,0.2))",
          border: "1px solid rgba(233,69,96,0.4)",
          boxShadow: "0 8px 24px rgba(233,69,96,0.2)",
        }}
      >
        <Icon name="Film" size={28} color="var(--color-primary)" />
      </div>

      {/* Brand name */}
      <h1
        className="text-3xl md:text-4xl font-bold mb-2"
        style={{
          fontFamily: "var(--font-heading)",
          background: "linear-gradient(135deg, #E94560, #F5A623)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        SubFinder
      </h1>

      <p
        className="text-sm md:text-base text-center max-w-xs"
        style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-body)" }}
      >
        Tu buscador de subtítulos favorito
      </p>
    </div>
  );
};

export default BrandHeader;