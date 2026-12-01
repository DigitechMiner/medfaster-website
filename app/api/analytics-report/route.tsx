import { renderToBuffer } from "@react-pdf/renderer";
import { getCms } from "@/lib/cms/payload";
import { RANGES, calendarPeriod, lastDays, type CalendarKind, type Period } from "@/lib/analytics/types";
import { collectReport } from "@/lib/analytics/report/collect";
import { AnalyticsReportDocument } from "@/lib/analytics/report/document";

// GET /api/analytics-report → PDF of the admin Analytics page for a period.
//   ?kind=range&days=30                 the current view (last 7, 30 or 90 days)
//   ?kind=month&year=2026&index=10      a calendar month (0 = January)
//   ?kind=quarter&year=2026&index=3     a quarter (0 = Q1)
//   ?kind=year&year=2026                a calendar year
// Signed-in admin users only.

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const FIRST_YEAR = 2024;

function readPeriod(params: URLSearchParams): Period | null {
  const kind = params.get("kind") ?? "range";
  const now = new Date();
  if (kind === "range") {
    const days = Number(params.get("days") ?? 30);
    return (RANGES as readonly number[]).includes(days) ? lastDays(days, now) : null;
  }
  if (kind !== "month" && kind !== "quarter" && kind !== "year") return null;
  const year = Number(params.get("year"));
  const index = Number(params.get("index") ?? 0);
  const maxIndex = kind === "month" ? 11 : kind === "quarter" ? 3 : 0;
  if (!Number.isInteger(year) || year < FIRST_YEAR || year > now.getUTCFullYear()) return null;
  if (!Number.isInteger(index) || index < 0 || index > maxIndex) return null;
  const period = calendarPeriod(kind as CalendarKind, year, index, now);
  // Nothing to report for a period that hasn't started
  return period.start.getTime() > now.getTime() ? null : period;
}

export async function GET(request: Request) {
  const payload = await getCms();
  if (!payload) return new Response("The admin panel isn't connected.", { status: 503 });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Please sign in to the admin panel first.", { status: 401 });

  const period = readPeriod(new URL(request.url).searchParams);
  if (!period) return new Response("Choose a valid period.", { status: 400 });

  const report = await collectReport(period, payload, user);
  const pdf = await renderToBuffer(<AnalyticsReportDocument report={report} />);
  const slug = period.label.replace(/\(.*\)/, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="keraeva-analytics-${slug}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
