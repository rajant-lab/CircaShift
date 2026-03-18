import React from "react";
import { Bell, Settings } from "lucide-react";

interface HeaderProps {
  setActivePage: (page: string) => void;
}

export default function Header({ setActivePage }: HeaderProps) {
  return (
    <header className="bg-gradient-to-b from-white to-ivory border-b border-warm-gray shadow-[0_2px_8px_rgba(50,30,10,0.1),inset_0_1px_0_rgba(255,255,255,0.92)] px-5 sticky top-0 z-50">
      <div className="max-w-[440px] mx-auto flex items-center justify-between h-[58px]">
        <div className="font-serif text-[22px] font-bold tracking-[-0.3px]">
          Circa<span className="text-gold">Shift</span>
        </div>
        <div className="flex gap-2">
          <button
            className="w-9 h-9 bg-gradient-to-b from-ivory to-parchment border border-subtle rounded-[10px] shadow-sm-raise flex items-center justify-center cursor-pointer text-[15px] transition-all duration-150 active:shadow-inset active:translate-y-[1px]"
            title="Notifications"
          >
            <Bell size={18} className="text-body-text" />
          </button>
          <button
            className="w-9 h-9 bg-gradient-to-b from-ivory to-parchment border border-subtle rounded-[10px] shadow-sm-raise flex items-center justify-center cursor-pointer text-[15px] transition-all duration-150 active:shadow-inset active:translate-y-[1px]"
            onClick={() => setActivePage("settings")}
            title="Settings"
          >
            <Settings size={18} className="text-body-text" />
          </button>
        </div>
      </div>
    </header>
  );
}
