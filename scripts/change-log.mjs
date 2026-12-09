// Rebuilds the "Full change history" table in docs/CHANGE_LOG.md from git, so every
// change made in the website refresh (since 7 October 2026) is listed with its date,
// commit, type and the pages it touched. Run: node scripts/change-log.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "docs/CHANGE_LOG.md";
const SINCE = "2026-10-07";
// git reads a bare date as that day at the current time of day, so start at midnight
const SINCE_ARG = `${SINCE} 00:00:00`;
const REPO = "https://github.com/DigitechMiner/medfaster-website/commit/";
const START = "<!-- change-history:start -->";
const END = "<!-- change-history:end -->";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

// What kind of change a file is
function typeOf(path) {
  if (/^docs\/|README/.test(path)) return "Docs";
  if (/^(cms\/|lib\/cms\/|components\/admin\/|app\/\(payload\)\/)/.test(path)) return "Admin / CMS";
  if (/^content\/|^lib\/constants\.ts$/.test(path)) return "Content";
  if (/^(components\/|app\/|public\/|styles\/)|\.css$/.test(path)) return "Design";
  if (/^(package(-lock)?\.json|next\.config|vercel|tsconfig|\.github\/|scripts\/|eslint)/.test(path)) return "Setup";
  return "Other";
}

const PAGE_NAMES = {
  "(home)": "Home", home: "Home", "medical-professionals": "Professionals", professionals: "Professionals",
  "medical-organizations": "Organizations", organizations: "Organizations", about: "About", "our-team": "Our Team",
  "keraeva-ai": "KeRaeva AI", investors: "Investors", careers: "Careers", blog: "Blog", "contact-us": "Contact",
  support: "Support", subscriptions: "Pricing", pricing: "Pricing", "privacy-policy": "Legal", "terms-conditions": "Legal",
};
// Which page a file belongs to (shared parts are "All pages")
function pageOf(path) {
  let m = path.match(/^app\/\(frontend\)\/([^/]+)/) || path.match(/^content\/pages\/([^/.]+)/);
  if (m) return PAGE_NAMES[m[1]] ?? null;
  if (/^content\/blog|^public\/images\/blog|blog-seed/.test(path)) return "Blog";
  if (/^components\/(global|layout)|^components\/ui\/|^content\/site/.test(path)) return "All pages";
  if (/^components\/section\//.test(path)) return "Shared sections";
  if (/^public\/images\/features|^public\/images\/hero|^public\/images\/ui/.test(path)) return "App screenshots";
  if (/^(cms|lib\/cms|components\/admin)/.test(path)) return "Admin panel";
  return null;
}

const log = git("log", `--since=${SINCE_ARG}`, "--no-merges", "--date=format:%d %b %Y", "--format=@@%H|%h|%ad|%s", "--name-only");
const rows = log.split("@@").filter(Boolean).map((block) => {
  const [head, ...files] = block.trim().split("\n").filter(Boolean);
  const [hash, short, date, subject] = head.split("|");
  const types = [...new Set(files.map(typeOf))].filter((t) => t !== "Other");
  const pages = [...new Set(files.map(pageOf).filter(Boolean))];
  return { hash, short, date, subject, types, pages, count: files.length };
});

const esc = (text) => text.replace(/\|/g, "\\|");
const table = [
  `${rows.length} changes since ${SINCE.split("-").reverse().join("/")}, newest first. Each commit link opens the exact change on GitHub; locally, \`git show <commit>\` shows the same.`,
  "",
  "| # | Date | Change | Type | Pages / areas | Files | Commit |",
  "| --- | --- | --- | --- | --- | --- | --- |",
  ...rows.map((r, i) => `| ${rows.length - i} | ${r.date} | ${esc(r.subject)} | ${r.types.join(", ") || "Other"} | ${r.pages.join(", ") || "—"} | ${r.count} | [\`${r.short}\`](${REPO}${r.hash}) |`),
].join("\n");

const doc = readFileSync(FILE, "utf8");
const before = doc.slice(0, doc.indexOf(START) + START.length);
const after = doc.slice(doc.indexOf(END));
writeFileSync(FILE, `${before}\n\n${table}\n\n${after}`);
console.log(`${FILE}: ${rows.length} changes listed`);
