// Shared by the blog scheduling screens (runs in the browser, so times are the editor's own)

export type ScheduleState = "live" | "scheduled" | "draft";

export function scheduleState(status: string | null | undefined, date: string | null | undefined, now = Date.now()): ScheduleState {
  if (status !== "published") return "draft";
  return date && new Date(date).getTime() > now ? "scheduled" : "live";
}

const DAY = 86_400_000;

function startOfDay(time: number) {
  const date = new Date(time);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** "today at 9:00 AM", "tomorrow at 9:00 AM", "Fri, Dec 5 at 9:00 AM" */
export function whenLabel(value: string | Date, now = Date.now()) {
  const date = new Date(value);
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  const days = Math.round((startOfDay(date.getTime()) - startOfDay(now)) / DAY);
  if (days === 0) return `today at ${time}`;
  if (days === 1) return `tomorrow at ${time}`;
  if (days === -1) return `yesterday at ${time}`;
  const sameYear = date.getFullYear() === new Date(now).getFullYear();
  return `${date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", ...(sameYear ? {} : { year: "numeric" }) })} at ${time}`;
}

/** The same moment as a wall-clock time in Toronto, for a Canadian audience */
export function torontoLabel(value: string | Date) {
  return new Date(value).toLocaleString(undefined, { timeZone: "America/Toronto", weekday: "short", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
}
