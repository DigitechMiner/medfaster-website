"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, CalendarCheck2, CalendarClock, CalendarX2, Clock, ExternalLink, FileText, SquarePen } from "lucide-react";
import { adminUrl } from "./paths";
import { scheduleState, torontoLabel, whenLabel } from "./schedule-format";

export type SchedulePost = {
  id: number | string;
  title: string;
  slug: string;
  status: string;
  publishedDate: string;
  updatedAt: string;
  thumbnail: string | null;
  missing: string[];
};

type Repeat = "daily" | "weekdays" | "every-2" | "weekly";
const REPEATS: [Repeat, string][] = [
  ["daily", "Every day"],
  ["weekdays", "Weekdays only (Mon–Fri)"],
  ["every-2", "Every 2 days"],
  ["weekly", "Once a week"],
];

const DAY = 86_400_000;
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://keraeva.com").replace(/\/$/, "");

function ymd(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

// The publish times for `count` posts, starting at a local date and time
function slots(start: string, time: string, repeat: Repeat, count: number) {
  const result: Date[] = [];
  const cursor = new Date(`${start}T${time}`);
  if (Number.isNaN(cursor.getTime())) return result;
  const step = repeat === "every-2" ? 2 : repeat === "weekly" ? 7 : 1;
  while (result.length < count) {
    const weekend = cursor.getDay() === 0 || cursor.getDay() === 6;
    if (!(repeat === "weekdays" && weekend)) result.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + (repeat === "weekdays" ? 1 : step));
  }
  return result;
}

async function patchPost(id: SchedulePost["id"], body: Record<string, unknown>) {
  const res = await fetch(`/api/posts/${id}`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.ok) return null;
  const data = (await res.json().catch(() => null)) as { errors?: { message?: string; data?: { errors?: { label?: string; path?: string }[] } }[] } | null;
  const fields = data?.errors?.[0]?.data?.errors?.map((item) => item.label || item.path).filter(Boolean);
  return fields?.length ? `missing ${fields.join(", ")}` : data?.errors?.[0]?.message || `error ${res.status}`;
}

export function ScheduleBoard({ posts }: { posts: SchedulePost[] }) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  const groups = useMemo(() => {
    const at = now ?? 0;
    const scheduled = posts.filter((post) => scheduleState(post.status, post.publishedDate, at) === "scheduled").sort((a, b) => a.publishedDate.localeCompare(b.publishedDate));
    const live = posts.filter((post) => scheduleState(post.status, post.publishedDate, at) === "live").sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
    const drafts = posts.filter((post) => post.status !== "published").sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return { scheduled, live, drafts };
  }, [posts, now]);

  // Planner settings: start the day after the last scheduled post (or tomorrow), at 9:00
  const [selected, setSelected] = useState<SchedulePost["id"][]>([]);
  const [chosenStart, setStart] = useState("");
  const [time, setTime] = useState("09:00");
  const [repeat, setRepeat] = useState<Repeat>("daily");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "danger"; text: string } | null>(null);

  if (now === null) return null;

  const lastScheduled = groups.scheduled.at(-1);
  const start = chosenStart || ymd(new Date(Math.max(lastScheduled ? new Date(lastScheduled.publishedDate).getTime() : now, now) + DAY));

  const ordered = selected.map((id) => groups.drafts.find((post) => post.id === id)).filter(Boolean) as SchedulePost[];
  const plan = slots(start, time, repeat, ordered.length);
  const firstInPast = plan[0] ? plan[0].getTime() <= now : false;

  const toggle = (id: SchedulePost["id"]) => setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const move = (index: number, by: number) =>
    setSelected((list) => {
      const next = [...list];
      const [item] = next.splice(index, 1);
      next.splice(Math.min(Math.max(index + by, 0), next.length), 0, item);
      return next;
    });

  async function schedule() {
    setBusy(true);
    setMessage(null);
    const failed: string[] = [];
    for (const [index, post] of ordered.entries()) {
      const error = await patchPost(post.id, { _status: "published", publishedDate: plan[index].toISOString() });
      if (error) failed.push(`“${post.title}” (${error})`);
    }
    const done = ordered.length - failed.length;
    setBusy(false);
    setSelected([]);
    setMessage(
      failed.length
        ? { tone: "danger", text: `${done} scheduled. Not scheduled: ${failed.join("; ")}. Open those posts, fill in what's missing, then try again.` }
        : { tone: "success", text: `${done} post${done === 1 ? "" : "s"} scheduled. Each appears on the website at its time.` }
    );
    startTransition(() => router.refresh());
  }

  async function unschedule(post: SchedulePost) {
    if (!window.confirm(`Move “${post.title}” back to drafts? It won't go live until you schedule or publish it again.`)) return;
    const error = await patchPost(post.id, { _status: "draft" });
    setMessage(error ? { tone: "danger", text: `Couldn't unschedule “${post.title}” (${error}).` } : { tone: "success", text: `“${post.title}” moved back to drafts.` });
    startTransition(() => router.refresh());
  }

  const last = groups.scheduled.at(-1);
  const daysCovered = last ? Math.ceil((new Date(last.publishedDate).getTime() - now) / DAY) : 0;

  return (
    <div className="kr-schedule">
      <div className="kr-schedule__stats">
        <div className="kr-card kr-schedule__stat">
          <CalendarClock aria-hidden="true" strokeWidth={1.75} />
          <div>
            <span className="kr-muted kr-small">Scheduled</span>
            <strong>{groups.scheduled.length} post{groups.scheduled.length === 1 ? "" : "s"}</strong>
          </div>
        </div>
        <div className="kr-card kr-schedule__stat">
          <Clock aria-hidden="true" strokeWidth={1.75} />
          <div>
            <span className="kr-muted kr-small">Next post</span>
            <strong>{groups.scheduled[0] ? whenLabel(groups.scheduled[0].publishedDate, now) : "Nothing scheduled"}</strong>
          </div>
        </div>
        <div className="kr-card kr-schedule__stat">
          <CalendarCheck2 aria-hidden="true" strokeWidth={1.75} />
          <div>
            <span className="kr-muted kr-small">Planned until</span>
            <strong>{last ? `${new Date(last.publishedDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${daysCovered} day${daysCovered === 1 ? "" : "s"} ahead` : "—"}</strong>
          </div>
        </div>
      </div>

      {message && <div className={`kr-schedule__message kr-schedule__message--${message.tone}`} role="status">{message.text}</div>}

      <div className="kr-schedule__grid">
        <section className="kr-card kr-schedule__panel" aria-labelledby="plan-title">
          <h2 id="plan-title" className="kr-schedule__title">Plan a schedule</h2>
          <p className="kr-muted kr-small">Tick finished drafts in the order they should go out. They get the next free dates below.</p>

          {groups.drafts.length === 0 ? (
            <div className="kr-schedule__empty">
              <FileText aria-hidden="true" strokeWidth={1.75} />
              <p>No drafts waiting. Write a few posts, save them as drafts, and plan them here.</p>
            </div>
          ) : (
            <ul className="kr-schedule__drafts">
              {groups.drafts.map((post) => {
                const position = selected.indexOf(post.id);
                const chosen = position >= 0;
                return (
                  <li key={post.id} className={chosen ? "is-selected" : ""}>
                    <label className="kr-schedule__draft">
                      <input type="checkbox" checked={chosen} onChange={() => toggle(post.id)} />
                      {chosen ? <span className="kr-schedule__order">{position + 1}</span> : <span className="kr-schedule__order kr-schedule__order--empty" aria-hidden="true" />}
                      <span className="kr-schedule__draft-text">
                        <span className="kr-schedule__draft-title">{post.title}</span>
                        <span className="kr-muted kr-small">
                          {chosen && plan[position] ? <>Goes live {whenLabel(plan[position], now)} · {torontoLabel(plan[position])} in Toronto</> : <>Edited {whenLabel(post.updatedAt, now)}</>}
                        </span>
                        {post.missing.length > 0 && <span className="kr-schedule__warn">Needs {post.missing.join(", ")} before it can go live</span>}
                      </span>
                    </label>
                    <span className="kr-schedule__row-actions">
                      {chosen && (
                        <>
                          <button type="button" className="kr-icon-btn" onClick={() => move(position, -1)} disabled={position === 0} aria-label={`Move “${post.title}” earlier`}><ArrowUp aria-hidden="true" /></button>
                          <button type="button" className="kr-icon-btn" onClick={() => move(position, 1)} disabled={position === selected.length - 1} aria-label={`Move “${post.title}” later`}><ArrowDown aria-hidden="true" /></button>
                        </>
                      )}
                      <a className="kr-icon-btn" href={adminUrl(`/collections/posts/${post.id}`)} aria-label={`Edit “${post.title}”`}><SquarePen aria-hidden="true" /></a>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="kr-schedule__settings">
            <label className="kr-field">
              <span className="kr-field__label">First post on</span>
              <input type="date" value={start} min={ymd(new Date(now))} onChange={(e) => setStart(e.target.value)} />
            </label>
            <label className="kr-field">
              <span className="kr-field__label">At</span>
              <input type="time" value={time} step={900} onChange={(e) => setTime(e.target.value)} />
            </label>
            <label className="kr-field">
              <span className="kr-field__label">Then</span>
              <select value={repeat} onChange={(e) => setRepeat(e.target.value as Repeat)}>
                {REPEATS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>
          <p className="kr-muted kr-small">Times are in your computer&apos;s timezone ({Intl.DateTimeFormat().resolvedOptions().timeZone}). The Toronto time is shown next to each post.</p>
          {firstInPast && <p className="kr-schedule__warn">The first time is in the past. Pick a later date or time.</p>}
          <button type="button" className="kr-btn kr-btn--primary kr-btn--md" onClick={schedule} disabled={busy || ordered.length === 0 || firstInPast}>
            <CalendarClock aria-hidden="true" strokeWidth={1.75} />
            {busy ? "Scheduling…" : ordered.length ? `Schedule ${ordered.length} post${ordered.length === 1 ? "" : "s"}` : "Tick posts to schedule"}
          </button>
        </section>

        <section className="kr-card kr-schedule__panel" aria-labelledby="upcoming-title">
          <h2 id="upcoming-title" className="kr-schedule__title">Coming up</h2>
          {groups.scheduled.length === 0 ? (
            <div className="kr-schedule__empty">
              <CalendarClock aria-hidden="true" strokeWidth={1.75} />
              <p>Nothing scheduled yet. Plan your drafts on the left, or give a post a future date and click Publish.</p>
            </div>
          ) : (
            <ol className="kr-schedule__timeline">
              {groups.scheduled.map((post) => {
                const date = new Date(post.publishedDate);
                return (
                  <li key={post.id}>
                    <span className="kr-schedule__date" aria-hidden="true">
                      <span>{date.toLocaleDateString(undefined, { month: "short" })}</span>
                      <strong>{date.getDate()}</strong>
                    </span>
                    <span className="kr-schedule__item-text">
                      <span className="kr-schedule__draft-title">{post.title}</span>
                      <span className="kr-muted kr-small">{whenLabel(date, now)} · {torontoLabel(date)} in Toronto</span>
                    </span>
                    <span className="kr-schedule__row-actions">
                      <a className="kr-icon-btn" href={`/api/preview?path=${encodeURIComponent(`/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Preview “${post.title}” (signed-in editors only until it goes live)`}><ExternalLink aria-hidden="true" /></a>
                      <a className="kr-icon-btn" href={adminUrl(`/collections/posts/${post.id}`)} aria-label={`Edit “${post.title}” or change its date`}><SquarePen aria-hidden="true" /></a>
                      <button type="button" className="kr-icon-btn" onClick={() => unschedule(post)} aria-label={`Unschedule “${post.title}”`}><CalendarX2 aria-hidden="true" /></button>
                    </span>
                  </li>
                );
              })}
            </ol>
          )}

          {groups.live.length > 0 && (
            <>
              <h3 className="kr-schedule__subtitle">Recently live</h3>
              <ul className="kr-schedule__recent">
                {groups.live.slice(0, 5).map((post) => (
                  <li key={post.id}>
                    <a href={`${SITE}/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">{post.title}</a>
                    <span className="kr-muted kr-small">{whenLabel(post.publishedDate, now)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
