// Helpers for article pages (app/(frontend)/blog/[slug]): reading time and the
// "On this page" list built from the article's headings.

type LexicalNode = { type?: string; tag?: string; text?: unknown; children?: LexicalNode[]; root?: LexicalNode };

export function nodeText(node: LexicalNode | undefined): string {
  if (!node) return "";
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(nodeText).join("");
}

// About 220 words a minute
export function readingMinutes(content: unknown) {
  const text = nodeText((content as LexicalNode)?.root);
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "section"
  );
}

/** Gives each heading a unique id, in document order (same order the article renders in) */
export function headingIds() {
  const used = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
}

export type ArticleHeading = { id: string; text: string; level: 2 | 3 };

/** Every h2 and h3 in the article, with the ids the article gives them */
export function articleHeadings(content: unknown): ArticleHeading[] {
  const nextId = headingIds();
  const list: ArticleHeading[] = [];
  const walk = (node: LexicalNode) => {
    if (node.type === "heading") {
      const text = nodeText(node).trim();
      const id = nextId(text);
      if (text && (node.tag === "h2" || node.tag === "h3")) list.push({ id, text, level: node.tag === "h2" ? 2 : 3 });
      return;
    }
    (node.children ?? []).forEach(walk);
  };
  const root = (content as LexicalNode)?.root;
  if (root) walk(root);
  return list;
}
