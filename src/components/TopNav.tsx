import React from "react";

interface TopNavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const TABS = [
  { id: "plan", label: "My Plan" },
  { id: "flight", label: "Flights" },
  { id: "insights", label: "Insights" },
  { id: "settings", label: "Profile" },
];

export default function TopNav({ activePage, setActivePage }: TopNavProps) {
  return (
    <nav className="bg-gradient-to-b from-ivory to-parchment border-b border-warm-gray shadow-[0_2px_6px_rgba(50,30,10,0.07)] px-5">
      <div className="max-w-[440px] mx-auto flex">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePage(tab.id)}
            className={`flex-1 py-[11px] px-1.5 text-center text-[11.5px] font-semibold tracking-[0.5px] uppercase cursor-pointer border-b-[2.5px] transition-all duration-200 ${
              activePage === tab.id
                ? "text-gold border-gold"
                : "text-muted border-transparent hover:text-body-text"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
