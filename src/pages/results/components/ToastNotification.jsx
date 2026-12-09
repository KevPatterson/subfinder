import React, { useEffect } from "react";
import Icon from "components/AppIcon";

const ICONS = {
  success: { name: "CheckCircle", color: "var(--color-success)" },
  error: { name: "XCircle", color: "var(--color-error)" },
  info: { name: "Info", color: "var(--color-accent)" },
};

const ToastNotification = ({ toasts, onRemove }) => {
  return (
    <div
      className="fixed bottom-4 right-4 flex flex-col gap-2 z-50 max-w-xs w-full"
      aria-live="polite"
    >
      {toasts?.map((toast) => {
        const icon = ICONS?.[toast?.type] || ICONS?.info;
        return (
          <div
            key={toast?.id}
            className="flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg stagger-reveal"
            style={{
              backgroundColor: "var(--color-surface-3)",
              border: "1px solid var(--color-border)",
            }}
          >
            <Icon name={icon?.name} size={18} color={icon?.color} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm flex-1" style={{ color: "var(--color-foreground)" }}>
              {toast?.message}
            </p>
            <button
              onClick={() => onRemove(toast?.id)}
              className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Cerrar notificación"
            >
              <Icon name="X" size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastNotification;