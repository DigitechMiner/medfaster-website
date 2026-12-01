// Shared shapes for the admin Analytics page (components/admin/analytics-view.tsx)

export const RANGES = [7, 30, 90] as const;

/** How long numbers from Vercel, Google and Meta are reused before they are fetched again. */
export const REFRESH_SECONDS = 300;
export type RangeDays = (typeof RANGES)[number];

export type Row = { label: string; value: number };
export type DayPoint = { date: string; value: number };

export type WebReport = {
  totals: { visitors: number; pageviews: number; sessions?: number };
  daily: DayPoint[]; // visitors per day
  pages: Row[];
  sources: Row[];
  countries: Row[];
  devices: Row[];
};

export type MetaReport = {
  events: Row[]; // event name → count
  daily: DayPoint[]; // PageView per day
  partial: boolean; // true when only part of the period could be read
};

export type InboxReport = {
  total: number;
  byType: Row[];
  daily: DayPoint[];
};

export type SourceResult<T> =
  | { status: "ok"; data: T }
  | { status: "not-connected"; missing: string[] }
  | { status: "error"; message: string };

/**
 * A span of whole days (UTC) the numbers cover: [start, end). `end` is the
 * moment the period stops, or now for a period still running.
 */
export type Period = { start: Date; end: Date; days: number; label: string };

const DAY = 86_400_000;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function utcDay(year: number, month: number, day = 1) {
  return new Date(Date.UTC(year, month, day));
}

function spanOf(start: Date, endExclusive: Date, label: string, now = new Date()): Period {
  const end = endExclusive.getTime() > now.getTime() ? now : endExclusive;
  const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / DAY));
  return { start, end, days, label };
}

/** The last N days including today, as on the Analytics page */
export function lastDays(days: number, now = new Date()): Period {
  const start = new Date(now);
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  return { start, end: now, days, label: `Last ${days} days` };
}

export type CalendarKind = "month" | "quarter" | "year";

/** A calendar month (index 0–11), quarter (index 0–3) or year; a running one ends today */
export function calendarPeriod(kind: CalendarKind, year: number, index = 0, now = new Date()): Period {
  if (kind === "month") return spanOf(utcDay(year, index), utcDay(year, index + 1), `${MONTHS[index]} ${year}`, now);
  if (kind === "quarter") return spanOf(utcDay(year, index * 3), utcDay(year, index * 3 + 3), `Q${index + 1} ${year} (${MONTHS[index * 3].slice(0, 3)}–${MONTHS[index * 3 + 2].slice(0, 3)})`, now);
  return spanOf(utcDay(year, 0), utcDay(year + 1, 0), `${year}`, now);
}

/** First and last calendar day of a period, as YYYY-MM-DD */
export function periodDates(period: Period) {
  const last = new Date(Math.max(period.start.getTime(), period.end.getTime() - 1));
  return { startDate: period.start.toISOString().slice(0, 10), endDate: last.toISOString().slice(0, 10) };
}

/** One entry per day in the period, so days with no visits still show as 0. */
export function fillDays(period: Period, values: Map<string, number>): DayPoint[] {
  return Array.from({ length: period.days }, (_, i) => {
    const date = new Date(period.start.getTime() + i * DAY).toISOString().slice(0, 10);
    return { date, value: values.get(date) ?? 0 };
  });
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
export function countryName(code: string) {
  if (!code) return "Unknown";
  if (code.length !== 2) return code;
  try {
    return regionNames.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
