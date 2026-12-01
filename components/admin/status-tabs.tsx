import Link from "next/link";
import { CalendarClock } from "lucide-react";
import type { ServerProps, Where } from "payload";
import { adminUrl } from "./paths";

type Props = ServerProps & { collectionSlug?: string; collectionConfig?: { slug: string } };

// Filter tabs above the Job Openings and Blog Posts lists.
// Jobs: All / Published / Drafts. Blog posts: All / Live / Scheduled / Drafts
// (a scheduled post is published with a future date).
export async function StatusTabs(props: Props) {
  const { payload, user, searchParams } = props;
  const slug = (props.collectionSlug || props.collectionConfig?.slug) as "jobs" | "posts";
  if (!slug) return null;
  const base = adminUrl(`/collections/${slug}`);
  const as = { user, overrideAccess: false } as const;
  // The current filter, however the list's query string was parsed
  const raw = decodeURIComponent(JSON.stringify(searchParams ?? {}));

  if (slug === "posts") {
    const now = new Date().toISOString();
    const live: Where = { and: [{ _status: { equals: "published" } }, { publishedDate: { less_than_equal: now } }] };
    const scheduled: Where = { and: [{ _status: { equals: "published" } }, { publishedDate: { greater_than: now } }] };
    const drafts: Where = { _status: { equals: "draft" } };
    const [all, liveCount, scheduledCount, draftCount] = await Promise.all([
      payload.count({ collection: slug, ...as }),
      payload.count({ collection: slug, where: live, ...as }),
      payload.count({ collection: slug, where: scheduled, ...as }),
      payload.count({ collection: slug, where: drafts, ...as }),
    ]);
    const current = raw.includes("greater_than") ? "scheduled" : raw.includes("less_than_equal") ? "live" : raw.includes("draft") ? "draft" : "";
    const tabs = [
      ["All", "", base, all.totalDocs],
      ["Live", "live", `${base}?where[and][0][_status][equals]=published&where[and][1][publishedDate][less_than_equal]=${encodeURIComponent(now)}`, liveCount.totalDocs],
      ["Scheduled", "scheduled", `${base}?where[and][0][_status][equals]=published&where[and][1][publishedDate][greater_than]=${encodeURIComponent(now)}&sort=publishedDate`, scheduledCount.totalDocs],
      ["Drafts", "draft", `${base}?where[_status][equals]=draft`, draftCount.totalDocs],
    ] as const;
    return (
      <div className="kr-status-tabs-row">
        <div className="kr-segmented kr-status-tabs" role="group" aria-label="Filter by status">
          {tabs.map(([label, value, href, count]) => (
            <Link key={label} href={href} className={current === value ? "is-active" : ""} prefetch={false}>
              {label} <span>{count}</span>
            </Link>
          ))}
        </div>
        <Link href={adminUrl("/blog-schedule")} className="kr-btn kr-btn--secondary kr-btn--sm" prefetch={false}>
          <CalendarClock aria-hidden="true" strokeWidth={1.75} /> Blog Schedule
        </Link>
      </div>
    );
  }

  const current = raw.includes("draft") ? "draft" : raw.includes("published") ? "published" : "";
  const [all, published, draft] = await Promise.all([
    payload.count({ collection: slug, ...as }),
    payload.count({ collection: slug, where: { _status: { equals: "published" } }, ...as }),
    payload.count({ collection: slug, where: { _status: { equals: "draft" } }, ...as }),
  ]);
  const tabs = [
    ["All", "", all.totalDocs],
    ["Published", "published", published.totalDocs],
    ["Drafts", "draft", draft.totalDocs],
  ] as const;
  return (
    <div className="kr-segmented kr-status-tabs" role="group" aria-label="Filter by status">
      {tabs.map(([label, value, count]) => (
        <Link key={label} href={value ? `${base}?where[_status][equals]=${value}` : base} className={current === value ? "is-active" : ""} prefetch={false}>
          {label} <span>{count}</span>
        </Link>
      ))}
    </div>
  );
}
