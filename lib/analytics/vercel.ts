import { REFRESH_SECONDS, countryName, errorMessage, fillDays, type Period, type Row, type SourceResult, type WebReport } from "./types";

// Vercel Web Analytics (already collecting on keraeva.com through <Analytics />).
// Read with a Vercel access token in VERCEL_ANALYTICS_TOKEN.
const PROJECT_ID = process.env.VERCEL_ANALYTICS_PROJECT_ID || "prj_aJGpmYwZcCOQX2olM4pRqFfks5g1";
const TEAM_ID = process.env.VERCEL_ANALYTICS_TEAM_ID || "team_QD9wWzRhoWDPs1BVRZCt9js2";

type VisitRow = Record<string, string | number> & { visitors: number; pageviews: number };

async function query<T>(endpoint: string, params: Record<string, string | number>, token: string): Promise<T> {
  const search = new URLSearchParams({ projectId: PROJECT_ID, teamId: TEAM_ID, ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])) });
  const response = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/${endpoint}?${search}`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: REFRESH_SECONDS },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.error?.message || `Vercel responded with ${response.status}`);
  }
  return ((await response.json()) as { data: T }).data;
}

function rows(data: VisitRow[], key: string, metric: "visitors" | "pageviews", rename: (label: string) => string = (l) => l): Row[] {
  return data.map((row) => ({ label: row[key] === "Others" ? "Other" : rename(String(row[key] ?? "")), value: Number(row[metric]) || 0 }));
}

// Vercel returns at most 100 rows per query, so longer periods (a quarter or
// a year) are read in windows of up to 100 days
const DAY_MS = 86_400_000;
const MAX_DAYS = 100;

async function dailyVisitors(period: Period, token: string) {
  const windows: { since: string; until: string }[] = [];
  for (let start = period.start.getTime(); start < period.end.getTime(); start += MAX_DAYS * DAY_MS) {
    const end = Math.min(start + MAX_DAYS * DAY_MS, period.end.getTime());
    windows.push({ since: new Date(start).toISOString(), until: new Date(end).toISOString() });
  }
  const parts = await Promise.all(
    windows.map((window) => query<(VisitRow & { timestamp: string })[]>("aggregate", { ...window, by: "day", limit: MAX_DAYS }, token))
  );
  return parts.flat();
}

export async function vercelReport(period: Period): Promise<SourceResult<WebReport>> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) return { status: "not-connected", missing: ["VERCEL_ANALYTICS_TOKEN"] };
  const range = { since: period.start.toISOString(), until: period.end.toISOString() };
  try {
    const [totals, daily, pages, referrers, countries, devices] = await Promise.all([
      query<{ visitors: number; pageviews: number }>("count", range, token),
      dailyVisitors(period, token),
      query<VisitRow[]>("aggregate", { ...range, by: "requestPath", limit: 8 }, token),
      query<VisitRow[]>("aggregate", { ...range, by: "referrerHostname", limit: 8 }, token),
      query<VisitRow[]>("aggregate", { ...range, by: "country", limit: 8 }, token),
      query<VisitRow[]>("aggregate", { ...range, by: "deviceType", limit: 5 }, token),
    ]);
    return {
      status: "ok",
      data: {
        totals: { visitors: totals.visitors, pageviews: totals.pageviews },
        daily: fillDays(period, new Map(daily.map((d) => [String(d.timestamp).slice(0, 10), Number(d.visitors) || 0]))),
        pages: rows(pages, "requestPath", "pageviews"),
        sources: rows(referrers, "referrerHostname", "visitors", (l) => l || "Direct / unknown"),
        countries: rows(countries, "country", "visitors", countryName),
        devices: rows(devices, "deviceType", "visitors", (l) => (l ? l[0].toUpperCase() + l.slice(1) : "Unknown")),
      },
    };
  } catch (error) {
    return { status: "error", message: errorMessage(error) };
  }
}
