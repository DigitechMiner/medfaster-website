import { readFile } from "fs/promises";
import path from "path";
import type { Payload } from "payload";
import { LAUNCH_POSTS, type ArticleBlock } from "../../content/blog/launch-posts";

// Copies the launch blog articles into the admin panel (Content → Blog Posts)
// as published posts. Safe to run more than once: posts whose address (slug)
// already exists are left alone, and cover images are uploaded only once.

type Node = Record<string, unknown>;

const BASE = { direction: "ltr", format: "", indent: 0, version: 1 };

// "**bold** text" → Lexical text nodes
function inline(text: string): Node[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => {
      const bold = part.startsWith("**") && part.endsWith("**");
      return { type: "text", text: bold ? part.slice(2, -2) : part, format: bold ? 1 : 0, detail: 0, mode: "normal", style: "", version: 1 };
    });
}

/** Simple article blocks → the rich text format the admin editor saves */
export function toLexical(blocks: ArticleBlock[]) {
  const children: Node[] = blocks.map((block) => {
    if ("h2" in block) return { ...BASE, type: "heading", tag: "h2", children: inline(block.h2) };
    if ("ul" in block)
      return {
        ...BASE,
        type: "list",
        listType: "bullet",
        tag: "ul",
        start: 1,
        children: block.ul.map((item, index) => ({ ...BASE, type: "listitem", value: index + 1, children: inline(item) })),
      };
    return { ...BASE, type: "paragraph", textFormat: 0, textStyle: "", children: inline(block.p) };
  });
  return { root: { ...BASE, type: "root", children } };
}

export async function loadImage(publicPath: string): Promise<Buffer> {
  try {
    return await readFile(path.resolve("public" + publicPath));
  } catch {
    // On Vercel the files are served by the site, not on disk
    const origins = [process.env.NEXT_PUBLIC_SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`, process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`, "https://keraeva.com"].filter(Boolean) as string[];
    for (const origin of origins) {
      try {
        const response = await fetch(new URL(publicPath, origin));
        if (response.ok) return Buffer.from(await response.arrayBuffer());
      } catch {
        // try the next address
      }
    }
    throw new Error(`Cover image not found: ${publicPath}`);
  }
}

export async function coverId(payload: Payload, publicPath: string, alt: string) {
  const name = path.basename(publicPath);
  const base = name.replace(/\.\w+$/, "");
  const found = await payload.find({ collection: "media", where: { filename: { like: base } }, limit: 20, depth: 0, overrideAccess: true });
  const existing = found.docs.find((doc) => doc.filename && new RegExp(`^${base}(-\\d+)?\\.\\w+$`, "i").test(doc.filename));
  if (existing) return existing.id;
  const data = await loadImage(publicPath);
  const doc = await payload.create({ collection: "media", data: { alt }, file: { data, name, size: data.length, mimetype: "image/webp" }, overrideAccess: true });
  return doc.id;
}

export async function seedLaunchPosts(payload: Payload) {
  const created: string[] = [];
  for (const post of LAUNCH_POSTS) {
    const { totalDocs } = await payload.count({ collection: "posts", where: { slug: { equals: post.slug } }, overrideAccess: true });
    if (totalDocs > 0) continue;
    const coverImage = await coverId(payload, post.cover.path, post.cover.alt);
    await payload.create({
      collection: "posts",
      overrideAccess: true,
      draft: false,
      data: {
        title: post.title,
        slug: post.slug,
        author: "KeRaeva Team",
        publishedDate: post.publishedDate,
        excerpt: post.excerpt,
        coverImage,
        tags: post.tags.map((text) => ({ text })),
        featured: Boolean(post.featured),
        content: toLexical(post.body) as never,
        _status: "published",
      },
    });
    created.push(post.slug);
  }
  return created;
}

// New app screenshots (9 December 2026): the "agency, job board or workforce platform"
// post's cover showed the old app with placeholder data. Swap it for the new cover, only
// while the post still uses the original cover, so a cover chosen in the admin is kept.
export async function updateOldAppScreenshotCovers(payload: Payload): Promise<string[]> {
  const done: string[] = [];
  const swaps = [
    {
      slug: "staffing-agency-job-board-or-workforce-platform",
      oldFile: /^choosing-a-workforce-platform(-\d+)?\.\w+$/i,
    },
  ];
  for (const swap of swaps) {
    const post = LAUNCH_POSTS.find((item) => item.slug === swap.slug);
    if (!post) continue;
    const result = await payload.find({ collection: "posts", where: { slug: { equals: swap.slug } }, depth: 1, limit: 1, overrideAccess: true });
    const doc = result.docs[0];
    const cover = doc?.coverImage;
    const filename = cover && typeof cover === "object" ? cover.filename : null;
    if (!doc || !filename || !swap.oldFile.test(filename)) continue;
    const coverImage = await coverId(payload, post.cover.path, post.cover.alt);
    await payload.update({ collection: "posts", id: doc.id, data: { coverImage }, depth: 0, overrideAccess: true });
    done.push(swap.slug);
  }
  return done;
}

// iOS launch (9 December 2026): the launch post said iOS was coming soon. Swap that
// sentence in the live post's text, only where it still reads as originally written.
const IOS_SENTENCE: [from: string, to: string] = [
  "The KeRaeva app is live on Android through Google Play, with iOS coming soon.",
  "The KeRaeva app is live on Android through Google Play and on iPhone through the App Store.",
];

export async function updateIosLaunchPostText(payload: Payload): Promise<string[]> {
  const slug = "what-healthcare-professionals-want-from-a-job-app";
  const result = await payload.find({ collection: "posts", where: { slug: { equals: slug } }, depth: 0, limit: 1, overrideAccess: true });
  const doc = result.docs[0];
  if (!doc?.content) return [];
  let changed = false;
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== "object") return node;
    const copy: Record<string, unknown> = { ...(node as Record<string, unknown>) };
    if (copy.type === "text" && typeof copy.text === "string" && copy.text.includes(IOS_SENTENCE[0])) {
      copy.text = copy.text.replace(IOS_SENTENCE[0], IOS_SENTENCE[1]);
      changed = true;
    }
    for (const key of Object.keys(copy)) if (key !== "text") copy[key] = walk(copy[key]);
    return copy;
  };
  const content = walk(doc.content);
  if (!changed) return [];
  await payload.update({ collection: "posts", id: doc.id, data: { content: content as never }, depth: 0, overrideAccess: true });
  return [slug];
}
