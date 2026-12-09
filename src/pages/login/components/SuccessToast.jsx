import React, { useEffect, useState } from "react";
import Icon from "components/AppIcon";

const SuccessToast = ({ message, onDismiss }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 300);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      className="fixed top-6 right-4 left-4 md:left-auto md:right-6 md:w-80 z-[300] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg transition-all duration-300"
      style={{
        backgroundColor: "rgba(0, 212, 170, 0.15)",
        borderColor: "rgba(0, 212, 170, 0.4)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-12px)",
      }}
      role="alert"
      aria-live="polite"
    >
      <div
        className="flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0"
        style={{ backgroundColor: "rgba(0, 212, 170, 0.2)" }}
      >
        <Icon name="CheckCircle" size={18} color="#00D4AA" />
      </div>
      <p className="text-sm font-medium" style={{ color: "#00D4AA", fontFamily: "var(--font-body)" }}>
        {message}
      </p>
    </div>
  );
};

export default SuccessToast;