import React from "react";

const AuthTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "login", label: "Iniciar sesión" },
    { id: "register", label: "Registrarse" },
  ];

  return (
    <div className="flex w-full rounded-lg overflow-hidden border border-[rgba(240,240,255,0.1)] mb-6">
      {tabs?.map((tab) => (
        <button
          key={tab?.id}
          onClick={() => onTabChange(tab?.id)}
          className={`flex-1 py-3 text-sm font-medium transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E94560] ${
            activeTab === tab?.id
              ? "bg-[#E94560] text-white"
              : "bg-[#1A1A2E] text-[#8888AA] hover:text-[#F0F0FF] hover:bg-[#242442]"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
          aria-selected={activeTab === tab?.id}
          role="tab"
        >
          {tab?.label}
        </button>
      ))}
    </div>
  );
};

export default AuthTabs;