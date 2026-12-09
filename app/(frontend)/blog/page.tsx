import type { Metadata } from "next";
import { getBlogPosts, getPageContent } from "@/lib/cms/content";
import { stripAccents } from "@/components/ui/accent-text";
import { BlogView } from "./components/blog-view";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/seo/site";
import { absoluteUrl } from "@/content/site";

// Refresh every 5 minutes so scheduled posts appear on time
export const revalidate = 300;


// Text comes from the admin panel (Pages → Blog); articles from Content → Blog Posts
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("blog");
  return { title: stripAccents(seo.title), description: seo.description };
}

export default async function BlogPage() {
  const [content, posts] = await Promise.all([getPageContent("blog"), getBlogPosts()]);
  const blog = {
    "@type": "Blog",
    name: "KeRaeva Blog",
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedDate,
      ...(post.image ? { image: absoluteUrl(post.image, SITE_URL) } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={pageGraph({ type: "CollectionPage", title: stripAccents(content.seo.title), description: content.seo.description, path: "/blog", crumb: "Blog", mainEntity: blog })} />
      <BlogView posts={posts} content={content} />
    </>
  );
}
