import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { headingIds, nodeText } from "@/lib/blog/article";
import type { BlogArticle } from "@/lib/cms/content";

// The article text, with an id on every heading so "On this page" can link to it
export function ArticleBody({ content }: { content: BlogArticle["content"] }) {
  const nextId = headingIds();
  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag;
      return <Tag id={nextId(nodeText(node as never).trim())}>{nodesToJSX({ nodes: node.children })}</Tag>;
    },
  });
  return <RichText data={content} converters={converters} className="kr-article" />;
}
