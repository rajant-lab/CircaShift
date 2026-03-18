export interface City {
  code: string;
  name: string;
  tz: number;
}

export interface Trip {
  from: City;
  to: City;
  tzDiff: number;
  absDiff: number;
  recDays: number;
  preDays: number;
  depDate: Date;
  arrDate: Date;
  flightMins: number;
  planDays: { dayOffset: number; date: Date }[];
  schedules: Schedule[];
  bedMinutes: number;
  wakeMinutes: number;
  useMela: boolean;
}

export interface ScheduleItem {
  type: string;
  label: string;
  desc: string;
  badge: string;
  badgeLabel: string;
  time: string;
  _h: number;
}

export interface Schedule {
  dayOffset: number;
  date: Date;
  items: ScheduleItem[];
  shiftRatio: number;
}
