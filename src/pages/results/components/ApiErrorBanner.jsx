import React from "react";
import Icon from "components/AppIcon";

const SOURCE_COLORS = {
  OpenSubtitles: { bg: "rgba(108,92,231,0.1)", border: "rgba(108,92,231,0.3)", text: "#6C5CE7" },
  Subdl: { bg: "rgba(0,212,170,0.1)", border: "rgba(0,212,170,0.3)", text: "#00D4AA" },
};

const ApiErrorBanner = ({ errors }) => {
  if (!errors?.length) return null;

  return (
    <div className="flex flex-col gap-2 mb-4">
      {errors?.map((err, i) => {
        const style = SOURCE_COLORS?.[err?.source] || {
          bg: "rgba(233,69,96,0.1)",
          border: "rgba(233,69,96,0.3)",
          text: "#E94560",
        };
        return (
          <div
            key={i}
            className="flex items-start gap-2 px-3 py-2 rounded-lg text-xs"
            style={{
              backgroundColor: style?.bg,
              border: `1px solid ${style?.border}`,
              color: style?.text,
            }}
          >
            <Icon name="AlertCircle" size={14} className="flex-shrink-0 mt-0.5" />
            <span>
              <span className="font-semibold font-mono">{err?.source}</span>:{" "}
              {err?.message || "No se pudo conectar con esta fuente"}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default ApiErrorBanner;
