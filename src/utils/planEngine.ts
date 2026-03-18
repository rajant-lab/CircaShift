import { City, Trip, Schedule, ScheduleItem } from "../types";

export function parseCity(val: string): City {
  const [code, name, tz] = val.split("|");
  return { code, name, tz: parseFloat(tz) };
}

export function generatePlan(
  fromVal: string,
  toVal: string,
  depStr: string,
  arrStr: string,
  bedStr: string,
  wakeStr: string,
  useMela: boolean,
): { trip?: Trip; error?: string } {
  if (!depStr || !arrStr)
    return { error: "Please enter both departure and arrival times." };

  const from = parseCity(fromVal);
  const to = parseCity(toVal);
  if (from.code === to.code)
    return { error: "Origin and destination must be different cities." };

  const depDate = new Date(depStr);
  const arrDate = new Date(arrStr);

  const getUtcTime = (localStr: string, tzOffset: number) => {
    const [datePart, timePart] = localStr.split("T");
    const [y, m, d] = datePart.split("-").map(Number);
    const [H, M] = timePart.split(":").map(Number);
    return Date.UTC(y, m - 1, d, H, M) - tzOffset * 3600000;
  };

  const depUtc = getUtcTime(depStr, from.tz);
  const arrUtc = getUtcTime(arrStr, to.tz);

  if (arrUtc <= depUtc) return { error: "Arrival must be after departure." };

  const flightMins = Math.round((arrUtc - depUtc) / 60000);
  if (flightMins < 30)
    return { error: "Flight duration seems too short. Check your times." };

  const tzDiff = to.tz - from.tz;
  const absDiff = Math.abs(tzDiff);
  if (absDiff < 0.5)
    return {
      error:
        "These cities are in the same timezone — no jet lag expected! Enjoy your trip.",
    };

  const [bedH, bedM] = bedStr.split(":").map(Number);
  const [wakeH, wakeM] = wakeStr.split(":").map(Number);
  const bedMinutes = bedH * 60 + bedM;
  const wakeMinutes = wakeH * 60 + wakeM;

  const recDays = 3;
  const preDays = 3;

  const planDays: { dayOffset: number; date: Date }[] = [];
  const flightDateOnly = new Date(
    depDate.getFullYear(),
    depDate.getMonth(),
    depDate.getDate(),
  );

  for (let d = -preDays; d <= recDays; d++) {
    const dt = new Date(flightDateOnly.getTime() + d * 86400000);
    planDays.push({ dayOffset: d, date: dt });
  }

  const schedules = planDays.map((d) =>
    buildSchedule(d.dayOffset, d.date, {
      from,
      to,
      tzDiff,
      absDiff,
      recDays,
      preDays,
      depDate,
      arrDate,
      flightMins,
      bedMinutes,
      wakeMinutes,
      useMela,
    }),
  );

  return {
    trip: {
      from,
      to,
      tzDiff,
      absDiff,
      recDays,
      preDays,
      depDate,
      arrDate,
      flightMins,
      planDays,
      schedules,
      bedMinutes,
      wakeMinutes,
      useMela,
    },
  };
}

function buildSchedule(dayOffset: number, date: Date, ctx: any): Schedule {
  const {
    from,
    to,
    tzDiff,
    absDiff,
    recDays,
    preDays,
    depDate,
    arrDate,
    bedMinutes,
    wakeMinutes,
    useMela,
  } = ctx;
  const goEast = tzDiff > 0;
  const items: ScheduleItem[] = [];
  const MAX_SHIFT_PER_DAY = 1.0;

  const fmtH = (h: number) => {
    h = ((h % 24) + 24) % 24;
    const total = Math.round(h * 60);
    const hh = Math.floor(total / 60) % 24;
    const mm = total % 60;
    const ampm = hh >= 12 ? "PM" : "AM";
    const hd = hh % 12 || 12;
    return `${hd}:${mm.toString().padStart(2, "0")} ${ampm}`;
  };
  const rawH = (h: number) => ((h % 24) + 24) % 24;
  const push = (h: number, obj: any) =>
    items.push({ ...obj, time: fmtH(h), _h: rawH(h) });

  const homeBed = bedMinutes / 60;
  const homeWake = wakeMinutes / 60;
  const sleepDur = (homeBed - homeWake + 24) % 24;

  let shiftRatio = 0;

  if (dayOffset < 0) {
    const stepsFromFlight = Math.abs(dayOffset);
    const totalShiftApplied = (preDays - stepsFromFlight) * MAX_SHIFT_PER_DAY;
    const cappedShift = Math.min(
      totalShiftApplied,
      absDiff / 2,
      preDays * MAX_SHIFT_PER_DAY,
    );
    const shiftDir = goEast ? -1 : +1;

    const adjBed = (homeBed + shiftDir * cappedShift + 24) % 24;
    const adjWake = (homeWake + shiftDir * cappedShift + 24) % 24;
    const cafCutoff = (adjBed - 6 + 24) % 24;
    const shiftMinutes = Math.round(cappedShift * 60);

    const dayLabel =
      dayOffset === -3
        ? "Prep Day 1"
        : dayOffset === -2
          ? "Prep Day 2"
          : "Prep Day 3 — Depart Tomorrow";
    shiftRatio = cappedShift / Math.max(absDiff, 1);

    push(adjWake, {
      type: "wake",
      label: "Wake Up",
      desc:
        shiftMinutes > 0
          ? `${shiftMinutes} min ${goEast ? "earlier" : "later"} than normal. Begin pre-flight clock preparation.`
          : "Normal wake time. Prepare for gradual schedule shift today.",
      badge: "bg-wake",
      badgeLabel: dayLabel,
    });
    push(adjWake + 0.25, {
      type: goEast ? "light" : "nolight",
      label: goEast ? "☀️ Seek Bright Light" : "🕶️ Delay Light Exposure",
      desc: goEast
        ? "Get outside immediately for 30+ min. Bright morning light advances your clock toward the east."
        : "Avoid bright light for 90 minutes after waking. This delays your body clock westward in preparation.",
      badge: goEast ? "bg-light" : "bg-nolight",
      badgeLabel: goEast ? "Seek Light" : "Limit Light",
    });
    push(adjWake + 1, {
      type: "meal",
      label: "🍳 Breakfast",
      desc: "Eat at your adjusted wake time, not when hunger dictates. Meal timing trains peripheral body clocks.",
      badge: "bg-meal",
      badgeLabel: "Meal",
    });
    push(adjWake + 2, {
      type: "caffeine",
      label: "☕ Caffeine Window",
      desc: "Max 2 cups of coffee or tea. Strategic caffeine supports alertness at your shifted schedule.",
      badge: "bg-wake",
      badgeLabel: "Caffeine OK",
    });
    push(adjWake + 6, {
      type: "meal",
      label: "🥗 Lunch",
      desc: `Eat lunch at this shifted time to reinforce your new schedule. Even a light meal counts as a clock signal.`,
      badge: "bg-meal",
      badgeLabel: "Meal",
    });
    if (!goEast)
      push(adjBed - 2.5, {
        type: "light",
        label: "💡 Evening Light",
        desc: "Bright light 2–3 hours before your adjusted bedtime delays the clock westward. Lamp or outdoors both work.",
        badge: "bg-light",
        badgeLabel: "Eve Light",
      });
    push(cafCutoff, {
      type: "avoid",
      label: "🚫 Caffeine Cutoff",
      desc: `No caffeine after this time. Your adjusted bedtime tonight is ${fmtH(adjBed)}.`,
      badge: "bg-avoid",
      badgeLabel: "Cutoff",
    });
    push(adjBed - 4, {
      type: "nolight",
      label: "🌇 Dim Lights & Screens",
      desc: "Begin winding down. Reduce blue light — dim screens, use warm lighting to trigger melatonin.",
      badge: "bg-nolight",
      badgeLabel: "Dim Light",
    });
    if (useMela)
      push(adjBed - 1.5, {
        type: "melatonin",
        label: "💊 Melatonin",
        desc: `0.5 mg at this time — 90 minutes before your adjusted bedtime of ${fmtH(adjBed)}.`,
        badge: "bg-mela",
        badgeLabel: "Melatonin",
      });
    push(adjBed, {
      type: "sleep",
      label:
        dayOffset === -1
          ? "😴 Sleep Well — Big Day Tomorrow"
          : "😴 Adjusted Bedtime",
      desc:
        dayOffset === -1
          ? `Last night before your flight. Get a full ${Math.round(sleepDur)} hours of sleep. Sleep debt worsens jet lag significantly.`
          : `${shiftMinutes > 0 ? shiftMinutes + " min " + (goEast ? "earlier" : "later") + " than your normal bedtime." : "Normal bedtime."} Consistent shifting helps your body prepare.`,
      badge: "bg-sleep",
      badgeLabel: "Sleep",
    });
  } else if (dayOffset === 0) {
    const depHour = depDate.getHours() + depDate.getMinutes() / 60;
    const arrHour = arrDate.getHours() + arrDate.getMinutes() / 60;
    const flightH = ctx.flightMins / 60;

    const arrBedLocal = homeBed;
    const cafCutoff = (arrBedLocal - 6 + 24) % 24;

    push(depHour - 2, {
      type: "wake",
      label: "Wake Up for Flight",
      desc: "Rise 2 hours before departure. Eat light — your digestive system handles heavy meals poorly mid-flight.",
      badge: "bg-wake",
      badgeLabel: "Travel Day",
    });
    push(depHour - 1, {
      type: "meal",
      label: "🍳 Light Pre-flight Meal",
      desc: "Toast, yogurt, fruit. Avoid heavy proteins and fats before boarding — they disrupt in-flight sleep.",
      badge: "bg-meal",
      badgeLabel: "Meal",
    });
    push(depHour, {
      type: "light",
      label: `✈️ Depart ${from.code}`,
      desc: `Boarding now. Flight time: ${Math.floor(flightH)}h ${Math.round((flightH % 1) * 60)}m. Stay hydrated — cabin air accelerates dehydration and worsens jet lag.`,
      badge: "bg-light",
      badgeLabel: "Depart",
    });

    if (flightH > 4) {
      const midFlight = depHour + flightH * 0.45;
      const midInDest = (midFlight + tzDiff + 24) % 24;
      const isDestNight = midInDest >= 21 || midInDest <= 6;
      push(midFlight, {
        type: isDestNight ? "sleep" : "avoid",
        label: isDestNight ? "😴 Sleep on Board" : "🚫 Stay Awake",
        desc: isDestNight
          ? `It is currently ${fmtH(midInDest)} in ${to.name}. Sleep now — aligns your body with destination night. Eye mask + earplugs essential.`
          : `It is ${fmtH(midInDest)} in ${to.name} — still daytime there. Stay awake and active. Watch a film, stretch, walk the aisle.`,
        badge: isDestNight ? "bg-sleep" : "bg-avoid",
        badgeLabel: isDestNight ? "In-Flight Sleep" : "Stay Awake",
      });
    }

    push(arrHour, {
      type: "light",
      label: `🛬 Arrive ${to.name}`,
      desc: goEast
        ? `It is ${fmtH(arrHour)} local time in ${to.name}. Get outside immediately if it is daytime — bright outdoor light is your #1 reset tool.`
        : `Welcome to ${to.name}. Check the local time — if it is after ${fmtH(arrBedLocal - 3)}, start winding down. Avoid bright light.`,
      badge: goEast ? "bg-light" : "bg-nolight",
      badgeLabel: "Arrive",
    });

    const arrLocalH = arrHour % 24;
    if (arrLocalH > 7 && arrLocalH < 19) {
      push(arrHour + 0.75, {
        type: "exercise",
        label: "🚶 Walk Outside",
        desc: `A 20–30 min walk in daylight reinforces the circadian reset. Even overcast outdoor light beats any indoor lamp.`,
        badge: "bg-exercise",
        badgeLabel: "Exercise",
      });
    }
    push(cafCutoff, {
      type: "avoid",
      label: "🚫 Caffeine Cutoff",
      desc: `No more caffeine after this time. Target bedtime tonight: ${fmtH(arrBedLocal)} local ${to.name} time.`,
      badge: "bg-avoid",
      badgeLabel: "Cutoff",
    });
    push(arrBedLocal - 4, {
      type: "nolight",
      label: "🌇 Wind Down",
      desc: "Dim lights, reduce screen brightness, switch to blue-light blocking mode on all devices.",
      badge: "bg-nolight",
      badgeLabel: "Dim Light",
    });
    if (useMela)
      push(arrBedLocal - 1.5, {
        type: "melatonin",
        label: "💊 Melatonin — First Dose",
        desc: `0.5 mg melatonin exactly 90 min before target bedtime. Most important dose of the plan — sets the anchor for your new rhythm.`,
        badge: "bg-mela",
        badgeLabel: "Melatonin",
      });
    push(arrBedLocal, {
      type: "sleep",
      label: `😴 First Night — ${to.name}`,
      desc: `Target bedtime ${fmtH(arrBedLocal)} local time — same clock reading as your home bedtime. Room cool (18–20°C), dark, and quiet. Expect lighter sleep tonight; that is normal.`,
      badge: "bg-sleep",
      badgeLabel: "Sleep",
    });

    shiftRatio = 0;
  } else {
    const dayNum = dayOffset;
    const isLastDay = dayNum >= recDays;

    const MAX_REC_DRIFT = 0.5;
    const recBedShift = goEast
      ? -Math.min(dayNum * MAX_REC_DRIFT, 1.0)
      : +Math.min(dayNum * MAX_REC_DRIFT, 1.0);
    const localBed = (homeBed + recBedShift + 24) % 24;
    const localWake = (homeWake + recBedShift + 24) % 24;
    const cafCutoff = (localBed - 6 + 24) % 24;
    const melaTime = (localBed - 1.5 + 24) % 24;
    shiftRatio = Math.min(1, dayNum / recDays);
    const bedDiffFromHome = Math.abs(localBed - homeBed);

    push(localWake, {
      type: "wake",
      label: "Wake Up",
      desc: `Recovery day ${dayNum} of ${recDays} in ${to.name}. Bedtime last night was ${fmtH(localBed)} — ${bedDiffFromHome < 0.1 ? "same as your home schedule" : Math.round(bedDiffFromHome * 60) + " min shifted from home"}.`,
      badge: "bg-wake",
      badgeLabel: `Rec Day ${dayNum}`,
    });

    if (goEast) {
      push(localWake + 0.25, {
        type: "light",
        label: "☀️ Seek Morning Light",
        desc: `Bright light within 15 minutes of waking. Morning light in ${to.name} advances your circadian phase east. ${isLastDay ? "Final push — you should feel nearly normal today." : "This is your most powerful tool."}`,
        badge: "bg-light",
        badgeLabel: "Seek Light",
      });
    } else {
      push(localWake + 1, {
        type: "nolight",
        label: "🕶️ Delay Morning Light",
        desc: `Wait 1 hour before seeking bright light. This continues delaying your body clock to align with the west. Wear sunglasses outdoors in the first hour.`,
        badge: "bg-nolight",
        badgeLabel: "Limit Light",
      });
    }

    push(localWake + 1, {
      type: "meal",
      label: "🍳 Breakfast",
      desc: `Eat at local time even if appetite hasn't caught up. Protein + complex carbs. Meal timing is a secondary clock signal that reinforces light.`,
      badge: "bg-meal",
      badgeLabel: "Meal",
    });
    push(localWake + 1.5, {
      type: "exercise",
      label: "🏃 Morning Exercise",
      desc: `20–30 min of outdoor exercise amplifies the light signal and suppresses residual melatonin. Walking, jogging, or any moderate activity works.`,
      badge: "bg-exercise",
      badgeLabel: "Exercise",
    });
    push(localWake + 2, {
      type: "caffeine",
      label: "☕ Caffeine Window",
      desc: `Coffee or tea now is fine. Max 2 cups. Remember: caffeine has a 6-hour half-life — plan cutoff accordingly.`,
      badge: "bg-wake",
      badgeLabel: "Caffeine OK",
    });
    push(localWake + 5.5, {
      type: "meal",
      label: "🥗 Lunch",
      desc: `Eat lunch at local ${to.name} time. If not hungry, have something light — your digestive peripheral clocks are still adapting.`,
      badge: "bg-meal",
      badgeLabel: "Meal",
    });

    if (!goEast) {
      push(localBed - 2.5, {
        type: "light",
        label: "💡 Evening Light Exposure",
        desc: `Bright light 2–3 hours before bed helps delay your clock westward. Sit by a bright lamp or go outside if still light.`,
        badge: "bg-light",
        badgeLabel: "Eve Light",
      });
    }

    push(cafCutoff, {
      type: "avoid",
      label: "🚫 Caffeine Cutoff",
      desc: `No caffeine after this point. Bedtime tonight is ${fmtH(localBed)} — only ${Math.round(bedDiffFromHome * 60) || 0} min from your home schedule.`,
      badge: "bg-avoid",
      badgeLabel: "Cutoff",
    });
    push(localBed - 4, {
      type: "nolight",
      label: "🌇 Dim Lights",
      desc: "Start winding down. Lower lighting in the room, switch screens to night mode, avoid intense activity.",
      badge: "bg-nolight",
      badgeLabel: "Dim Light",
    });

    if (useMela && !isLastDay) {
      push(melaTime, {
        type: "melatonin",
        label: "💊 Melatonin",
        desc: `0.5 mg — 90 min before tonight's bedtime of ${fmtH(localBed)}. ${dayNum === recDays - 1 ? "Final dose — body clock nearly anchored." : "Reinforces your destination sleep phase."}`,
        badge: "bg-mela",
        badgeLabel: "Melatonin",
      });
    }

    push(localBed - 1.5, {
      type: "meal",
      label: "🌙 Light Evening Snack",
      desc: "Complex carbs (oatmeal, whole-grain toast) if hungry — these support serotonin → melatonin conversion. Avoid heavy protein.",
      badge: "bg-meal",
      badgeLabel: "Snack",
    });
    push(localBed, {
      type: "sleep",
      label: isLastDay
        ? "😴 Fully Adjusted — Good Night!"
        : `😴 Target Bedtime`,
      desc: isLastDay
        ? `Day ${recDays} complete. Your body clock is now aligned with ${to.name}. Bedtime ${fmtH(localBed)} is ${Math.round(bedDiffFromHome * 60) || "the same number of minutes"} ${bedDiffFromHome > 0.05 ? (recBedShift < 0 ? "earlier" : "later") : "identical to"} your home schedule — enjoy your trip!`
        : `Bedtime ${fmtH(localBed)} — ${Math.round(bedDiffFromHome * 60) || 0} min ${recBedShift < 0 ? "earlier" : recBedShift > 0 ? "later" : "same as"} your home clock. ${recDays - dayNum} recovery day${recDays - dayNum > 1 ? "s" : ""} remaining.`,
      badge: "bg-sleep",
      badgeLabel: isLastDay ? "Recovered! ✓" : "Sleep",
    });
  }

  items.sort((a, b) => {
    const norm = (h: number) => (h < 4 ? h + 24 : h);
    return norm(a._h) - norm(b._h);
  });

  return { dayOffset, date, items, shiftRatio };
}
