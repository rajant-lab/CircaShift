import React, { useState } from "react";

interface PageProfileProps {
  useMela: boolean;
  setUseMela: (val: boolean) => void;
  bedTime: string;
  setBedTime: (val: string) => void;
  wakeTime: string;
  setWakeTime: (val: string) => void;
}

export default function PageProfile({
  useMela,
  setUseMela,
  bedTime,
  setBedTime,
  wakeTime,
  setWakeTime,
}: PageProfileProps) {
  const [dose, setDose] = useState(0.5);
  const [useCaffeine, setUseCaffeine] = useState(true);
  const [useNotifs, setUseNotifs] = useState(true);
  const [usePreFlight, setUsePreFlight] = useState(false);

  const adjustDose = (d: number) => {
    setDose((prev) => Math.max(0.5, Math.min(5, prev + d)));
  };

  const formatTime = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(h, m);
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-250">
      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Sleep Profile
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise overflow-hidden">
          <div className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]">
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-purple">
              🛏️
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Chronotype</div>
              <div className="text-[12px] text-muted mt-[1px]">
                Your natural rhythm tendency
              </div>
            </div>
            <div className="text-[13.5px] font-semibold text-blue mr-[7px]">
              Moderate
            </div>
            <div className="text-[13px] text-warm-gray">›</div>
          </div>
          <div className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]">
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-gold">
              ⏰
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Usual Bedtime</div>
              <div className="text-[12px] text-muted mt-[1px]">
                {formatTime(bedTime)}
              </div>
            </div>
            <div className="text-[13.5px] font-semibold text-blue mr-[7px]">
              <input
                type="time"
                value={bedTime}
                onChange={(e) => setBedTime(e.target.value)}
                className="bg-transparent border-none outline-none text-right cursor-pointer"
              />
            </div>
            <div className="text-[13px] text-warm-gray">›</div>
          </div>
          <div className="flex items-center p-[15px_17px] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]">
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-blue">
              🌅
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Wake Time</div>
              <div className="text-[12px] text-muted mt-[1px]">
                {formatTime(wakeTime)}
              </div>
            </div>
            <div className="text-[13.5px] font-semibold text-blue mr-[7px]">
              <input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="bg-transparent border-none outline-none text-right cursor-pointer"
              />
            </div>
            <div className="text-[13px] text-warm-gray">›</div>
          </div>
        </div>
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Preferences
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise overflow-hidden">
          <div
            className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]"
            onClick={() => setUseMela(!useMela)}
          >
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-green">
              💊
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Use Melatonin</div>
              <div className="text-[12px] text-muted mt-[1px]">
                Include in plan recommendations
              </div>
            </div>
            <div
              className={`w-[46px] h-[25px] rounded-[13px] shadow-inset relative shrink-0 transition-colors duration-300 ${useMela ? "bg-gradient-to-b from-[#2e5f94] to-[#3a6fa4]" : "bg-gradient-to-b from-[#c0b8b0] to-[#d0c8c0]"}`}
            >
              <div
                className={`absolute top-[2.5px] left-[2.5px] w-[20px] h-[20px] rounded-full bg-gradient-to-b from-white to-[#f0ece5] shadow-[0_2px_5px_rgba(50,30,10,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 ${useMela ? "translate-x-[21px]" : ""}`}
              ></div>
            </div>
          </div>
          <div
            className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]"
            onClick={() => setUseCaffeine(!useCaffeine)}
          >
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-blue">
              ☕
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">
                Strategic Caffeine
              </div>
              <div className="text-[12px] text-muted mt-[1px]">
                Timed coffee & tea guidance
              </div>
            </div>
            <div
              className={`w-[46px] h-[25px] rounded-[13px] shadow-inset relative shrink-0 transition-colors duration-300 ${useCaffeine ? "bg-gradient-to-b from-[#2e5f94] to-[#3a6fa4]" : "bg-gradient-to-b from-[#c0b8b0] to-[#d0c8c0]"}`}
            >
              <div
                className={`absolute top-[2.5px] left-[2.5px] w-[20px] h-[20px] rounded-full bg-gradient-to-b from-white to-[#f0ece5] shadow-[0_2px_5px_rgba(50,30,10,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 ${useCaffeine ? "translate-x-[21px]" : ""}`}
              ></div>
            </div>
          </div>
          <div
            className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]"
            onClick={() => setUseNotifs(!useNotifs)}
          >
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-gold">
              🔔
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Notifications</div>
              <div className="text-[12px] text-muted mt-[1px]">
                Reminders for plan actions
              </div>
            </div>
            <div
              className={`w-[46px] h-[25px] rounded-[13px] shadow-inset relative shrink-0 transition-colors duration-300 ${useNotifs ? "bg-gradient-to-b from-[#2e5f94] to-[#3a6fa4]" : "bg-gradient-to-b from-[#c0b8b0] to-[#d0c8c0]"}`}
            >
              <div
                className={`absolute top-[2.5px] left-[2.5px] w-[20px] h-[20px] rounded-full bg-gradient-to-b from-white to-[#f0ece5] shadow-[0_2px_5px_rgba(50,30,10,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 ${useNotifs ? "translate-x-[21px]" : ""}`}
              ></div>
            </div>
          </div>
          <div
            className="flex items-center p-[15px_17px] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)]"
            onClick={() => setUsePreFlight(!usePreFlight)}
          >
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise bg-gradient-purple">
              🧘
            </div>
            <div className="flex-1">
              <div className="text-[14.5px] font-medium">Pre-flight Prep</div>
              <div className="text-[12px] text-muted mt-[1px]">
                Start shifting 2 days before departure
              </div>
            </div>
            <div
              className={`w-[46px] h-[25px] rounded-[13px] shadow-inset relative shrink-0 transition-colors duration-300 ${usePreFlight ? "bg-gradient-to-b from-[#2e5f94] to-[#3a6fa4]" : "bg-gradient-to-b from-[#c0b8b0] to-[#d0c8c0]"}`}
            >
              <div
                className={`absolute top-[2.5px] left-[2.5px] w-[20px] h-[20px] rounded-full bg-gradient-to-b from-white to-[#f0ece5] shadow-[0_2px_5px_rgba(50,30,10,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 ${usePreFlight ? "translate-x-[21px]" : ""}`}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Melatonin Dose
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise p-[15px_17px]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-medium">Dosage</div>
              <div className="text-[12px] text-muted mt-[2px]">
                Lower doses (0.5 mg) work best for phase shifting
              </div>
            </div>
            <div className="flex items-center gap-[11px]">
              <button
                onClick={() => adjustDose(-0.5)}
                className="w-[31px] h-[31px] rounded-[9px] bg-gradient-to-b from-ivory to-parchment border border-subtle shadow-sm-raise flex items-center justify-center cursor-pointer text-[17px] text-dark-text transition-all duration-150 select-none active:shadow-inset active:translate-y-[1px]"
              >
                −
              </button>
              <div className="font-serif text-[17px] font-bold min-w-[50px] text-center">
                {dose.toFixed(1)} mg
              </div>
              <button
                onClick={() => adjustDose(0.5)}
                className="w-[31px] h-[31px] rounded-[9px] bg-gradient-to-b from-ivory to-parchment border border-subtle shadow-sm-raise flex items-center justify-center cursor-pointer text-[17px] text-dark-text transition-all duration-150 select-none active:shadow-inset active:translate-y-[1px]"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full p-[15px_22px] bg-gradient-btn-gold border-none rounded-[14px] text-white text-[15px] font-semibold tracking-[0.3px] shadow-btn-gold cursor-pointer transition-all duration-200 font-sans hover:bg-gradient-btn-gold-hover active:translate-y-[1px] active:shadow-btn-active">
        Upgrade to CircaShift Pro ✦
      </button>
    </div>
  );
}
