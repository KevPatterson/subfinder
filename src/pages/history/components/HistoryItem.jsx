import React from 'react';
import Icon from 'components/AppIcon';

const LANGUAGE_CONFIG = {
  es: { label: 'Español', color: 'bg-[#E94560]/20 text-[#E94560] border-[#E94560]/30' },
  en: { label: 'English', color: 'bg-[#6C5CE7]/20 text-[#6C5CE7] border-[#6C5CE7]/30' },
  fr: { label: 'Français', color: 'bg-[#00D4AA]/20 text-[#00D4AA] border-[#00D4AA]/30' },
  pt: { label: 'Português', color: 'bg-[#F5A623]/20 text-[#F5A623] border-[#F5A623]/30' },
};

const getRelativeTime = (date) => {
  const now = new Date();
  const diff = Math.floor((now - new Date(date)) / 1000);
  if (diff < 60) return 'hace un momento';
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
  if (diff < 2592000) return `hace ${Math.floor(diff / 86400)} días`;
  return `hace ${Math.floor(diff / 2592000)} meses`;
};

const HistoryItem = ({ item, onReplay, index }) => {
  const lang = LANGUAGE_CONFIG?.[item?.language] || LANGUAGE_CONFIG?.es;

  return (
    <button
      onClick={() => onReplay(item)}
      className="w-full text-left group flex items-center gap-3 md:gap-4 px-4 md:px-6 py-4 rounded-xl border border-[rgba(240,240,255,0.08)] hover:border-[#E94560]/40 transition-all duration-250 cursor-pointer stagger-reveal"
      style={{
        backgroundColor: 'var(--color-card)',
        animationDelay: `${index * 50}ms`,
      }}
      aria-label={`Repetir búsqueda: ${item?.query} en ${lang?.label}`}
    >
      {/* Icon */}
      <div
        className="flex-shrink-0 flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg transition-colors duration-250"
        style={{ backgroundColor: 'var(--color-surface-2)' }}
      >
        <Icon name="Search" size={16} color="var(--color-muted-foreground)" />
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className="text-sm md:text-base font-medium truncate group-hover:text-[#E94560] transition-colors duration-250"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-body)' }}
        >
          {item?.query}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-body)' }}
        >
          {getRelativeTime(item?.created_at || item?.timestamp)}
        </p>
      </div>
      {/* Language badge */}
      <span
        className={`flex-shrink-0 text-xs font-medium px-2 py-1 rounded-md border ${lang?.color}`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {lang?.label}
      </span>
      {/* Replay arrow */}
      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250">
        <Icon name="RotateCcw" size={15} color="var(--color-primary)" />
      </div>
    </button>
  );
};

export default HistoryItem;