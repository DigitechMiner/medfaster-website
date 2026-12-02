// Draws the cover and the infographic for each scheduled blog article
// (content/blog/december-posts.ts) into public/images/blog/.
//
//   npx tsx scripts/blog-graphics.mts            all posts
//   npx tsx scripts/blog-graphics.mts <slug>     one post
//
// Graphics are plain SVG (brand orange, Helvetica-style type, lucide icons)
// converted to WebP with sharp, so they can be redrawn whenever text changes.

import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import sharp from "sharp";
import { DECEMBER_POSTS, type Graphic } from "../content/blog/december-posts";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "public/images/blog");
const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";
const ORANGE = "#F3651B";
const ORANGE_TEXT = "#C44408";
const DARK = "#252B37";
const BODY = "#535862";
const MUTED = "#717680";
const LINE = "#E9EAEB";
const SOFT = "#FEF0E7";

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Rough text measuring for Helvetica: average glyph width as a share of the font size
function wrap(text: string, size: number, width: number, bold = false) {
  const per = size * (bold ? 0.5 : 0.48);
  const max = Math.max(4, Math.floor(width / per));
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function textBlock(lines: string[], x: number, y: number, size: number, opts: { weight?: number; fill?: string; lineHeight?: number; anchor?: string } = {}) {
  const lh = opts.lineHeight ?? size * 1.3;
  return lines
    .map((line, index) => `<text x="${x}" y="${y + index * lh}" font-family="${FONT}" font-size="${size}" font-weight="${opts.weight ?? 400}" fill="${opts.fill ?? DARK}" text-anchor="${opts.anchor ?? "start"}">${esc(line)}</text>`)
    .join("");
}

// A lucide icon as SVG, drawn in a 24x24 box scaled to `size`
const iconCache = new Map<string, string>();
async function icon(name: string, x: number, y: number, size: number, stroke: string, width = 1.75) {
  if (!iconCache.has(name)) {
    const file = require.resolve(`lucide-react/dist/esm/icons/${name}.js`);
    const source = await readFile(file, "utf8");
    const match = source.match(/const __iconNode = (\[[\s\S]*?\]);\n/);
    if (!match) throw new Error(`Icon not found: ${name}`);
    const nodes = Function(`return ${match[1]}`)() as [string, Record<string, string>][];
    iconCache.set(
      name,
      nodes
        .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([key]) => key !== "key").map(([key, value]) => `${key}="${value}"`).join(" ")}/>`)
        .join("")
    );
  }
  const scale = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${iconCache.get(name)}</g>`;
}

async function logo(x: number, y: number, height: number) {
  const svg = await readFile(path.join(ROOT, "public/images/company/white-logo.svg"), "utf8");
  return (await sharp(Buffer.from(svg), { density: 300 }).resize({ height }).png().toBuffer()).toString("base64").replace(/^/, `<image x="${x}" y="${y}" height="${height}" href="data:image/png;base64,`) + `"/>`;
}

// 1200x630 cover: orange pattern, short headline, icon in a white circle, logo
async function cover(post: (typeof DECEMBER_POSTS)[number]) {
  const pattern = await sharp(path.join(ROOT, "public/images/patterns/orange-pattern-2.webp")).resize(1200, 630, { fit: "cover" }).png().toBuffer();
  const lines = wrap(post.cover.line, 58, 620, true);
  const top = 300 - ((lines.length - 1) * 64) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${ORANGE}"/>
    <image href="data:image/png;base64,${pattern.toString("base64")}" width="1200" height="630" opacity="0.35" style="mix-blend-mode:multiply"/>
    <rect x="72" y="${top - 108}" rx="18" ry="18" width="${post.cover.eyebrow.length * 11.5 + 44}" height="36" fill="#ffffff" opacity="0.2"/>
    ${textBlock([post.cover.eyebrow.toUpperCase()], 94, top - 84, 17, { weight: 700, fill: "#ffffff" })}
    ${textBlock(lines, 72, top, 58, { weight: 700, fill: "#ffffff", lineHeight: 66 })}
    <circle cx="905" cy="315" r="215" fill="#ffffff" opacity="0.14"/>
    <circle cx="905" cy="315" r="170" fill="#FCF7F3"/>
    ${await icon(post.cover.icon, 905 - 80, 315 - 80, 160, ORANGE, 1.5)}
    ${await logo(72, 520, 40)}
  </svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(path.join(OUT, `${post.slug}.webp`));
}

// Infographics: sized for the article column (960 wide, drawn at 2x for sharp
// screens) with large type, so they stay readable when shown at ~680px
const W = 960;
const M = 56;
const CW = W - M * 2;

function frame(height: number, title: string, inner: string) {
  const titleLines = wrap(title, 36, CW, true);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}">
    <rect width="${W}" height="${height}" fill="#FFFAF6"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${ORANGE}"/>
    ${textBlock(titleLines, M, 88, 36, { weight: 700, lineHeight: 46 })}
    ${inner}
    <line x1="${M}" y1="${height - 64}" x2="${W - M}" y2="${height - 64}" stroke="${LINE}" stroke-width="2"/>
    ${textBlock(["KeRaeva"], M, height - 28, 22, { weight: 700, fill: ORANGE })}
    ${textBlock(["keraeva.com"], W - M, height - 28, 20, { fill: MUTED, anchor: "end" })}
  </svg>`;
}

function titleHeight(title: string) {
  return 88 + (wrap(title, 36, CW, true).length - 1) * 46;
}

// Steps as a vertical timeline: number, icon, title and text on each row
async function steps(graphic: Extract<Graphic, { kind: "steps" }>) {
  let y = titleHeight(graphic.title) + 44;
  const textX = M + 180;
  const textWidth = W - M - textX - 28;
  let inner = "";
  const rows: { y: number; h: number }[] = [];
  for (const step of graphic.steps) {
    const title = wrap(step.title, 27, textWidth, true);
    const body = wrap(step.text, 23, textWidth);
    const h = Math.max(112, 44 + title.length * 34 + body.length * 32);
    rows.push({ y, h });
    y += h + 16;
  }
  // Connecting line behind the numbers
  inner += `<line x1="${M + 44}" y1="${rows[0].y + rows[0].h / 2}" x2="${M + 44}" y2="${rows.at(-1)!.y + rows.at(-1)!.h / 2}" stroke="#F9C9AE" stroke-width="4"/>`;
  for (const [index, step] of graphic.steps.entries()) {
    const { y: top, h } = rows[index];
    const title = wrap(step.title, 27, textWidth, true);
    const body = wrap(step.text, 23, textWidth);
    const mid = top + h / 2;
    inner += `<rect x="${M + 88}" y="${top}" width="${CW - 88}" height="${h}" rx="20" fill="#ffffff" stroke="${LINE}" stroke-width="2"/>`;
    inner += `<circle cx="${M + 44}" cy="${mid}" r="26" fill="${ORANGE}"/>` + textBlock([String(index + 1)], M + 44, mid + 9, 26, { weight: 700, fill: "#ffffff", anchor: "middle" });
    inner += `<rect x="${M + 108}" y="${mid - 28}" width="56" height="56" rx="14" fill="${SOFT}"/>` + (await icon(step.icon, M + 120, mid - 16, 32, ORANGE));
    const blockHeight = title.length * 34 + body.length * 32 - 6;
    const ty = mid - blockHeight / 2 + 24;
    inner += textBlock(title, textX, ty, 27, { weight: 700, lineHeight: 34 });
    inner += textBlock(body, textX, ty + title.length * 34 + 2, 23, { fill: BODY, lineHeight: 32 });
  }
  return frame(y + 100, graphic.title, inner);
}

// Cards in two columns: icon, title and text
async function cards(graphic: Extract<Graphic, { kind: "cards" }>) {
  const cols = 2;
  const gap = 24;
  const width = (CW - gap) / cols;
  const start = titleHeight(graphic.title) + 44;
  const titles = graphic.cards.map((card) => wrap(card.title, 27, width - 56, true));
  const bodies = graphic.cards.map((card) => wrap(card.text, 23, width - 56));
  let inner = "";
  let y = start;
  for (let row = 0; row < Math.ceil(graphic.cards.length / cols); row++) {
    const items = [row * cols, row * cols + 1].filter((index) => index < graphic.cards.length);
    const h = Math.max(...items.map((index) => 112 + titles[index].length * 34 + bodies[index].length * 32));
    for (const [col, index] of items.entries()) {
      const x = M + col * (width + gap);
      inner += `<rect x="${x}" y="${y}" width="${width}" height="${h}" rx="20" fill="#ffffff" stroke="${LINE}" stroke-width="2"/>`;
      inner += `<rect x="${x + 28}" y="${y + 28}" width="56" height="56" rx="14" fill="${SOFT}"/>` + (await icon(graphic.cards[index].icon, x + 40, y + 40, 32, ORANGE));
      inner += textBlock(titles[index], x + 28, y + 124, 27, { weight: 700, lineHeight: 34 });
      inner += textBlock(bodies[index], x + 28, y + 124 + titles[index].length * 34 + 2, 23, { fill: BODY, lineHeight: 32 });
    }
    y += h + gap;
  }
  return frame(y + 76, graphic.title, inner);
}

async function checklist(graphic: Extract<Graphic, { kind: "checklist" }>) {
  const start = titleHeight(graphic.title) + 44;
  const gap = 20;
  const width = (CW - gap) / 2;
  let inner = "";
  let y = start;
  for (let row = 0; row < Math.ceil(graphic.items.length / 2); row++) {
    const items = [row * 2, row * 2 + 1].filter((index) => index < graphic.items.length);
    const lines = items.map((index) => wrap(graphic.items[index], 23, width - 92));
    const h = Math.max(...lines.map((l) => l.length * 31 + 40));
    for (const [col, index] of items.entries()) {
      const x = M + col * (width + gap);
      inner += `<rect x="${x}" y="${y}" width="${width}" height="${h}" rx="16" fill="#ffffff" stroke="${LINE}" stroke-width="2"/>`;
      inner += `<circle cx="${x + 38}" cy="${y + h / 2}" r="16" fill="${ORANGE}"/><path d="M${x + 30} ${y + h / 2} l6 6 l10 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      const l = lines[col];
      inner += textBlock(l, x + 72, y + h / 2 + 8 - ((l.length - 1) * 31) / 2, 23, { fill: DARK, lineHeight: 31 });
      void index;
    }
    y += h + 14;
  }
  return frame(y + 86, graphic.title, inner);
}

async function compare(graphic: Extract<Graphic, { kind: "compare" }>) {
  const start = titleHeight(graphic.title) + 44;
  const cols = graphic.columns.length;
  const labelWidth = cols >= 3 ? 236 : 300;
  const colWidth = (CW - labelWidth) / cols;
  const headLines = graphic.columns.map((column) => wrap(column, 21, colWidth - 20, true));
  const head = Math.max(76, ...headLines.map((l) => l.length * 26 + 40));
  const isMark = (value: string) => ["yes", "partly", "no"].includes(value);
  const rowHeights = graphic.rows.map((row) => Math.max(70, wrap(row.label, 21, labelWidth - 36, true).length * 27 + 34, ...row.values.map((value) => (isMark(value) ? 70 : wrap(value, 20, colWidth - 24).length * 26 + 36))));
  const tableHeight = head + rowHeights.reduce((a, b) => a + b, 0);
  const highlight = graphic.highlight ?? cols - 1;
  let inner = `<rect x="${M}" y="${start}" width="${CW}" height="${tableHeight}" rx="20" fill="#ffffff" stroke="${LINE}" stroke-width="2"/>`;
  inner += `<clipPath id="table"><rect x="${M}" y="${start}" width="${CW}" height="${tableHeight}" rx="20"/></clipPath>`;
  inner += `<rect x="${M + labelWidth + highlight * colWidth}" y="${start}" width="${colWidth}" height="${tableHeight}" fill="${SOFT}" clip-path="url(#table)"/>`;
  inner += `<rect x="${M}" y="${start}" width="${CW}" height="${tableHeight}" rx="20" fill="none" stroke="${LINE}" stroke-width="2"/>`;
  for (const [index, lines] of headLines.entries()) {
    inner += textBlock(lines, M + labelWidth + index * colWidth + colWidth / 2, start + head / 2 + 8 - ((lines.length - 1) * 26) / 2, 21, { weight: 700, fill: index === highlight ? ORANGE_TEXT : DARK, anchor: "middle", lineHeight: 26 });
  }
  let y = start + head;
  for (const [r, row] of graphic.rows.entries()) {
    const h = rowHeights[r];
    inner += `<line x1="${M}" y1="${y}" x2="${W - M}" y2="${y}" stroke="${LINE}" stroke-width="2"/>`;
    const label = wrap(row.label, 21, labelWidth - 36, true);
    inner += textBlock(label, M + 24, y + h / 2 + 8 - ((label.length - 1) * 27) / 2, 21, { weight: 700, lineHeight: 27 });
    for (const [c, value] of row.values.entries()) {
      const cx = M + labelWidth + c * colWidth + colWidth / 2;
      const cy = y + h / 2;
      if (value === "yes") inner += `<circle cx="${cx}" cy="${cy}" r="18" fill="#17B26A"/><path d="M${cx - 8} ${cy} l6 6 l10 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      else if (value === "partly") inner += `<circle cx="${cx}" cy="${cy}" r="18" fill="#F79009"/><path d="M${cx - 8} ${cy} l16 0" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;
      else if (value === "no") inner += `<circle cx="${cx}" cy="${cy}" r="18" fill="#D5D7DA"/><path d="M${cx - 7} ${cy - 7} l14 14 M${cx + 7} ${cy - 7} l-14 14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;
      else {
        const lines = wrap(value, 20, colWidth - 24);
        inner += textBlock(lines, cx, cy + 7 - ((lines.length - 1) * 26) / 2, 20, { fill: BODY, anchor: "middle", lineHeight: 26 });
      }
    }
    y += h;
  }
  if (graphic.rows.some((row) => row.values.some(isMark))) {
    const ly = y + 46;
    inner += `<circle cx="${M + 12}" cy="${ly - 7}" r="10" fill="#17B26A"/>` + textBlock(["Strong"], M + 32, ly, 20, { fill: MUTED });
    inner += `<circle cx="${M + 136}" cy="${ly - 7}" r="10" fill="#F79009"/>` + textBlock(["Partly / depends"], M + 156, ly, 20, { fill: MUTED });
    inner += `<circle cx="${M + 352}" cy="${ly - 7}" r="10" fill="#D5D7DA"/>` + textBlock(["Weak or not typical"], M + 372, ly, 20, { fill: MUTED });
    y += 60;
  }
  return frame(y + 104, graphic.title, inner);
}

async function infographic(post: (typeof DECEMBER_POSTS)[number]) {
  const g = post.graphic;
  const svg = g.kind === "steps" ? await steps(g) : g.kind === "cards" ? await cards(g) : g.kind === "checklist" ? await checklist(g) : await compare(g);
  await sharp(Buffer.from(svg), { density: 144 }).webp({ quality: 86 }).toFile(path.join(OUT, `${post.slug}-infographic.webp`));
}

await mkdir(OUT, { recursive: true });
const only = process.argv[2];
for (const post of DECEMBER_POSTS.filter((item) => !only || item.slug === only)) {
  await cover(post);
  await infographic(post);
  console.log("drew", post.slug);
}
