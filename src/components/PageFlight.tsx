import React, { useState, useEffect } from "react";
import { Trip } from "../types";
import { generatePlan } from "../utils/planEngine";
import { Plane, Trash2, AlertCircle } from "lucide-react";

interface PageFlightProps {
  trip: Trip | null;
  setTrip: (trip: Trip | null) => void;
  setActivePage: (page: string) => void;
  useMela: boolean;
  bedTime: string;
  wakeTime: string;
}

const CITIES = [
  "LHR|London|0",
  "JFK|New York|-5",
  "LAX|Los Angeles|-8",
  "ORD|Chicago|-6",
  "MIA|Miami|-5",
  "SFO|San Francisco|-8",
  "YYZ|Toronto|-5",
  "GRU|São Paulo|-3",
  "CDG|Paris|1",
  "AMS|Amsterdam|1",
  "FRA|Frankfurt|1",
  "MAD|Madrid|1",
  "FCO|Rome|1",
  "ZRH|Zurich|1",
  "VIE|Vienna|1",
  "IST|Istanbul|3",
  "DXB|Dubai|4",
  "BOM|Mumbai|5.5",
  "BLR|Bengaluru|5.5",
  "DEL|New Delhi|5.5",
  "BKK|Bangkok|7",
  "SIN|Singapore|8",
  "HKG|Hong Kong|8",
  "PVG|Shanghai|8",
  "PEK|Beijing|8",
  "ICN|Seoul|9",
  "NRT|Tokyo|9",
  "SYD|Sydney|11",
  "MEL|Melbourne|11",
  "AKL|Auckland|13",
];

export default function PageFlight({
  trip,
  setTrip,
  setActivePage,
  useMela,
  bedTime,
  wakeTime,
}: PageFlightProps) {
  const [fromCity, setFromCity] = useState("SIN|Singapore|8");
  const [toCity, setToCity] = useState("JFK|New York|-5");
  const [depDate, setDepDate] = useState("");
  const [arrDate, setArrDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const now = new Date();
    const tmr = new Date(now.getTime() + 86400000);
    const fmt = (d: Date) => {
      const pad = (n: number) => n.toString().padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };
    setDepDate(
      fmt(new Date(tmr.getFullYear(), tmr.getMonth(), tmr.getDate(), 10, 0)),
    );
    setArrDate(
      fmt(new Date(tmr.getFullYear(), tmr.getMonth(), tmr.getDate(), 18, 30)),
    );
  }, []);

  const handleApplyPreset = (from: string, to: string) => {
    setFromCity(from);
    setToCity(to);
    setError("");
  };

  const handleGenerate = () => {
    const result = generatePlan(
      fromCity,
      toCity,
      depDate,
      arrDate,
      bedTime,
      wakeTime,
      useMela,
    );
    if (result.error) {
      setError(result.error);
    } else if (result.trip) {
      setTrip(result.trip);
      setActivePage("plan");
    }
  };

  const isPresetActive = (from: string, to: string) =>
    fromCity === from && toCity === to;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-250">
      {trip && (
        <div className="mb-6">
          <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
            Active Trip
          </div>
          <div className="bg-gradient-flight rounded-[18px] shadow-lg-raise p-5 text-white relative overflow-hidden mb-3.5">
            <div className="absolute inset-0 bg-flight-pattern pointer-events-none opacity-35 mix-blend-overlay"></div>
            <div className="flex items-center justify-between mb-[18px] relative z-10">
              <div className="text-center">
                <div className="font-serif text-[30px] font-bold tracking-[1px]">
                  {trip.from.code}
                </div>
                <div className="text-[11px] opacity-55 mt-0.5">
                  {trip.from.name}
                </div>
              </div>
              <div className="flex-1 mx-3.5 flex flex-col items-center gap-1.5">
                <div className="w-full flex items-center relative">
                  <div className="absolute left-0 right-0 top-1/2 border-t-[1.5px] border-dashed border-white/25"></div>
                  <Plane size={15} className="mx-auto relative z-10" />
                </div>
                <div className="text-[11px] opacity-45">
                  {Math.floor(trip.flightMins / 60)}h {trip.flightMins % 60}m
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-[30px] font-bold tracking-[1px]">
                  {trip.to.code}
                </div>
                <div className="text-[11px] opacity-55 mt-0.5">
                  {trip.to.name}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 relative z-10">
              <div className="bg-white/5 border border-white/10 rounded-[10px] p-[9px_11px] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="text-[10px] opacity-45 uppercase tracking-[0.5px]">
                  Departs
                </div>
                <div className="text-[14px] font-semibold mt-0.5">
                  {trip.depDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-[10px] p-[9px_11px] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="text-[10px] opacity-45 uppercase tracking-[0.5px]">
                  Arrives
                </div>
                <div className="text-[14px] font-semibold mt-0.5">
                  {trip.arrDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-[10px] p-[9px_11px] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="text-[10px] opacity-45 uppercase tracking-[0.5px]">
                  Time Shift
                </div>
                <div className="text-[14px] font-semibold mt-0.5">
                  {trip.tzDiff > 0 ? "+" : ""}
                  {trip.tzDiff}h
                </div>
              </div>
            </div>
          </div>
          <button
            className="w-full py-[15px] px-[22px] bg-gradient-to-b from-white to-ivory border border-subtle rounded-[14px] text-body-text text-[15px] font-semibold tracking-[0.3px] shadow-sm-raise cursor-pointer transition-all duration-200 hover:bg-gradient-to-b hover:from-ivory hover:to-parchment active:translate-y-[1px] active:shadow-inset flex items-center justify-center gap-2"
            onClick={() => setTrip(null)}
          >
            <Trash2 size={18} className="text-muted" /> Clear & Plan New Trip
          </button>
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[rgba(140,110,60,0.15)] to-transparent my-4"></div>
        </div>
      )}

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Plan Your Recovery
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise overflow-hidden p-[18px]">
          {error && (
            <div className="p-3 rounded-xl text-[13px] mb-3.5 border border-red/20 bg-red/10 text-red flex items-start gap-2">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="mb-[13px]">
            <div className="text-[11px] font-bold text-muted uppercase tracking-[0.5px] mb-[5px]">
              Quick Presets
            </div>
            <div className="flex gap-[7px] flex-wrap">
              {[
                {
                  from: "SIN|Singapore|8",
                  to: "JFK|New York|-5",
                  label: "🇸🇬 SIN → NYC",
                },
                {
                  from: "JFK|New York|-5",
                  to: "LHR|London|0",
                  label: "🗽 NYC → LHR",
                },
                {
                  from: "BLR|Bengaluru|5.5",
                  to: "SFO|San Francisco|-8",
                  label: "🇮🇳 BLR → SFO",
                },
                {
                  from: "NRT|Tokyo|9",
                  to: "JFK|New York|-5",
                  label: "🇯🇵 TYO → NYC",
                },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => handleApplyPreset(preset.from, preset.to)}
                  className={`py-[7px] px-[12px] rounded-[20px] font-sans text-[12px] font-semibold cursor-pointer transition-all duration-150 whitespace-nowrap ${
                    isPresetActive(preset.from, preset.to)
                      ? "bg-gradient-to-b from-[#243f62] to-[#182b44] text-white border-[#182b44] shadow-md-raise shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "bg-gradient-to-b from-white to-parchment border border-subtle text-body-text shadow-sm-raise hover:from-ivory hover:to-[#e0d8cc] hover:shadow-md-raise active:shadow-inset active:translate-y-[1px]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[11px]">
            <div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-[0.5px] mb-[5px]">
                From City
              </div>
              <div className="relative">
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full p-[11px_34px_11px_13px] bg-gradient-to-b from-white to-ivory border border-subtle rounded-xl shadow-inset font-sans text-[13.5px] font-medium text-dark-text appearance-none cursor-pointer outline-none"
                >
                  {CITIES.map((c) => {
                    const [code, name, tz] = c.split("|");
                    const sign = parseFloat(tz) >= 0 ? "+" : "−";
                    const absTz = Math.abs(parseFloat(tz));
                    return (
                      <option key={c} value={c}>
                        {name} ({code}) UTC{sign}
                        {absTz}
                      </option>
                    );
                  })}
                </select>
                <div className="absolute right-[13px] top-1/2 -translate-y-1/2 text-muted pointer-events-none text-[13px]">
                  ▾
                </div>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-[0.5px] mb-[5px]">
                To City
              </div>
              <div className="relative">
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full p-[11px_34px_11px_13px] bg-gradient-to-b from-white to-ivory border border-subtle rounded-xl shadow-inset font-sans text-[13.5px] font-medium text-dark-text appearance-none cursor-pointer outline-none"
                >
                  {CITIES.map((c) => {
                    const [code, name, tz] = c.split("|");
                    const sign = parseFloat(tz) >= 0 ? "+" : "−";
                    const absTz = Math.abs(parseFloat(tz));
                    return (
                      <option key={c} value={c}>
                        {name} ({code}) UTC{sign}
                        {absTz}
                      </option>
                    );
                  })}
                </select>
                <div className="absolute right-[13px] top-1/2 -translate-y-1/2 text-muted pointer-events-none text-[13px]">
                  ▾
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[11px] mt-[11px]">
            <div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-[0.5px] mb-[5px]">
                Departure Date & Time
              </div>
              <input
                type="datetime-local"
                value={depDate}
                onChange={(e) => setDepDate(e.target.value)}
                className="w-full p-[11px_13px] bg-gradient-to-b from-white to-ivory border border-subtle rounded-xl shadow-inset font-sans text-[13.5px] text-dark-text outline-none transition-shadow duration-200 focus:shadow-[inset_0_2px_6px_rgba(50,30,10,0.13),inset_0_1px_2px_rgba(50,30,10,0.09),0_0_0_2px_rgba(46,95,148,0.18)]"
              />
            </div>
            <div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-[0.5px] mb-[5px]">
                Arrival Date & Time
              </div>
              <input
                type="datetime-local"
                value={arrDate}
                onChange={(e) => setArrDate(e.target.value)}
                className="w-full p-[11px_13px] bg-gradient-to-b from-white to-ivory border border-subtle rounded-xl shadow-inset font-sans text-[13.5px] text-dark-text outline-none transition-shadow duration-200 focus:shadow-[inset_0_2px_6px_rgba(50,30,10,0.13),inset_0_1px_2px_rgba(50,30,10,0.09),0_0_0_2px_rgba(46,95,148,0.18)]"
              />
            </div>
          </div>

          <div className="mt-[13px]">
            <button
              className="w-full p-[15px_22px] bg-gradient-btn border-none rounded-[14px] text-white text-[15px] font-semibold tracking-[0.3px] shadow-btn cursor-pointer transition-all duration-200 font-sans hover:bg-gradient-btn-hover active:translate-y-[1px] active:shadow-btn-active"
              onClick={handleGenerate}
            >
              ✦ Generate Recovery Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
