import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { headingIds, nodeText } from "@/lib/blog/article";
import type { BlogArticle } from "@/lib/cms/content";

// The article text, with an id on every heading so "On this page" can link to it
export function ArticleBody({ content }: { content: BlogArticle["content"] }) {
  const nextId = headingIds();
  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    // Images (e.g. infographics) open full size in a new tab
    upload: ({ node }) => {
      const value = node.value as { url?: string | null; alt?: string | null; width?: number | null; height?: number | null } | number | string;
      if (!value || typeof value !== "object" || !value.url) return null;
      return (
        <a href={value.url} target="_blank" rel="noopener noreferrer" className="kr-article__figure" aria-label={`${value.alt || "Image"} (opens full size)`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value.url} alt={value.alt ?? ""} width={value.width ?? undefined} height={value.height ?? undefined} loading="lazy" decoding="async" />
        </a>
      );
    },
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag;
      return <Tag id={nextId(nodeText(node as never).trim())}>{nodesToJSX({ nodes: node.children })}</Tag>;
    },
  });
  return <RichText data={content} converters={converters} className="kr-article" />;
}
