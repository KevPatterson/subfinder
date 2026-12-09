import React, { useEffect } from "react";
import Icon from "components/AppIcon";

const ToastNotification = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => onDismiss(), 3000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast?.type === "success";

  return (
    <div
      className="fixed bottom-6 right-4 md:right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg stagger-reveal"
      style={{
        backgroundColor: "var(--color-surface-3)",
        border: `1px solid ${isSuccess ? "rgba(0,212,170,0.3)" : "rgba(255,107,107,0.3)"}`,
        minWidth: "240px",
        maxWidth: "340px",
      }}
    >
      <Icon
        name={isSuccess ? "CheckCircle" : "AlertCircle"}
        size={18}
        color={isSuccess ? "var(--color-success)" : "var(--color-destructive)"}
      />
      <p className="text-sm flex-1" style={{ color: "var(--color-foreground)" }}>
        {toast?.message}
      </p>
      <button
        onClick={onDismiss}
        className="flex-shrink-0"
        aria-label="Cerrar notificación"
      >
        <Icon name="X" size={14} color="var(--color-muted-foreground)" />
      </button>
    </div>
  );
};

export default ToastNotification;