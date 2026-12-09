import React from "react";
import { useNavigate } from "react-router-dom";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const EmptyFavorites = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div
        className="flex items-center justify-center w-20 h-20 rounded-full mb-6"
        style={{
          background: "linear-gradient(135deg, rgba(233,69,96,0.15), rgba(108,92,231,0.15))",
          border: "1px solid rgba(233,69,96,0.2)",
        }}
      >
        <Icon name="Heart" size={36} color="var(--color-primary)" />
      </div>
      <h2
        className="font-heading text-xl md:text-2xl font-semibold mb-3"
        style={{ color: "var(--color-foreground)" }}
      >
        Sin favoritos guardados
      </h2>
      <p
        className="text-sm md:text-base max-w-sm mb-8"
        style={{ color: "var(--color-muted-foreground)" }}
      >
        Busca subtítulos y guárdalos con el ícono de corazón para acceder rápidamente a ellos aquí.
      </p>
      <Button
        variant="default"
        size="lg"
        iconName="Search"
        iconPosition="left"
        onClick={() => navigate("/home")}
      >
        Buscar subtítulos
      </Button>
    </div>
  );
};

export default EmptyFavorites;