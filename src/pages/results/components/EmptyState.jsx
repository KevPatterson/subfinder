import React from "react";
import { useNavigate } from "react-router-dom";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const EmptyState = ({ query }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div
        className="flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
        style={{ backgroundColor: "var(--color-surface-2)", border: "1px solid var(--color-border)" }}
      >
        <Icon name="SearchX" size={36} color="var(--color-muted-foreground)" />
      </div>
      <h2
        className="font-heading font-bold text-xl md:text-2xl mb-2"
        style={{ color: "var(--color-foreground)" }}
      >
        Sin resultados
      </h2>
      <p
        className="text-sm md:text-base max-w-sm mb-8"
        style={{ color: "var(--color-muted-foreground)" }}
      >
        No encontramos subtítulos para{" "}
        <span style={{ color: "var(--color-foreground)" }}>&ldquo;{query}&rdquo;</span>.
        Intenta con otro título o idioma.
      </p>
      <Button
        variant="default"
        iconName="Search"
        iconPosition="left"
        onClick={() => navigate("/home")}
      >
        Nueva búsqueda
      </Button>
    </div>
  );
};

export default EmptyState;