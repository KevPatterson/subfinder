import React, { useState, useRef, useEffect } from "react";
import Icon from "components/AppIcon";

const languages = [
  { value: "es", label: "Español", flag: "🇪🇸" },
  { value: "en", label: "English", flag: "🇬🇧" },
  { value: "fr", label: "Français", flag: "🇫🇷" },
  { value: "pt", label: "Português", flag: "🇧🇷" },
];

const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  const selected = languages?.find((l) => l?.value === selectedLanguage) || languages?.[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref?.current && !ref?.current?.contains(e?.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={ref}>
      <label
        className="block text-xs font-medium mb-2"
        style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-heading)" }}
      >
        Idioma de subtítulos
      </label>
      <button
        onClick={() => setIsOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-250 hover:border-[#E94560]"
        style={{
          backgroundColor: "var(--color-surface-1)",
          borderColor: isOpen ? "#E94560" : "rgba(240,240,255,0.15)",
          color: "var(--color-foreground)",
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 text-sm md:text-base">
          <span className="text-lg">{selected?.flag}</span>
          <span style={{ fontFamily: "var(--font-body)" }}>{selected?.label}</span>
        </span>
        <Icon
          name="ChevronDown"
          size={16}
          color="var(--color-muted-foreground)"
          className={`transition-transform duration-250 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div
          className="absolute top-full left-0 right-0 mt-2 rounded-xl border overflow-hidden shadow-lg z-50"
          style={{
            backgroundColor: "var(--color-surface-2)",
            borderColor: "rgba(240,240,255,0.15)",
            zIndex: "var(--z-dropdown)",
          }}
          role="listbox"
        >
          {languages?.map((lang) => (
            <button
              key={lang?.value}
              onClick={() => {
                onLanguageChange(lang?.value);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200 hover:bg-[rgba(233,69,96,0.1)]"
              style={{
                color:
                  lang?.value === selectedLanguage
                    ? "var(--color-primary)"
                    : "var(--color-foreground)",
                fontFamily: "var(--font-body)",
              }}
              role="option"
              aria-selected={lang?.value === selectedLanguage}
            >
              <span className="text-lg">{lang?.flag}</span>
              <span>{lang?.label}</span>
              {lang?.value === selectedLanguage && (
                <Icon name="Check" size={14} color="var(--color-primary)" className="ml-auto" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;