import React from "react";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";

const ConfirmModal = ({ isOpen, onConfirm, onCancel, title, message }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: "rgba(13,13,26,0.85)" }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl p-6 flex flex-col gap-4"
        style={{
          backgroundColor: "var(--color-surface-3)",
          border: "1px solid rgba(240,240,255,0.12)",
          boxShadow: "var(--shadow-xl)",
        }}
        onClick={(e) => e?.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
            style={{ backgroundColor: "rgba(255,107,107,0.15)" }}
          >
            <Icon name="Trash2" size={20} color="var(--color-destructive)" />
          </div>
          <h3
            className="font-heading font-semibold text-base"
            style={{ color: "var(--color-foreground)" }}
          >
            {title}
          </h3>
        </div>
        <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
          {message}
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant="destructive" size="sm" iconName="Trash2" iconPosition="left" onClick={onConfirm}>
            Eliminar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;