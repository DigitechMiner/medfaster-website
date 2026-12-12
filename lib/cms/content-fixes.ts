import type { Payload } from "payload";
import { FUNDING_ROUNDS, INVESTORS_DEFAULTS } from "../../content/pages/investors";
import { POPUPS_DEFAULTS } from "../../content/pages/popups";

// One-off content fixes from the website review of 4 December 2026
// (docs/WEBSITE_REVIEW_2026-12-04.md), applied to the live admin content by a
// data migration. Every change only touches text that still has its original
// value, so anything an editor has already changed is left alone, and running
// it twice changes nothing.

type Plain = Record<string, unknown>;
type GlobalSlug = Parameters<Payload["findGlobal"]>[0]["slug"];

// Find an item (anywhere in the page) whose fields equal `match`, then set `set` on it
type ItemEdit = { match: Plain; set: Plain };
// Replace a whole text value that still equals `from`
type TextEdit = [from: string, to: string];
// Fill a field (dotted path) only while it is empty
type FillEdit = { path: string; value: unknown };
// Add a list item (dotted path to the list) unless one with the same `key` value exists.
// With `onlyIfFilled`, a list that was never saved (empty) is left alone, because
// the page then shows the code defaults, which already include the item.
type AppendEdit = { path: string; key: string; item: Plain; onlyIfFilled?: boolean };

type GlobalFixes = { items?: ItemEdit[]; texts?: TextEdit[]; fill?: FillEdit[]; append?: AppendEdit[] };

export const GLOBAL_FIXES: Record<string, GlobalFixes> = {
  "page-home": {
    items: [
      { match: { title: "Urgent Need", icon: "Siren" }, set: { icon: "Zap" } },
      { match: { title: "Availability-Aware Staffing", icon: "CalendarCheck" }, set: { icon: "CalendarClock" } },
    ],
  },
  "page-organizations": {
    items: [
      { match: { title: "Automated Screening", icon: "Wand2" }, set: { icon: "ListChecks" } },
      { match: { title: "Smart Matching", icon: "Sparkles" }, set: { icon: "Target" } },
      { match: { title: "Create an Urgent Requirement", icon: "Siren" }, set: { icon: "Zap" } },
      { match: { title: "Rotation Schedules", icon: "Repeat" }, set: { icon: "CalendarClock" } },
      { match: { title: "Credentials on Every Profile", icon: "FileCheck2" }, set: { icon: "BadgeCheck" } },
    ],
    texts: [
      ["Healthcare Organizations | AI Hiring & Urgent Staffing | KeRaeva", "Healthcare Staffing & AI Hiring Platform | KeRaeva"],
      [
        "Hire verified healthcare professionals, review AI interview scorecards, fill urgent shifts and track shifts to payment with KeRaeva, built for Canadian hospitals, clinics and care organizations.",
        "Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.",
      ],
    ],
  },
  "page-professionals": {
    items: [
      { match: { title: "Work the Shift", icon: "Briefcase" }, set: { icon: "Stethoscope" } },
      { match: { title: "Availability-Aware Matching", icon: "CalendarCheck" }, set: { icon: "CalendarClock" } },
      { match: { title: "Hiring Organizations", icon: "Building2" }, set: { icon: "Hospital" } },
      { match: { title: "Shift Check-In", icon: "CalendarCheck" }, set: { icon: "MapPin" } },
    ],
    texts: [
      ["Your **All-in-One** Healthcare career App", "Your **All-in-One** Healthcare Career App"],
      ["Healthcare Professionals | Jobs, Urgent Shifts & AI Interviews | KeRaeva", "Healthcare Jobs & Urgent Shifts App in Canada | KeRaeva"],
    ],
  },
  "page-keraeva-ai": {
    items: [
      { match: { title: "Urgent Shift Matching", icon: "Siren" }, set: { icon: "Zap" } },
      { match: { title: "Strengths & Areas to Improve", icon: "ThumbsUp" }, set: { icon: "TrendingUp" } },
      { match: { title: "Liveness Check", icon: "Activity" }, set: { icon: "HeartPulse" } },
      { match: { title: "Live Shift & Interview Status", icon: "Activity" }, set: { icon: "Timer" } },
      { match: { title: "Siri, Spotlight & App Actions" }, set: { title: "App Actions, Siri & Spotlight" } },
    ],
    texts: [
      ["KeRaeva AI | AI Interviews, Matching & Smart Features for Healthcare Hiring", "AI Interviews & Matching for Healthcare Hiring | KeRaeva"],
      [
        "See every AI and smart feature in KeRaeva: AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching, interview integrity checks and smart phone features.",
        "AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching and interview integrity checks for healthcare hiring.",
      ],
      // The iOS app isn't published yet: lead with what works on Android today
      [
        "Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.",
        "Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.",
      ],
      [
        "Live Activities, Dynamic Island and Android live updates for active shifts and interview countdowns.",
        "Android live updates for active shifts and interview countdowns, with Live Activities and Dynamic Island coming in the iOS app.",
      ],
      [
        "Control Center and Quick Settings tiles for Urgent Jobs, My Work and availability setup.",
        "Android Quick Settings tiles for Urgent Jobs, My Work and availability setup, with Control Center controls coming in the iOS app.",
      ],
    ],
  },
  "page-pricing": {
    texts: [
      ["Pricing | KeRaeva", "Pricing for Healthcare Hiring & Staffing | KeRaeva"],
      ["Simple, Transparent **Pricing**", "Simple, Flexible **Pricing**"],
    ],
    // keraeva.com/pricing (the old /subscriptions address forwards there)
    fill: [{ path: "pageAddress", value: "pricing" }],
  },
  "page-careers": {
    texts: [
      ["Careers | KeRaeva", "Careers at KeRaeva | Healthcare Tech Jobs in Canada"],
      [
        "Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada.",
        "Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada. See open roles and how to apply.",
      ],
      [
        "Help us build better healthcare staffing across Canada. See our open roles below.",
        "Jobs at KeRaeva: help us build better healthcare staffing across Canada. Looking for nursing or healthcare shifts instead? Find them in the KeRaeva app.",
      ],
    ],
    append: [{ path: "pageHeader.links", key: "link", item: { label: "Find Healthcare Jobs", link: "/medical-professionals" } }],
  },
  "page-contact": {
    texts: [
      ["Contact Us | KeRaeva", "Contact KeRaeva | Healthcare Hiring Platform Canada"],
      [
        "Talk to KeRaeva about hiring healthcare professionals, partnerships, media or general questions.",
        "Talk to KeRaeva about hiring healthcare professionals, filling urgent shifts, a demo, partnerships, media or general questions. We reply by email.",
      ],
    ],
  },
  "page-support": { texts: [["Support | KeRaeva", "Help & Support: App & Recruiter Platform | KeRaeva"]] },
  "page-blog": { texts: [["Blog | KeRaeva", "Healthcare Hiring & Career Insights Blog | KeRaeva"]] },
  // Fundraising pop-up off the pages hospitals and nurses use (Pages → Pop-ups → Series A → Show On Pages)
  "page-popups": { fill: [{ path: "seriesA.showOnPages", value: "/about" }] },
  "header-footer": {
    items: [
      { match: { label: "Login as Recruiter", link: "https://recruiter.keraeva.com" }, set: { label: "Log In" } },
      { match: { label: "Pricing", link: "/subscriptions" }, set: { link: "/pricing" } },
    ],
    fill: [
      {
        path: "header.loginLinks",
        value: [
          { label: "Recruiter Login", link: "https://recruiter.keraeva.com", description: "For healthcare organizations and hiring teams" },
          { label: "Professional Login", link: "https://candidate.keraeva.com", description: "For healthcare professionals on the web" },
        ],
      },
    ],
  },
};

// Shorter titles for Google results (Blog Posts → SEO title), filled only while empty
const POST_SEO_TITLES: Record<string, string> = {
  "how-instant-shift-invites-work": "How Instant Shift Invites Work",
  "staffing-agency-job-board-or-workforce-platform": "Agency, Job Board or Workforce Platform?",
  "what-healthcare-professionals-want-from-a-job-app": "What Healthcare Workers Want From a Job App",
  "ai-interviews-and-scorecards-in-healthcare-hiring": "AI Interviews and Scorecards in Healthcare Hiring",
  "fill-urgent-healthcare-shifts-faster": "How to Fill Urgent Healthcare Shifts Faster",
  "why-healthcare-hiring-feels-broken-in-canada": "Why Healthcare Hiring Feels Broken in Canada",
};

// Sample quotes imported with the site, not real customers: hidden until real ones are added
const SAMPLE_TESTIMONIALS = ["Sarah M.", "David L.", "Emily R.", "Michael K.", "Maria R.", "Dr. James Chen", "Sarah Mitchell"];

/** Sets each post's SEO title while it is still empty */
async function fillSeoTitles(payload: Payload, titlesBySlug: Record<string, string>, done: string[]) {
  for (const [postSlug, seoTitle] of Object.entries(titlesBySlug)) {
    try {
      const result = await payload.find({ collection: "posts", where: { slug: { equals: postSlug } }, depth: 0, limit: 1, overrideAccess: true });
      const post = result.docs[0];
      if (!post || post.seoTitle) continue;
      await payload.update({ collection: "posts", id: post.id, data: { seoTitle }, depth: 0, overrideAccess: true });
      done.push(`seo title ${postSlug}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Blog fixes: post ${postSlug} was not updated` });
    }
  }
}

const isPlain = (value: unknown): value is Plain => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const isEmpty = (value: unknown) => value === null || value === undefined || value === "" || (Array.isArray(value) && value.length === 0);

/** Applies the edits in place and returns how many values changed */
export function applyFixes(doc: Plain, fixes: GlobalFixes): number {
  let changes = 0;
  const texts = new Map(fixes.texts ?? []);

  const walk = (node: unknown): unknown => {
    if (typeof node === "string") {
      const next = texts.get(node);
      if (next !== undefined) {
        changes++;
        return next;
      }
      return node;
    }
    if (Array.isArray(node)) return node.map(walk);
    if (!isPlain(node)) return node;
    for (const edit of fixes.items ?? []) {
      if (Object.entries(edit.match).every(([key, value]) => node[key] === value)) {
        Object.assign(node, edit.set);
        changes++;
      }
    }
    for (const key of Object.keys(node)) node[key] = walk(node[key]);
    return node;
  };
  walk(doc);

  const parentOf = (path: string) => {
    const keys = path.split(".");
    const last = keys.pop() as string;
    let parent: unknown = doc;
    for (const key of keys) parent = isPlain(parent) ? parent[key] : undefined;
    return isPlain(parent) ? { parent, last } : null;
  };
  for (const fill of fixes.fill ?? []) {
    const target = parentOf(fill.path);
    if (target && isEmpty(target.parent[target.last])) {
      target.parent[target.last] = fill.value;
      changes++;
    }
  }
  for (const append of fixes.append ?? []) {
    const target = parentOf(append.path);
    const list = target?.parent[target.last];
    if (append.onlyIfFilled && (!Array.isArray(list) || list.length === 0)) continue;
    if (Array.isArray(list) && !list.some((item) => isPlain(item) && item[append.key] === append.item[append.key])) {
      list.push(append.item);
      changes++;
    }
  }
  return changes;
}

async function applyGlobalFixes(payload: Payload, fixesBySlug: Record<string, GlobalFixes>, done: string[]) {
  for (const [slug, fixes] of Object.entries(fixesBySlug)) {
    try {
      const doc = (await payload.findGlobal({ slug: slug as GlobalSlug, depth: 0, overrideAccess: true })) as unknown as Plain;
      const changes = applyFixes(doc, fixes);
      if (!changes) continue;
      // Save everything except the bookkeeping fields Payload manages itself
      const data: Plain = { ...doc };
      for (const key of ["id", "createdAt", "updatedAt", "globalType", "_status"]) delete data[key];
      await payload.updateGlobal({ slug: slug as GlobalSlug, data: data as never, depth: 0, overrideAccess: true, draft: false });
      done.push(`${slug} (${changes})`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Website review fixes: ${slug} was not updated` });
    }
  }
}

export async function applyReviewFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, GLOBAL_FIXES, done);

  await fillSeoTitles(payload, POST_SEO_TITLES, done);

  try {
    const hidden = await payload.update({
      collection: "testimonials",
      where: { and: [{ name: { in: SAMPLE_TESTIMONIALS } }, { active: { equals: true } }] },
      data: { active: false },
      depth: 0,
      overrideAccess: true,
    });
    if (hidden.docs.length) done.push(`testimonials hidden (${hidden.docs.length})`);
  } catch (error) {
    payload.logger.error({ err: error, msg: "Website review fixes: sample testimonials were not hidden" });
  }

  return done;
}

// ---------------------------------------------------------------------------
// Follow-up pass (4 December 2026): the items that were still open in the review

export const FOLLOW_UP_FIXES: Record<string, GlobalFixes> = {
  // The closing cards on KeRaeva AI repeated the home page; speak to the AI features instead
  "page-keraeva-ai": {
    texts: [
      ["Find Your Next Healthcare Role", "Interview Once, Get Matched"],
      [
        "Create your free profile in the KeRaeva app to see jobs and urgent shifts matched to your role and availability.",
        "Create your free profile in the KeRaeva app, complete your AI interview and see jobs and urgent shifts matched to your skills and availability.",
      ],
      ["Start Hiring Smarter Today", "See AI Scorecards in Action"],
      [
        "Reach verified healthcare professionals, fill urgent shifts and review AI-assessed candidates in one platform.",
        "Book a demo to see AI-matched candidates, interview scorecards and urgent dispatch in the KeRaeva recruiter platform.",
      ],
    ],
  },
  // Describe the About hero photo for screen readers and image search
  "page-about": { fill: [{ path: "hero.imageAlt", value: "A KeRaeva team member working at a computer in a bright office" }] },
};

// "Learn more" links from each blog article to the matching product pages (S17).
// Added as the last paragraph, editable in Content → Blog Posts like any other text.
type LinkPart = string | { text: string; url: string };
const POST_LINKS: Record<string, LinkPart[]> = {
  "how-instant-shift-invites-work": [
    "See how organizations use ",
    { text: "urgent shift staffing", url: "/medical-organizations" },
    " on KeRaeva, or get ",
    { text: "the KeRaeva app for healthcare professionals", url: "/medical-professionals" },
    ".",
  ],
  "staffing-agency-job-board-or-workforce-platform": [
    "See what a ",
    { text: "healthcare workforce platform", url: "/medical-organizations" },
    " looks like in practice, or compare ",
    { text: "KeRaeva plans and pricing", url: "/pricing" },
    ".",
  ],
  "what-healthcare-professionals-want-from-a-job-app": [
    "Explore ",
    { text: "the KeRaeva healthcare jobs app", url: "/medical-professionals" },
    " and how ",
    { text: "AI interviews and scorecards", url: "/keraeva-ai" },
    " help you stand out.",
  ],
  "ai-interviews-and-scorecards-in-healthcare-hiring": [
    "See ",
    { text: "KeRaeva AI interviews and scorecards", url: "/keraeva-ai" },
    " in detail, or how ",
    { text: "healthcare organizations hire with KeRaeva", url: "/medical-organizations" },
    ".",
  ],
  "fill-urgent-healthcare-shifts-faster": [
    "See how ",
    { text: "urgent shift staffing", url: "/medical-organizations" },
    " works on KeRaeva, or read the ",
    { text: "FAQs on our support page", url: "/support" },
    ".",
  ],
  "why-healthcare-hiring-feels-broken-in-canada": [
    "See how KeRaeva helps ",
    { text: "healthcare organizations hire and staff shifts", url: "/medical-organizations" },
    ", and how ",
    { text: "healthcare professionals find jobs", url: "/medical-professionals" },
    ".",
  ],
};

const LEXICAL_BASE = { direction: "ltr", format: "", indent: 0 };
const textNode = (text: string, format = 0) => ({ type: "text", text, format, detail: 0, mode: "normal", style: "", version: 1 });

function linksParagraph(parts: LinkPart[]) {
  return {
    ...LEXICAL_BASE,
    type: "paragraph",
    version: 1,
    textFormat: 0,
    textStyle: "",
    children: [
      textNode("Learn more: ", 1),
      ...parts.map((part) =>
        typeof part === "string"
          ? textNode(part)
          : { ...LEXICAL_BASE, type: "link", version: 3, fields: { linkType: "custom", url: part.url, newTab: false }, children: [textNode(part.text)] }
      ),
    ],
  };
}

// True when the article already links to this address anywhere
function linksTo(node: unknown, url: string): boolean {
  if (Array.isArray(node)) return node.some((child) => linksTo(child, url));
  if (!isPlain(node)) return false;
  if (node.type === "link" && isPlain(node.fields) && node.fields.url === url) return true;
  return Object.values(node).some((child) => linksTo(child, url));
}

export async function applyFollowUpFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, FOLLOW_UP_FIXES, done);

  await addPostLinks(payload, POST_LINKS, done);
  return done;
}

/** Appends a "Learn more" paragraph to each post that doesn't link to those pages yet */
async function addPostLinks(payload: Payload, linksBySlug: Record<string, LinkPart[]>, done: string[]) {
  for (const [postSlug, parts] of Object.entries(linksBySlug)) {
    try {
      const result = await payload.find({ collection: "posts", where: { slug: { equals: postSlug } }, depth: 0, limit: 1, overrideAccess: true });
      const post = result.docs[0];
      const root = isPlain(post?.content) && isPlain(post.content.root) ? post.content.root : null;
      if (!post || !root || !Array.isArray(root.children)) continue;
      const urls = parts.filter((part): part is { text: string; url: string } => typeof part !== "string").map((part) => part.url);
      if (urls.some((url) => linksTo(root, url))) continue;
      const content = { ...post.content, root: { ...root, children: [...root.children, linksParagraph(parts)] } };
      await payload.update({ collection: "posts", id: post.id, data: { content: content as never }, depth: 0, overrideAccess: true });
      done.push(`links ${postSlug}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Blog fixes: post ${postSlug} was not updated` });
    }
  }
}

// Founding date (April 2025), filled only while the admin field is empty
export const FOUNDING_FIXES: Record<string, GlobalFixes> = {
  "site-settings": { fill: [{ path: "company.foundingDate", value: "2025-04" }] },
};

export async function applyFoundingDate(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, FOUNDING_FIXES, done);
  return done;
}

// ---------------------------------------------------------------------------
// Scheduled blog series (content/blog/december-posts*.ts, one post a day to 1 Jan 2027):
// short SEO titles and "Learn more" links, like the live posts got

const SERIES_SEO_TITLES: Record<string, string> = {
  "staffing-agency-vs-job-board-vs-in-house-pool": "Staffing Agency vs Job Board vs In-House Pool",
  "keraeva-ai-interview-explained": "Inside the KeRaeva AI Interview",
  "phone-tree-vs-group-chat-vs-instant-invites": "Covering Shifts: Calls, Group Chats or Invites",
  "healthcare-job-posting-checklist": "How to Write a Healthcare Job Posting",
  "how-to-read-an-ai-interview-scorecard": "How to Read an AI Interview Scorecard",
  "job-boards-vs-ai-screened-applications": "Job Board Applicants vs AI-Screened Candidates",
  "internationally-educated-nurses-job-ready-canada": "Internationally Educated Nurses: Job-Ready Tips",
  "spreadsheets-vs-workforce-platform": "Spreadsheets vs a Healthcare Workforce Platform",
  "why-healthcare-workers-leave": "Why Healthcare Workers Leave and What Keeps Them",
  "getting-paid-with-the-keraeva-wallet": "Getting Paid on KeRaeva: Wallet and Withdrawals",
  "phone-screen-vs-async-ai-interview": "Phone Screens vs On-Demand AI Interviews",
  "document-checklist-for-healthcare-professionals": "Document Checklist for Healthcare Professionals",
  "build-an-in-house-talent-pool": "How to Build an In-House Healthcare Talent Pool",
  "in-app-chat-vs-personal-phone-numbers": "In-App Chat vs Personal Numbers for Shifts",
  "onboarding-checklist-new-healthcare-hires": "First-Week Onboarding Checklist for New Hires",
  "job-application-statuses-explained": "Job Application Statuses Explained",
  "casual-part-time-or-full-time-healthcare": "Casual, Part-Time or Full-Time Healthcare Work",
  "general-job-apps-vs-healthcare-platforms": "General Job Apps vs Healthcare Job Platforms",
  "career-tips-for-personal-support-workers": "Career Tips for PSWs and Care Aides",
  "normal-vs-instant-job-invites": "Normal vs Instant Job Invites: When to Use Each",
  "self-interview-credits-explained": "Self Interviews on KeRaeva, Explained",
  "early-checkout-leave-and-missed-shifts": "Early Checkout, Leave and Missed Shifts",
  "getting-started-on-keraeva-for-professionals": "Getting Started on KeRaeva for Professionals",
  "getting-started-on-keraeva-for-organizations": "Getting Started on KeRaeva for Organizations",
  "healthcare-staffing-plan-checklist-2027": "2027 Healthcare Staffing Plan Checklist",
};

const PAGE_LINKS = {
  org: { text: "healthcare staffing for organizations", url: "/medical-organizations" },
  urgent: { text: "urgent shift staffing", url: "/medical-organizations" },
  pro: { text: "the KeRaeva app for healthcare professionals", url: "/medical-professionals" },
  jobs: { text: "healthcare jobs and shifts on KeRaeva", url: "/medical-professionals" },
  ai: { text: "AI interviews and scorecards", url: "/keraeva-ai" },
  pricing: { text: "KeRaeva pricing", url: "/pricing" },
  support: { text: "the KeRaeva help centre", url: "/support" },
};
type PageLinkKey = keyof typeof PAGE_LINKS;

const SERIES_LINK_KEYS: Record<string, [PageLinkKey, PageLinkKey]> = {
  "staffing-agency-vs-job-board-vs-in-house-pool": ["org", "pricing"],
  "reduce-burnout-with-fair-shift-distribution": ["urgent", "pro"],
  "keraeva-ai-interview-explained": ["ai", "pro"],
  "phone-tree-vs-group-chat-vs-instant-invites": ["urgent", "pricing"],
  "healthcare-job-posting-checklist": ["org", "ai"],
  "how-to-read-an-ai-interview-scorecard": ["ai", "org"],
  "job-boards-vs-ai-screened-applications": ["ai", "org"],
  "internationally-educated-nurses-job-ready-canada": ["jobs", "support"],
  "shift-check-in-window-explained": ["pro", "support"],
  "spreadsheets-vs-workforce-platform": ["org", "pricing"],
  "why-healthcare-workers-leave": ["org", "pro"],
  "getting-paid-with-the-keraeva-wallet": ["pro", "support"],
  "phone-screen-vs-async-ai-interview": ["ai", "org"],
  "document-checklist-for-healthcare-professionals": ["jobs", "support"],
  "build-an-in-house-talent-pool": ["org", "pricing"],
  "in-app-chat-vs-personal-phone-numbers": ["org", "pro"],
  "onboarding-checklist-new-healthcare-hires": ["org", "ai"],
  "job-application-statuses-explained": ["jobs", "support"],
  "casual-part-time-or-full-time-healthcare": ["jobs", "support"],
  "structured-interviews-fairer-healthcare-hiring": ["ai", "org"],
  "profile-verification-face-and-fingerprint": ["pro", "support"],
  "general-job-apps-vs-healthcare-platforms": ["jobs", "ai"],
  "career-tips-for-personal-support-workers": ["jobs", "ai"],
  "normal-vs-instant-job-invites": ["urgent", "pricing"],
  "self-interview-credits-explained": ["ai", "pro"],
  "early-checkout-leave-and-missed-shifts": ["pro", "support"],
  "getting-started-on-keraeva-for-professionals": ["pro", "support"],
  "getting-started-on-keraeva-for-organizations": ["org", "pricing"],
  "healthcare-staffing-plan-checklist-2027": ["urgent", "pricing"],
};

const SERIES_LINKS: Record<string, LinkPart[]> = Object.fromEntries(
  Object.entries(SERIES_LINK_KEYS).map(([slug, [a, b]]) => [slug, ["explore ", PAGE_LINKS[a], " and ", PAGE_LINKS[b], "."]])
);

/**
 * Blog upkeep: adds any built-in article that is missing (the seed migrations can
 * miss posts on a brand-new database, because they run before later post fields
 * exist), then fills short SEO titles and "Learn more" links on every built-in
 * article, live or scheduled. Safe to run again: nothing that exists is changed.
 */
export async function applyBlogFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  const { seedLaunchPosts } = await import("./blog-seed");
  const { seedBlogSeries } = await import("./blog-series-seed");
  for (const [label, seed] of [["launch posts", seedLaunchPosts], ["series posts", seedBlogSeries]] as const) {
    try {
      const created = await seed(payload);
      if (created.length) done.push(`${label} added (${created.length})`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Blog fixes: ${label} were not added` });
    }
  }
  await fillSeoTitles(payload, { ...POST_SEO_TITLES, ...SERIES_SEO_TITLES }, done);
  await addPostLinks(payload, { ...POST_LINKS, ...SERIES_LINKS }, done);
  return done;
}

// ---------------------------------------------------------------------------
// New app screenshots (4 December 2026): the Professionals phone images now show
// the current app with sample data. Describe them as samples (docs/PRODUCT_SCREENSHOT_SPEC.md)
// and add the "Shifts & Check-In" card to the app features. The card's image comes
// from the code defaults until one is uploaded in the admin.
export const APP_SCREENSHOT_FIXES: Record<string, GlobalFixes> = {
  "page-professionals": {
    texts: [
      ["KeRaeva app interface", "Sample KeRaeva job detail screen for a Registered Nurse role"],
      ["Mobile app showing job search interface", "Sample KeRaeva MyWork screen listing active jobs"],
    ],
    append: [
      {
        path: "appFeatures.features",
        key: "title",
        onlyIfFilled: true,
        item: {
          title: "Shifts & Check-In",
          description: "See each shift's hours, break and pay, check in and out from the app, and watch your estimated earnings as you work.",
        },
      },
    ],
  },
};

export async function applyAppScreenshotFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, APP_SCREENSHOT_FIXES, done);
  return done;
}

// ---------------------------------------------------------------------------
// iOS launch (9 December 2026): the app is now on the App Store. Fill the App Store
// link (only while it is empty, which also switches the greyed-out badges to live
// links) and replace the "iOS coming soon" wording where it is still the original.
export const APP_STORE_URL = "https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004";
const OLD_AI_SUMMARY_LINE = "- The app is on Google Play; iPhone users can use https://candidate.keraeva.com until the iOS app is published";
const NEW_AI_SUMMARY_LINE = `- The app is on Google Play (https://play.google.com/store/apps/details?id=com.keraeva) and the App Store (${APP_STORE_URL})`;

export const IOS_LAUNCH_FIXES: Record<string, GlobalFixes> = {
  "site-settings": { fill: [{ path: "apps.appStoreUrl", value: APP_STORE_URL }] },
  "page-home": {
    texts: [["Scan to get KeRaeva on Android. iOS is coming soon.", "Scan the code for Android, or get KeRaeva on the App Store for iPhone."]],
  },
  "page-investors": {
    items: [
      {
        match: { title: "Live on Android", description: "Our app is live on Google Play, with iOS coming soon." },
        set: { title: "Live on Android & iOS", description: "Our app is live on Google Play and the App Store." },
      },
    ],
  },
};

export async function applyIosLaunchFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, IOS_LAUNCH_FIXES, done);
  // The AI summary is one long text: swap only its app line, if it is still the original
  try {
    const settings = (await payload.findGlobal({ slug: "site-settings" as GlobalSlug, depth: 0, overrideAccess: true })) as unknown as Plain;
    const seo = isPlain(settings.seo) ? settings.seo : null;
    if (seo && typeof seo.aiSummary === "string" && seo.aiSummary.includes(OLD_AI_SUMMARY_LINE)) {
      const data = { seo: { ...seo, aiSummary: seo.aiSummary.replace(OLD_AI_SUMMARY_LINE, NEW_AI_SUMMARY_LINE) } };
      await payload.updateGlobal({ slug: "site-settings" as GlobalSlug, data: data as never, depth: 0, overrideAccess: true, draft: false });
      done.push("site-settings AI summary");
    }
  } catch (error) {
    payload.logger.error({ err: error, msg: "iOS launch: the AI summary was not updated" });
  }
  return done;
}

// iOS smart features (9 December 2026): the iOS app ships Siri and Spotlight App Shortcuts,
// shift and interview Live Activities with Dynamic Island, and Control Center controls.
// Put back the wording that covers both platforms, where the "coming in the iOS app" text
// is still unchanged.
export const IOS_SMART_FEATURE_FIXES: Record<string, GlobalFixes> = {
  "page-keraeva-ai": {
    texts: [
      [
        "Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.",
        "Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.",
      ],
      [
        "Android live updates for active shifts and interview countdowns, with Live Activities and Dynamic Island coming in the iOS app.",
        "Live Activities, Dynamic Island and Android live updates for active shifts and interview countdowns.",
      ],
      [
        "Android Quick Settings tiles for Urgent Jobs, My Work and availability setup, with Control Center controls coming in the iOS app.",
        "Control Center and Quick Settings tiles for Urgent Jobs, My Work and availability setup.",
      ],
    ],
  },
};

export async function applyIosSmartFeatureFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, IOS_SMART_FEATURE_FIXES, done);
  return done;
}

// About page, 9 December 2026: fuller mission and vision text (a statement plus
// "- " point lines, shown as a checklist) and a CTA that fits the section
// ("Learn More" pointed at the Organizations page).
export const ABOUT_PURPOSE_FIXES: Record<string, GlobalFixes> = {
  "page-about": {
    texts: [
      [
        "We aim to reduce staffing shortages and help healthcare organizations and professionals work together faster and more reliably.",
        "Care should never wait on staffing. We help Canadian healthcare organizations find verified, ready-to-work professionals quickly, and give professionals a simpler way to find good-fit work, show their credentials and get paid.\n- Fill urgent and planned shifts faster with AI-powered matching\n- Review licences and credentials before anyone is hired\n- Keep shifts, check-ins and payments in one transparent place",
      ],
      [
        "To become the world's most trusted digital healthcare ecosystem\u2014a future where no patient waits, no hospital runs short-staffed, and every medical professional works at their full potential.",
        "To become the world's most trusted digital healthcare ecosystem, starting in Canada: a future where no patient waits, no hospital runs short-staffed, and every medical professional works at their full potential.\n- Healthcare teams that can fill a gap the same day it opens\n- Professionals who choose flexible work that fits their lives\n- Organizations that hire with confidence, backed by verified profiles",
      ],
    ],
    items: [{ match: { label: "Learn More", link: "/medical-organizations" }, set: { label: "Join Our Mission", link: "/careers" } }],
  },
};

export async function applyAboutPurposeFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, ABOUT_PURPOSE_FIXES, done);
  return done;
}

// About page, 9 December 2026: the two directors get a short, role-based bio
// (statement + "- " focus lines) so the About page can show a profile for each.
// Only an empty bio is filled; anything an editor wrote stays.
export const DIRECTOR_BIOS: { name: string; bio: string }[] = [
  {
    name: "Kewal Mangukia",
    bio: "Kewal founded KeRaeva to make sure care is never delayed by staffing. As CEO, Kewal leads the company's strategy, its partnerships with healthcare organizations and its growth across Canada.\n- Company strategy and vision\n- Healthcare partnerships\n- Growth and fundraising",
  },
  {
    name: "Rutvij Patel",
    bio: "As CTO, Rutvij leads KeRaeva's technology: the hiring and staffing platform, the AI interview and scorecard engine, and the Android and iOS apps. As a director, Rutvij also helps shape the company's product roadmap.\n- Platform and AI\n- Android and iOS apps\n- Security and data",
  },
];

export async function applyDirectorBios(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  for (const { name, bio } of DIRECTOR_BIOS) {
    const found = await payload.find({ collection: "team-members", where: { name: { equals: name } }, limit: 1, overrideAccess: true });
    const doc = found.docs[0];
    if (doc && !doc.bio) {
      await payload.update({ collection: "team-members", id: doc.id, data: { bio }, overrideAccess: true });
      done.push(name);
    }
  }
  return done;
}

// Team photo, 9 December 2026: Rutvij Patel's photo zoomed out to match the
// framing of the other director's photo, with the image tool's watermark removed.
// Swapped only while the team member still uses the original photo (rutvij.webp).
export async function applyRutvijPhotoUpdate(payload: Payload, file = "/images/team/rutvij-v3.webp"): Promise<string[]> {
  const { coverId } = await import("./blog-seed");
  const found = await payload.find({ collection: "team-members", where: { name: { equals: "Rutvij Patel" } }, limit: 1, depth: 1, overrideAccess: true });
  const member = found.docs[0];
  const photo = member?.photo;
  const filename = photo && typeof photo === "object" ? photo.filename : undefined;
  // Only the photos this code put there (rutvij, rutvij-v2, ...), never one uploaded in the admin
  if (!member || !filename || !/^rutvij(-v\d+)?(-\d+)?\.\w+$/i.test(filename)) return [];
  if (filename.startsWith(file.split("/").pop()!.replace(/\.\w+$/, ""))) return [];
  const newPhoto = await coverId(payload, file, "Rutvij Patel, CTO & Director at KeRaeva");
  await payload.update({ collection: "team-members", id: member.id, data: { photo: newPhoto }, overrideAccess: true });
  return ["Rutvij Patel photo"];
}

// Recruiter platform screenshots, 9 December 2026: the Healthcare Organizations
// and KeRaeva AI images now show the live recruiter platform with sample data, so
// the dashboard feature cards and image descriptions match what is shown.
export const RECRUITER_SCREENSHOT_FIXES: Record<string, GlobalFixes> = {
  "page-organizations": {
    texts: [
      ["KeRaeva recruiter dashboard showing open jobs and a candidate pipeline", "KeRaeva recruiter dashboard with job and shift counts, today's operations and quick actions, shown with sample data"],
      ["Post jobs, review AI-assessed candidates, schedule interviews and track hiring progress from one recruiter dashboard.", "Post jobs, review AI-assessed candidates, plan shift rotations and track hiring progress from one recruiter dashboard."],
      ["Move candidates from Applied to Shortlisted, Interviewed and Hired, with each person's AI score on their card.", "Follow every role from Open to Reviewing, Shortlisted, Interview and Hired, with each applicant's AI interview score beside their name."],
      ["Review each candidate's interview rounds, category scores and strengths before you decide.", "Read each candidate's AI interview summary, strengths, risk flags and category scores before you decide."],
      ["Calendar & Scheduling", "Shift Templates & Rotations"],
      ["See interviews and scheduled professionals across the week in one calendar.", "Set shift times once, build a repeating rotation and see who works which days across the cycle."],
      ["Hiring Dashboard", "Jobs at a Glance"],
      ["Track active jobs, candidates, AI matches, interviews and hires at a glance.", "See every role with its dates, shift, hires against openings, applications and status in one list."],
      ["Candidate profile with uploaded documents, AI interview scores and strengths", "Sample candidate profile with AI interview score, strengths, risk flags and clinical competency scores"],
    ],
  },
  "page-keraeva-ai": {
    texts: [
      ["An AI-assessed candidate profile with uploaded documents, interview scores and strengths", "A sample AI-assessed candidate profile with interview score, strengths, risk flags and category scores"],
      ["KeRaeva AI interview scorecard with conversational and behavioural round scores", "KeRaeva AI interview scorecard with summary, strengths, risk flags and category scores, shown with sample data"],
    ],
  },
};

export async function applyRecruiterScreenshotFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, RECRUITER_SCREENSHOT_FIXES, done);
  return done;
}

// SEO check, 9 December 2026: search results cut descriptions off at about 155
// characters, so the longest page and blog descriptions are shortened. A blog
// post's description is its excerpt (also shown on the blog cards). Only text
// that still has its original value is changed.
export const SEO_DESCRIPTION_FIXES: Record<string, GlobalFixes> = {
  "page-home": { texts: [["Hire, verify and match healthcare professionals, fill urgent shifts and manage shifts and payments with KeRaeva, the AI-powered healthcare workforce platform for Canada.", "Hire, verify and match healthcare professionals, fill urgent shifts and track shifts to payment with KeRaeva, the AI-powered workforce platform for Canada."]] },
  "page-organizations": { texts: [["Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.", "Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian healthcare teams."]] },
};

export const POST_EXCERPT_FIXES: [slug: string, from: string, to: string][] = [
  ["staffing-agency-vs-job-board-vs-in-house-pool", "Each way of finding healthcare staff has a place. Here's how agencies, job boards and an in-house pool on a workforce platform compare on speed, cost, control and familiarity.", "Each way of finding healthcare staff has a place. How agencies, job boards and an in-house pool on a workforce platform compare on speed, cost and control."],
  ["staffing-agency-job-board-or-workforce-platform", "Every way of finding healthcare staff has trade-offs. Here's how staffing agencies, job boards and workforce platforms compare, and what to look for before you choose.", "Every way of finding healthcare staff has trade-offs. How agencies, job boards and workforce platforms compare, and what to check before you choose."],
  ["ai-interviews-and-scorecards-in-healthcare-hiring", "Screening every applicant by phone doesn't scale. Here's how AI interviews and scorecards help healthcare recruiters move faster while people stay in charge of the decisions.", "Screening every applicant by phone doesn't scale. How AI interviews and scorecards help healthcare recruiters move faster while people make the decisions."],
  ["why-healthcare-hiring-feels-broken-in-canada", "Staff shortages, burnout and slow hiring are squeezing hospitals, clinics and care homes. Here's where the process breaks down and what a better system looks like.", "Shortages, burnout and slow hiring are squeezing hospitals, clinics and care homes. Where the hiring process breaks down and what a better system looks like."],
];

export async function applySeoDescriptionFixes(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, SEO_DESCRIPTION_FIXES, done);
  for (const [postSlug, from, to] of POST_EXCERPT_FIXES) {
    try {
      const result = await payload.find({ collection: "posts", where: { slug: { equals: postSlug } }, depth: 0, limit: 1, overrideAccess: true });
      const post = result.docs[0];
      if (!post || post.excerpt !== from) continue;
      await payload.update({ collection: "posts", id: post.id, data: { excerpt: to }, depth: 0, overrideAccess: true });
      done.push(`excerpt ${postSlug}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `SEO fixes: post ${postSlug} was not updated` });
    }
  }
  return done;
}

// SEO, 9 December 2026: the Investors page title ("Investors Deck | KeRaeva" in
// the admin, "Investors | KeRaeva" by default) says what the page offers.
// Agreed with the site owner; only those two exact titles are replaced.
export const INVESTORS_TITLE_FIXES: Record<string, GlobalFixes> = {
  "page-investors": {
    texts: [
      ["Investors Deck | KeRaeva", "Invest in KeRaeva | AI Healthcare Workforce Platform"],
      ["Investors | KeRaeva", "Invest in KeRaeva | AI Healthcare Workforce Platform"],
    ],
  },
};

export async function applyInvestorsTitleFix(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, INVESTORS_TITLE_FIXES, done);
  return done;
}

// Funding, 12 December 2026 (investor pitch deck v2.11): the round now open is a
// CAD $500K pre-seed / bridge round, and Series A comes after the Calgary
// milestones. The live "Series A · Now raising" round becomes the pre-seed round
// (only while it still has that exact name and status), Series A is added as the
// next round, and the page and pop-up text change only where it is still the
// earlier wording.
export const FUNDING_UPDATE_FIXES: Record<string, GlobalFixes> = {
  "page-investors": {
    items: [
      {
        match: { name: "Series A", status: "Now raising", current: true },
        set: { name: FUNDING_ROUNDS[0].name, status: FUNDING_ROUNDS[0].status, items: FUNDING_ROUNDS[0].items.map((item) => ({ ...item })) },
      },
    ],
    append: [{ path: "round.rounds", key: "name", item: { ...FUNDING_ROUNDS[1], items: FUNDING_ROUNDS[1].items.map((item) => ({ ...item })) }, onlyIfFilled: true }],
    texts: [
      ["Now raising · Open to investor conversations", INVESTORS_DEFAULTS.hero.badge],
      [
        "KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada. We're actively raising to grow our team, our reach and our product, and we'd love to talk with investors who share that vision.",
        INVESTORS_DEFAULTS.hero.body,
      ],
      [
        "KeRaeva is raising. Download our pitch deck or talk to our team about investing in the AI-powered healthcare workforce platform for Canada.",
        INVESTORS_DEFAULTS.seo.description,
      ],
    ],
  },
  "page-popups": {
    texts: [
      ["Our Series A Is **Open**", POPUPS_DEFAULTS.seriesA.heading],
      [
        "KeRaeva is raising its Series A to grow our team, our reach and our product across Canada. If you're interested in investing, we'd love to hear from you.",
        POPUPS_DEFAULTS.seriesA.body,
      ],
    ],
  },
};

export async function applyFundingUpdate(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  await applyGlobalFixes(payload, FUNDING_UPDATE_FIXES, done);
  return done;
}
