import React, { useEffect, useRef } from "react";
import { Trip } from "../types";

interface PageInsightsProps {
  trip: Trip | null;
}

export default function PageInsights({ trip }: PageInsightsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = 125,
      cy = 125,
      r = 105;
    ctx.clearRect(0, 0, 250, 250);

    // Background
    const bg = ctx.createRadialGradient(cx, cy, 25, cx, cy, r);
    bg.addColorStop(0, "#faf6ef");
    bg.addColorStop(1, "#ece6da");
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = "rgba(140,110,60,.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;

    const bedH = trip ? trip.bedMinutes / 60 : 23;
    const wakeH = trip ? trip.wakeMinutes / 60 : 7;
    const bedDeg = (bedH / 24) * 360;
    const wakeDeg = (wakeH / 24) * 360;

    // Sleep zone shading
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, toRad(bedDeg), toRad(wakeDeg + 360));
    ctx.closePath();
    const sg = ctx.createRadialGradient(cx, cy, 15, cx, cy, r);
    sg.addColorStop(0, "rgba(90,56,120,0)");
    sg.addColorStop(1, "rgba(90,56,120,.18)");
    ctx.fillStyle = sg;
    ctx.fill();

    // Wake zone
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, toRad(wakeDeg), toRad(bedDeg));
    ctx.closePath();
    const wg = ctx.createRadialGradient(cx, cy, 15, cx, cy, r);
    wg.addColorStop(0, "rgba(220,160,30,0)");
    wg.addColorStop(1, "rgba(220,160,30,.13)");
    ctx.fillStyle = wg;
    ctx.fill();

    // Hour ticks
    for (let h = 0; h < 24; h++) {
      const a = toRad(h * 15);
      const inner = h % 6 === 0 ? r - 17 : h % 3 === 0 ? r - 11 : r - 7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
      ctx.strokeStyle =
        h % 6 === 0 ? "rgba(50,30,10,.38)" : "rgba(50,30,10,.14)";
      ctx.lineWidth = h % 6 === 0 ? 2 : 1;
      ctx.stroke();
    }

    // Labels
    ctx.font = '600 10px "Source Sans 3"';
    ctx.fillStyle = "rgba(50,30,10,.45)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ["12A", "6A", "12P", "6P"].forEach((lbl, i) => {
      const a = toRad(i * 90);
      ctx.fillText(
        lbl,
        cx + Math.cos(a) * (r - 26),
        cy + Math.sin(a) * (r - 26),
      );
    });

    // Body clock hand
    const now = new Date();
    const currentH = now.getHours() + now.getMinutes() / 60;
    const bodyAngle = toRad(currentH * 15);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
      cx + Math.cos(bodyAngle) * (r - 18),
      cy + Math.sin(bodyAngle) * (r - 18),
    );
    ctx.strokeStyle = "#c04040";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.stroke();

    // Destination clock hand
    if (trip) {
      const destH = (currentH + trip.tzDiff + 24) % 24;
      const destAngle = toRad(destH * 15);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(destAngle) * (r - 18),
        cy + Math.sin(destAngle) * (r - 18),
      );
      ctx.strokeStyle = "#2e5f94";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#c04040";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  }, [trip]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-250">
      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          Your Circadian Clock
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise p-5 mb-3.5">
          <div className="font-serif text-[15.5px] font-semibold mb-4 flex items-center gap-[7px]">
            🕐 Body Clock vs Destination
          </div>
          <div className="flex justify-center my-2.5">
            <canvas ref={canvasRef} width="250" height="250"></canvas>
          </div>
          <div className="flex justify-center gap-[18px] mt-1.5 text-[11.5px] text-muted">
            <span>🟣 Sleep zone</span>
            <span>🟡 Wake zone</span>
            <span>🔴 Body clock</span>
            <span>🔵 Destination</span>
          </div>
          {!trip && (
            <div className="text-center py-2 text-[12.5px] text-muted">
              Add a flight to see your personalised circadian map
            </div>
          )}
        </div>
      </div>

      <div className="mb-[22px]">
        <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
          The Science
        </div>
        <div className="bg-gradient-card rounded-[18px] border border-subtle shadow-md-raise overflow-hidden">
          {[
            {
              icon: "🧬",
              title: "Light Exposure",
              sub: "Strongest zeitgeber for your SCN",
              bg: "bg-gradient-purple",
            },
            {
              icon: "💊",
              title: "Melatonin Timing",
              sub: "Low-dose phase shifting (0.5 mg)",
              bg: "bg-gradient-gold",
            },
            {
              icon: "☕",
              title: "Caffeine Strategy",
              sub: "Boost alertness, avoid sleep disruption",
              bg: "bg-gradient-blue",
            },
            {
              icon: "🍽️",
              title: "Meal Timing",
              sub: "Peripheral clock entrainment",
              bg: "bg-gradient-green",
            },
            {
              icon: "🏃",
              title: "Exercise Windows",
              sub: "Morning exercise advances the clock",
              bg: "bg-gradient-red",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center p-[15px_17px] border-b border-[rgba(140,110,60,0.1)] cursor-pointer transition-colors duration-150 hover:bg-[rgba(140,110,60,0.05)] last:border-b-0"
            >
              <div
                className={`w-9 h-9 rounded-[10px] flex items-center justify-center text-[17px] mr-[13px] shrink-0 shadow-sm-raise ${item.bg}`}
              >
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="text-[14.5px] font-medium">{item.title}</div>
                <div className="text-[12px] text-muted mt-[1px]">
                  {item.sub}
                </div>
              </div>
              <div className="text-[13px] text-warm-gray">›</div>
            </div>
          ))}
        </div>
      </div>

      {trip && (
        <div className="mb-[22px]">
          <div className="text-[10.5px] font-bold tracking-[1px] uppercase text-muted mb-[9px] pl-[3px]">
            Your Trip Stats
          </div>
          <div className="grid grid-cols-2 gap-[11px] mb-3.5">
            <div className="bg-gradient-card rounded-[16px] border border-subtle shadow-md-raise p-[15px]">
              <div className="text-[21px] mb-[7px]">⏰</div>
              <div>
                <span className="font-serif text-[25px] font-bold leading-none">
                  {trip.tzDiff > 0 ? "+" : ""}
                  {trip.tzDiff}
                </span>
                <span className="text-[12.5px] text-muted ml-0.5">hrs</span>
              </div>
              <div className="text-[10.5px] text-muted mt-1 uppercase tracking-[0.5px]">
                Clock Offset
              </div>
              <div className="text-[11px] mt-[5px] text-red">To overcome</div>
            </div>
            <div className="bg-gradient-card rounded-[16px] border border-subtle shadow-md-raise p-[15px]">
              <div className="text-[21px] mb-[7px]">🌙</div>
              <div>
                <span className="font-serif text-[25px] font-bold leading-none">
                  7
                </span>
                <span className="text-[12.5px] text-muted ml-0.5">days</span>
              </div>
              <div className="text-[10.5px] text-muted mt-1 uppercase tracking-[0.5px]">
                Plan Length
              </div>
              <div className="text-[11px] mt-[5px] text-teal">
                3+1+3 structure
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
