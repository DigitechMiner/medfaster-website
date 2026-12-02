import { POSTS_A } from "./december-posts-a";
import { POSTS_B } from "./december-posts-b";
import type { SeriesPost } from "./december-types";

export type { Block, Graphic, SeriesPost } from "./december-types";

// 30 articles scheduled one a day at 9:00 a.m. Toronto time (14:00 UTC in
// winter), from December 3, 2026. Copied into Content → Blog Posts by
// cms/migrations/*_scheduled_blog_series.ts; edit or reschedule them there.
// Covers and infographics: public/images/blog/<slug>.webp and
// <slug>-infographic.webp, drawn by scripts/blog-graphics.mts.

const FIRST_DAY = Date.UTC(2026, 11, 3, 14, 0, 0);
const DAY = 86_400_000;

// Feature guides, comparisons and insights alternate so the blog stays varied
const ORDER = [
  "how-instant-shift-invites-work",
  "staffing-agency-vs-job-board-vs-in-house-pool",
  "reduce-burnout-with-fair-shift-distribution",
  "keraeva-ai-interview-explained",
  "phone-tree-vs-group-chat-vs-instant-invites",
  "healthcare-job-posting-checklist",
  "how-to-read-an-ai-interview-scorecard",
  "job-boards-vs-ai-screened-applications",
  "internationally-educated-nurses-job-ready-canada",
  "shift-check-in-window-explained",
  "spreadsheets-vs-workforce-platform",
  "why-healthcare-workers-leave",
  "getting-paid-with-the-keraeva-wallet",
  "phone-screen-vs-async-ai-interview",
  "document-checklist-for-healthcare-professionals",
  "build-an-in-house-talent-pool",
  "in-app-chat-vs-personal-phone-numbers",
  "onboarding-checklist-new-healthcare-hires",
  "job-application-statuses-explained",
  "casual-part-time-or-full-time-healthcare",
  "structured-interviews-fairer-healthcare-hiring",
  "profile-verification-face-and-fingerprint",
  "general-job-apps-vs-healthcare-platforms",
  "career-tips-for-personal-support-workers",
  "normal-vs-instant-job-invites",
  "self-interview-credits-explained",
  "early-checkout-leave-and-missed-shifts",
  "getting-started-on-keraeva-for-professionals",
  "getting-started-on-keraeva-for-organizations",
  "healthcare-staffing-plan-checklist-2027",
];

const ALL = [...POSTS_A, ...POSTS_B];

export const DECEMBER_POSTS: (SeriesPost & { publishedDate: string })[] = ORDER.map((slug, index) => {
  const post = ALL.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing post: ${slug}`);
  return { ...post, publishedDate: new Date(FIRST_DAY + index * DAY).toISOString() };
});
