// Shapes for the scheduled blog series (content/blog/december-posts*.ts)

export type Block = { h2: string } | { h3: string } | { p: string } | { ul: string[] } | { ol: string[] } | { quote: string } | { graphic: true };

export type Graphic =
  | { kind: "steps"; title: string; steps: { icon: string; title: string; text: string }[] }
  | { kind: "cards"; title: string; cards: { icon: string; title: string; text: string }[] }
  | { kind: "checklist"; title: string; items: string[] }
  // values: "yes" | "partly" | "no" or short text
  | { kind: "compare"; title: string; columns: string[]; rows: { label: string; values: string[] }[]; highlight?: number };

export type SeriesPost = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  // Cover: small label, short headline (2–3 lines) and a lucide icon name
  cover: { eyebrow: string; line: string; icon: string };
  graphic: Graphic;
  // Describes the infographic for screen readers
  graphicAlt: string;
  body: Block[];
};
