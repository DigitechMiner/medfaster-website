import type { Payload } from "payload";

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
// Add a list item (dotted path to the list) unless one with the same `key` value exists
type AppendEdit = { path: string; key: string; item: Plain };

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

  for (const [postSlug, seoTitle] of Object.entries(POST_SEO_TITLES)) {
    try {
      const result = await payload.find({ collection: "posts", where: { slug: { equals: postSlug } }, depth: 0, limit: 1, overrideAccess: true });
      const post = result.docs[0];
      if (!post || post.seoTitle) continue;
      await payload.update({ collection: "posts", id: post.id, data: { seoTitle }, depth: 0, overrideAccess: true });
      done.push(`post ${postSlug}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Website review fixes: post ${postSlug} was not updated` });
    }
  }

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

  for (const [postSlug, parts] of Object.entries(POST_LINKS)) {
    try {
      const result = await payload.find({ collection: "posts", where: { slug: { equals: postSlug } }, depth: 0, limit: 1, overrideAccess: true });
      const post = result.docs[0];
      const root = isPlain(post?.content) && isPlain(post.content.root) ? post.content.root : null;
      if (!post || !root || !Array.isArray(root.children)) continue;
      const urls = parts.filter((part): part is { text: string; url: string } => typeof part !== "string").map((part) => part.url);
      if (urls.some((url) => linksTo(root, url))) continue;
      const content = { ...post.content, root: { ...root, children: [...root.children, linksParagraph(parts)] } };
      await payload.update({ collection: "posts", id: post.id, data: { content: content as never }, depth: 0, overrideAccess: true });
      done.push(`post links ${postSlug}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: `Website review follow-up: post ${postSlug} was not updated` });
    }
  }

  return done;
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
