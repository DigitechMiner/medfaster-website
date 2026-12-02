import { randomBytes } from "crypto";
import type { Payload } from "payload";
import { DECEMBER_POSTS, type Block } from "../../content/blog/december-posts";
import { coverId } from "./blog-seed";

// Copies the 30-article blog series (content/blog/december-posts.ts) into the
// admin panel as scheduled posts: published, each with a future date, so each
// one appears on the website at its time. Posts whose address already exists
// are left alone, and images are uploaded only once.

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

function list(items: string[], ordered: boolean): Node {
  return {
    ...BASE,
    type: "list",
    listType: ordered ? "number" : "bullet",
    tag: ordered ? "ol" : "ul",
    start: 1,
    children: items.map((item, index) => ({ ...BASE, type: "listitem", value: index + 1, children: inline(item) })),
  };
}

function toLexical(blocks: Block[], graphicId: number | string) {
  const children: Node[] = blocks.map((block) => {
    if ("h2" in block) return { ...BASE, type: "heading", tag: "h2", children: inline(block.h2) };
    if ("h3" in block) return { ...BASE, type: "heading", tag: "h3", children: inline(block.h3) };
    if ("ul" in block) return list(block.ul, false);
    if ("ol" in block) return list(block.ol, true);
    if ("quote" in block) return { ...BASE, type: "quote", children: inline(block.quote) };
    if ("graphic" in block) return { type: "upload", version: 3, format: "", id: randomBytes(12).toString("hex"), fields: {}, relationTo: "media", value: graphicId };
    return { ...BASE, type: "paragraph", textFormat: 0, textStyle: "", children: inline(block.p) };
  });
  return { root: { ...BASE, type: "root", children } };
}

export const SERIES_SLUGS = DECEMBER_POSTS.map((post) => post.slug);

export async function seedBlogSeries(payload: Payload) {
  const created: string[] = [];
  for (const post of DECEMBER_POSTS) {
    const { totalDocs } = await payload.count({ collection: "posts", where: { slug: { equals: post.slug } }, overrideAccess: true });
    if (totalDocs > 0) continue;
    const coverImage = await coverId(payload, `/images/blog/${post.slug}.webp`, post.cover.line);
    const graphic = await coverId(payload, `/images/blog/${post.slug}-infographic.webp`, post.graphicAlt);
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
        featured: false,
        content: toLexical(post.body, graphic) as never,
        _status: "published",
      },
    });
    created.push(post.slug);
  }
  return created;
}
