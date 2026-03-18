import React, { useState, useEffect } from "react";
import { Trip } from "../types";
import {
  Plane,
  Sunrise,
  Moon,
  Sun,
  Coffee,
  Utensils,
  Activity,
  Ban,
  Pill,
} from "lucide-react";

interface PagePlanProps {
  trip: Trip | null;
  setActivePage: (page: string) => void;
}

const DOT_MAP: Record<string, string> = {
  wake: "bg-gradient-to-br from-[#f0c040] to-[#c89020] border-[#e0b030]",
  light: "bg-gradient-to-br from-[#f8d040] to-[#e0a820] border-[#d09820]",
  nolight: "bg-gradient-to-br from-[#e87030] to-[#c05020] border-[#d06020]",
  avoid: "bg-gradient-to-br from-[#e05050] to-[#b03030] border-[#c04040]",
  melatonin: "bg-gradient-to-br from-[#6888c0] to-[#4a68a0] border-[#5878b0]",
  caffeine: "bg-gradient-to-br from-[#90602a] to-[#6a4010] border-[#80501a]",
  meal: "bg-gradient-to-br from-[#60a060] to-[#408040] border-[#509050]",
  exercise: "bg-gradient-to-br from-[#e07830] to-[#b85820] border-[#d06820]",
  sleep: "bg-gradient-to-br from-[#8a5ab0] to-[#6a3a90] border-[#9a6ac0]",
};

export default function PagePlan({ trip, setActivePage }: PagePlanProps) {
  const [activeDayIndex, setActiveDayIndex] = useState(3); // Default to flight day

  useEffect(() => {
    if (trip) setActiveDayIndex(3);
  }, [trip]);

  if (!trip) {
    return (
      <div className="text-center py-12 px-6 text-muted animate-in fade-in slide-in-from-bottom-2 duration-250">
        <div className="text-5xl mb-3.5 opacity-60 flex justify-center">
          <Plane size={48} />
        </div>
        <h3 className="font-serif text-[19px] text-body-text mb-2">
          No trip planned yet
        </h3>
        <p className="text-[13.5px] leading-[1.6] max-w-[260px] mx-auto mb-5">
          Add your flight details to generate a personalised circadian recovery
          plan.
        </p>
        <button
          className="max-w-[220px] mx-auto block w-full p-[15px_22px] bg-gradient-btn border-none rounded-[14px] text-white text-[15px] font-semibold tracking-[0.3px] shadow-btn cursor-pointer transition-all duration-200 font-sans hover:bg-gradient-btn-hover active:translate-y-[1px] active:shadow-btn-active"
          onClick={() => setActivePage("flight")}
        >
          Add a Flight →
        </button>
      </div>
    );
  }

  const sched = trip.schedules[activeDayIndex];
  const d = trip.planDays[activeDayIndex];
  const offset = d.dayOffset;
  const pct = Math.round(sched.shiftRatio * 100);
  const circ = 119.4;
  const ring1Offset = circ * (1 - pct / 100);

  const goEast = trip.tzDiff > 0;
  const notifMsg = `Your 7-day plan is ready. Flying ${goEast ? "east" : "west"} by ${trip.absDiff} hours from ${trip.from.name} to ${trip.to.name}. Your schedule uses max ±1 hr/day bedtime shifts — light exposure and melatonin do the heavy lifting, not sleep deprivation. Follow all 3 prep days for best results.`;

  let header;
  if (offset === -3) header = `📅 Prep Day 1 — 3 Days Before Departure`;
  else if (offset === -2) header = `📅 Prep Day 2 — 2 Days Before Departure`;
  else if (offset === -1) header = `🎒 Prep Day 3 — Depart Tomorrow`;
  else if (offset === 0)
    header = `✈️ Flight Day — ${trip.from.code} → ${trip.to.code}`;
  else if (offset === trip.recDays)
    header = `🎉 Recovery Day 3 — Fully Adjusted!`;
  else header = `🌍 Recovery Day ${offset} of ${trip.recDays}`;

  const dayLabel = `${offset < 0 ? `Prep Day ${offset + 4}` : offset === 0 ? "Flight Day" : `Recovery Day ${offset}`} · ${pct}% Adjusted`;

  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-250">
      <div className="bg-gradient-to-br from-[#fdf4df] to-[#f8eccc] border border-[rgba(192,133,42,0.22)] rounded-[14px] p-[13px_15px] flex gap-[11px] items-start shadow-sm-raise mb-3.5">
        <div className="text-[19px] shrink-0 mt-[1px]">🌅</div>
        <div className="text-[13px] text-body-text leading-[1.5]">
          <strong>Your 7-day plan is ready.</strong> Flying{" "}
          {goEast ? "east" : "west"} by {trip.absDiff} hours from{" "}
          {trip.from.name} to {trip.to.name}. Your schedule uses{" "}
          <strong>max ±1 hr/day</strong> bedtime shifts — light exposure and
          melatonin do the heavy lifting, not sleep deprivation. Follow all 3
          prep days for best results.
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto p-[3px_2px_8px] scrollbar-hide mb-3.5">
        {trip.planDays.map((day, i) => {
          const isActive = i === activeDayIndex;
          const off = day.dayOffset;
          const tagClass =
            off < 0
              ? "bg-[rgba(90,56,120,0.12)] text-purple"
              : off === 0
                ? "bg-[rgba(46,95,148,0.15)] text-blue"
                : "bg-[rgba(55,130,75,0.12)] text-teal";
          const tagLabel =
            off === -3
              ? "Prep 1"
              : off === -2
                ? "Prep 2"
                : off === -1
                  ? "Prep 3"
                  : off === 0
                    ? "Flight"
                    : `Rec ${off}`;

          return (
            <div
              key={i}
              onClick={() => setActiveDayIndex(i)}
              className={`shrink-0 p-[8px_15px] rounded-[20px] text-[12.5px] font-medium cursor-pointer transition-all duration-150 whitespace-nowrap flex flex-col items-center gap-[1px] border ${
                isActive
                  ? "bg-gradient-to-b from-[#243f62] to-[#182b44] text-white border-[#182b44] shadow-md-raise shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  : "bg-gradient-to-b from-white to-parchment border-subtle shadow-sm-raise"
              }`}
            >
              <span
                className={`text-[10.5px] uppercase tracking-[0.5px] ${isActive ? "text-white/55" : "text-muted"}`}
              >
                {DAYS[day.date.getDay()]}
              </span>
              <span className="font-serif text-[16px] font-bold">
                {day.date.getDate()}
              </span>
              <span
                className={`text-[9px] font-bold uppercase tracking-[0.3px] mt-[1px] p-[1px_5px] rounded-lg ${isActive ? "bg-white/15 text-white/80" : tagClass}`}
              >
                {tagLabel}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Recovery Progress
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise overflow-hidden">
          <div className="flex items-center gap-[13px] p-[13px_17px]">
            <svg
              className="shrink-0"
              width="46"
              height="46"
              viewBox="0 0 46 46"
            >
              <circle
                fill="none"
                stroke="rgba(140,110,60,.14)"
                cx="23"
                cy="23"
                r="19"
                strokeWidth="5"
              />
              <circle
                fill="none"
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                cx="23"
                cy="23"
                r="19"
                strokeWidth="5"
                stroke="#c0852a"
                strokeDasharray="119.4"
                strokeDashoffset={ring1Offset}
                transform="rotate(-90 23 23)"
              />
            </svg>
            <div className="flex-1">
              <div className="text-[14px] font-medium">Circadian Alignment</div>
              <div className="text-[12px] text-muted">
                {pct}% shifted toward {trip.to.name}
              </div>
            </div>
            <div className="font-serif text-[18px] font-bold">{pct}%</div>
          </div>
        </div>
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Key Numbers
        </div>
        <div className="grid grid-cols-2 gap-[11px] mb-3.5">
          {[
            {
              icon: "🕐",
              val: `${trip.tzDiff > 0 ? "+" : ""}${trip.tzDiff}`,
              unit: "hrs",
              label: "Time Shift",
              trend:
                trip.absDiff >= 5
                  ? "🔴 Significant shift"
                  : "🟡 Moderate shift",
              cls: trip.absDiff >= 5 ? "text-red" : "text-teal",
            },
            {
              icon: "📅",
              val: 7,
              unit: "days",
              label: "Total Plan",
              trend: "3 prep + flight + 3 recovery",
              cls: "text-teal",
            },
            {
              icon: "✈️",
              val: `${Math.floor(trip.flightMins / 60)}h${trip.flightMins % 60 ? ` ${trip.flightMins % 60}m` : ""}`,
              unit: "",
              label: "Flight Duration",
              trend:
                trip.flightMins > 480 ? "Long-haul flight" : "Medium flight",
              cls: "text-teal",
            },
            {
              icon: "🌍",
              val: `${trip.from.code}→${trip.to.code}`,
              unit: "",
              label: "Route",
              trend: trip.tzDiff > 0 ? "Eastward travel" : "Westward travel",
              cls: "text-teal",
            },
          ].map((d, i) => (
            <div
              key={i}
              className="bg-gradient-card rounded-[16px] border border-subtle shadow-md-raise p-[15px]"
            >
              <div className="text-[21px] mb-[7px]">{d.icon}</div>
              <div>
                <span className="font-serif text-[25px] font-bold leading-none">
                  {d.val}
                </span>
                {d.unit && (
                  <span className="text-[12.5px] text-muted ml-0.5">
                    {d.unit}
                  </span>
                )}
              </div>
              <div className="text-[10.5px] text-muted mt-1 uppercase tracking-[0.5px]">
                {d.label}
              </div>
              <div className={`text-[11px] mt-[5px] ${d.cls}`}>{d.trend}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          {dayLabel}
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise p-5 mb-3.5">
          <div className="font-serif text-[15.5px] font-semibold mb-4 flex items-center gap-[7px]">
            {header}
          </div>
          <div className="flex flex-col">
            {sched.items.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-[13px] py-[11px] ${idx < sched.items.length - 1 ? "border-b border-[rgba(140,110,60,0.09)]" : ""}`}
              >
                <div className="w-[46px] shrink-0 text-[12px] font-semibold text-muted pt-[2px] text-right">
                  {item.time}
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-[13px] h-[13px] rounded-full border-2 shadow-sm shrink-0 mt-[3px] ${DOT_MAP[item.type] || DOT_MAP["meal"]}`}
                  ></div>
                  {idx < sched.items.length - 1 && (
                    <div className="flex-1 w-[1.5px] bg-[rgba(140,110,60,0.14)] min-h-[18px]"></div>
                  )}
                </div>
                <div className="flex-1 pt-0 pb-1">
                  <div className="text-[14px] font-semibold mb-[1px]">
                    {item.label}
                  </div>
                  <div className="text-[12px] text-muted leading-[1.45]">
                    {item.desc}
                  </div>
                  <span
                    className={`inline-block text-[10px] font-bold p-[2px_8px] rounded-[20px] mt-1 uppercase tracking-[0.4px] ${item.badge}`}
                  >
                    {item.badgeLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
