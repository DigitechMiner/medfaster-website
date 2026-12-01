import { Document, Page, Path, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import type { DayPoint, Row, SourceResult, WebReport } from "../types";
import type { AnalyticsReport } from "./collect";
import { LOGO_PATHS } from "./logo";

// PDF version of the admin Analytics page (rendered by app/api/analytics-report).
// Built-in Helvetica keeps the file small; colours follow the admin design.

const C = { orange: "#F3651B", text: "#252B37", muted: "#717680", border: "#E9EAEB", soft: "#FEF0E7", surface: "#F9FAFB", bar: "#F3651B", track: "#F2F4F7" };

const s = StyleSheet.create({
  page: { paddingTop: 36, paddingBottom: 52, paddingHorizontal: 40, fontFamily: "Helvetica", fontSize: 9, color: C.text },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  eyebrow: { fontSize: 8, color: C.muted, textTransform: "uppercase", letterSpacing: 0.8 },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  sub: { fontSize: 9, color: C.muted, marginBottom: 18 },
  tiles: { flexDirection: "row", marginBottom: 18 },
  tile: { flex: 1, borderWidth: 1, borderColor: C.border, borderRadius: 8, padding: 10, marginRight: 6 },
  tileLast: { marginRight: 0 },
  tileLabel: { fontSize: 8, color: C.muted, marginBottom: 6 },
  tileValue: { fontSize: 16, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  tileFoot: { fontSize: 7, color: C.muted },
  section: { borderWidth: 1, borderColor: C.border, borderRadius: 10, padding: 14, marginBottom: 14 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 },
  sectionTitle: { fontSize: 13, fontFamily: "Helvetica-Bold" },
  sectionSource: { fontSize: 8, color: C.muted, marginTop: 2 },
  note: { fontSize: 8, color: C.muted, marginBottom: 10 },
  totals: { flexDirection: "row", marginBottom: 10 },
  total: { marginRight: 24 },
  totalValue: { fontSize: 13, fontFamily: "Helvetica-Bold" },
  totalLabel: { fontSize: 8, color: C.muted },
  chartTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 6 },
  chart: { flexDirection: "row", alignItems: "flex-end", height: 80, borderBottomWidth: 1, borderBottomColor: C.border },
  axis: { flexDirection: "row", justifyContent: "space-between", marginTop: 3, marginBottom: 12 },
  axisText: { fontSize: 7, color: C.muted },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  rank: { width: "48.5%", marginBottom: 10 },
  rankTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  rankRow: { flexDirection: "row", alignItems: "center", marginBottom: 3 },
  rankLabel: { flex: 1, fontSize: 8, paddingRight: 6 },
  rankBarTrack: { width: 70, height: 5, backgroundColor: C.track, borderRadius: 3, marginRight: 6 },
  rankBar: { height: 5, backgroundColor: C.bar, borderRadius: 3 },
  rankValue: { width: 44, fontSize: 8, textAlign: "right", fontFamily: "Helvetica-Bold" },
  empty: { fontSize: 8, color: C.muted },
  state: { backgroundColor: C.surface, borderRadius: 6, padding: 10 },
  stateTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 2 },
  badge: { fontSize: 7, paddingVertical: 2, paddingHorizontal: 6, borderRadius: 8 },
  footer: { position: "absolute", bottom: 24, left: 40, right: 40, flexDirection: "row", justifyContent: "space-between", fontSize: 7, color: C.muted, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 6 },
});

const nf = new Intl.NumberFormat("en-CA");
// Built-in PDF fonts have no arrows or emoji; keep text to characters they can draw
const plain = (text: string) => text.replace(/\s*[→➜➔]\s*/g, " > ").replace(/[^\u0000-\u00ff–—‘’“”•…€™]/g, "");
const num = (value: number) => nf.format(Math.round(value));
const day = (date: Date | string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(typeof date === "string" ? `${date}T12:00:00Z` : date).toLocaleDateString("en-CA", { ...opts, timeZone: "UTC" });

// Daily points grouped so the chart stays readable: days, weeks or months
function buckets(points: DayPoint[]) {
  if (points.length <= 45) return { unit: "day", items: points.map((p) => ({ label: day(p.date, { month: "short", day: "numeric" }), value: p.value })) };
  if (points.length <= 120) {
    const items = [];
    for (let i = 0; i < points.length; i += 7) {
      const chunk = points.slice(i, i + 7);
      items.push({ label: day(chunk[0].date, { month: "short", day: "numeric" }), value: chunk.reduce((sum, p) => sum + p.value, 0) });
    }
    return { unit: "week", items };
  }
  const months = new Map<string, number>();
  for (const p of points) months.set(p.date.slice(0, 7), (months.get(p.date.slice(0, 7)) ?? 0) + p.value);
  return { unit: "month", items: [...months].map(([key, value]) => ({ label: day(`${key}-01`, { month: "short" }), value })) };
}

function Columns({ points, what }: { points: DayPoint[]; what: string }) {
  const { unit, items } = buckets(points);
  const max = Math.max(1, ...items.map((i) => i.value));
  const gap = items.length > 60 ? 0.5 : items.length > 20 ? 1 : 3;
  return (
    <View wrap={false}>
      <Text style={s.chartTitle}>{`${what} per ${unit}`}</Text>
      <View style={s.chart}>
        {items.map((item, index) => (
          <View key={index} style={{ flex: 1, marginHorizontal: gap / 2, height: `${(item.value / max) * 100}%`, minHeight: item.value > 0 ? 1 : 0, backgroundColor: C.bar, borderTopLeftRadius: 1.5, borderTopRightRadius: 1.5 }} />
        ))}
      </View>
      <View style={s.axis}>
        <Text style={s.axisText}>{items[0]?.label}</Text>
        {items.length > 2 && <Text style={s.axisText}>{items[Math.floor(items.length / 2)].label}</Text>}
        <Text style={s.axisText}>{items.length > 1 ? items[items.length - 1].label : ""}</Text>
      </View>
      <Text style={[s.axisText, { marginTop: -8, marginBottom: 12 }]}>
        {items.every((i) => i.value === 0) ? "No activity in this period." : `Busiest ${unit}: ${num(max)} ${what.toLowerCase()}`}
      </Text>
    </View>
  );
}

function Rank({ title, rows, unit }: { title: string; rows: Row[]; unit: string }) {
  const max = Math.max(0, ...rows.map((r) => r.value));
  return (
    <View style={s.rank} wrap={false}>
      <Text style={s.rankTitle}>{`${title} · ${unit}`}</Text>
      {rows.length === 0 ? (
        <Text style={s.empty}>No data for this period.</Text>
      ) : (
        rows.map((row) => (
          <View key={row.label} style={s.rankRow}>
            <Text style={s.rankLabel}>{plain(row.label.length > 42 ? `${row.label.slice(0, 41)}…` : row.label)}</Text>
            <View style={s.rankBarTrack}>
              <View style={[s.rankBar, { width: `${max && row.value > 0 ? Math.max(3, (row.value / max) * 100) : 0}%` }]} />
            </View>
            <Text style={s.rankValue}>{num(row.value)}</Text>
          </View>
        ))
      )}
    </View>
  );
}

function Status({ result }: { result: SourceResult<unknown> }) {
  const tone = result.status === "ok" ? { backgroundColor: "#ECFDF3", color: "#067647" } : result.status === "error" ? { backgroundColor: "#FEF3F2", color: "#B42318" } : { backgroundColor: C.surface, color: C.muted };
  return <Text style={[s.badge, tone]}>{result.status === "ok" ? "Connected" : result.status === "error" ? "Couldn't load" : "Not connected"}</Text>;
}

function Section({ title, source, note, result, keepTogether, children }: { title: string; source: string; note?: string; result: SourceResult<unknown>; keepTogether?: boolean; children?: React.ReactNode }) {
  return (
    <View style={s.section} wrap={!keepTogether}>
      <View style={s.sectionHead} wrap={false}>
        <View>
          <Text style={s.sectionTitle}>{title}</Text>
          <Text style={s.sectionSource}>{source}</Text>
        </View>
        <Status result={result} />
      </View>
      {note ? <Text style={s.note}>{note}</Text> : <View style={{ height: 8 }} />}
      {result.status === "ok" ? (
        children
      ) : (
        <View style={s.state}>
          <Text style={s.stateTitle}>{result.status === "error" ? "Couldn't load these numbers" : "Not connected yet"}</Text>
          <Text style={s.empty}>{plain(result.status === "error" ? result.message : `Missing: ${result.missing.join(", ")}`)}</Text>
        </View>
      )}
    </View>
  );
}

function Totals({ items }: { items: { label: string; value: number | undefined }[] }) {
  return (
    <View style={s.totals}>
      {items
        .filter((item) => item.value !== undefined)
        .map((item) => (
          <View key={item.label} style={s.total}>
            <Text style={s.totalValue}>{num(item.value!)}</Text>
            <Text style={s.totalLabel}>{item.label}</Text>
          </View>
        ))}
    </View>
  );
}

function Web({ data, visitorsLabel }: { data: WebReport; visitorsLabel: string }) {
  return (
    <>
      <Totals items={[{ label: visitorsLabel, value: data.totals.visitors }, { label: "Page views", value: data.totals.pageviews }, { label: "Sessions", value: data.totals.sessions }]} />
      <Columns points={data.daily} what={visitorsLabel} />
      <View style={s.grid}>
        <Rank title="Top pages" rows={data.pages} unit="views" />
        <Rank title="Where visitors came from" rows={data.sources} unit={data.totals.sessions === undefined ? "visitors" : "sessions"} />
        <Rank title="Countries" rows={data.countries} unit={visitorsLabel.toLowerCase()} />
        <Rank title="Devices" rows={data.devices} unit={visitorsLabel.toLowerCase()} />
      </View>
    </>
  );
}

export function AnalyticsReportDocument({ report }: { report: AnalyticsReport }) {
  const { period, vercel, google, meta, inbox } = report;
  const lastDay = new Date(Math.max(period.start.getTime(), period.end.getTime() - 1));
  const metaLeads = meta.status === "ok" ? meta.data.events.filter((e) => e.label === "Lead" || e.label === "Contact").reduce((sum, e) => sum + e.value, 0) : null;
  const tiles = [
    { label: "Visitors", value: vercel.status === "ok" ? vercel.data.totals.visitors : null, foot: "Vercel Analytics" },
    { label: "Page views", value: vercel.status === "ok" ? vercel.data.totals.pageviews : null, foot: "Vercel Analytics" },
    { label: "Google users", value: google.status === "ok" ? google.data.totals.visitors : null, foot: "Google Analytics" },
    { label: "Meta leads", value: metaLeads, foot: "Meta Pixel" },
    { label: "Form submissions", value: inbox.status === "ok" ? inbox.data.total : null, foot: "Website Inbox" },
  ];

  return (
    <Document title={`KeRaeva website analytics – ${period.label}`} author="KeRaeva" creator="KeRaeva admin" subject="Website analytics report">
      <Page size="A4" style={s.page}>
        <View style={s.header} fixed>
          <Svg viewBox="0 0 192 32" style={{ width: 108, height: 18 }}>
            {LOGO_PATHS.map((path, index) => (
              <Path key={index} d={path.d} fill={path.fill} />
            ))}
          </Svg>
          <Text style={s.eyebrow}>Website analytics report</Text>
        </View>

        <Text style={s.title}>{period.label}</Text>
        <Text style={s.sub}>
          {`keraeva.com · ${day(period.start)} – ${day(lastDay)} (${period.days} ${period.days === 1 ? "day" : "days"}) · Generated ${day(report.generatedAt)} at ${report.generatedAt.toLocaleTimeString("en-CA", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" })} UTC`}
        </Text>

        <View style={s.tiles}>
          {tiles.map((tile, index) => (
            <View key={tile.label} style={[s.tile, index === tiles.length - 1 ? s.tileLast : {}]}>
              <Text style={s.tileLabel}>{tile.label}</Text>
              <Text style={s.tileValue}>{tile.value === null ? "–" : num(tile.value)}</Text>
              <Text style={s.tileFoot}>{tile.foot}</Text>
            </View>
          ))}
        </View>

        <Section title="Website traffic" source="Vercel Analytics" note="Counts every visitor without cookies, so it includes people who decline the cookie banner." result={vercel}>
          {vercel.status === "ok" && <Web data={vercel.data} visitorsLabel="Visitors" />}
        </Section>

        <Section title="Google Analytics" source="Google Analytics 4" note="Only counts visitors who accept the cookie banner." result={google}>
          {google.status === "ok" && <Web data={google.data} visitorsLabel="Users" />}
        </Section>

        <Section
          title="Meta Pixel"
          keepTogether
          source="Meta Events Manager"
          note={`Only counts visitors who accept the cookie banner.${meta.status === "ok" && meta.data.partial ? " Meta returned only the most recent part of this period." : ""}`}
          result={meta}
        >
          {meta.status === "ok" && (
            <>
              <Columns points={meta.data.daily} what="Page views" />
              <View style={s.grid}>
                <Rank title="Events" rows={meta.data.events.slice(0, 10)} unit="count" />
              </View>
            </>
          )}
        </Section>

        <Section title="Form submissions" keepTogether source="Website Inbox" note="Contact, Support, Request a Demo, Investor and newsletter forms, spam included." result={inbox}>
          {inbox.status === "ok" && (
            <>
              <Columns points={inbox.data.daily} what="Submissions" />
              <View style={s.grid}>
                <Rank title="By form" rows={inbox.data.byType} unit="submissions" />
              </View>
            </>
          )}
        </Section>

        <View style={s.footer} fixed>
          <Text>{`KeRaeva · Website analytics · ${period.label}`}</Text>
          <Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
