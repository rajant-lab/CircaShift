import React from "react";
import { ClipboardList, Plane, BarChart2, User } from "lucide-react";

interface BottomNavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const NAV_ITEMS = [
  { id: "plan", label: "Plan", icon: ClipboardList },
  { id: "flight", label: "Flights", icon: Plane },
  { id: "insights", label: "Insights", icon: BarChart2 },
  { id: "settings", label: "Profile", icon: User },
];

export default function BottomNav({
  activePage,
  setActivePage,
}: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-ivory to-parchment border-t border-warm-gray shadow-[0_-2px_12px_rgba(50,30,10,0.11)] pt-[7px] pb-[18px] z-50">
      <div className="max-w-[440px] mx-auto flex justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center gap-[3px] py-[5px] px-[14px] cursor-pointer text-[11px] font-medium tracking-[0.3px] transition-colors duration-200 ${
                isActive ? "text-gold" : "text-muted hover:text-body-text"
              }`}
            >
              <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
