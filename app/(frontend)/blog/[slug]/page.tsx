import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { JsonLd } from "@/components/global/json-ld";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import Image from "@/components/ui/image";
import { AccentText } from "@/components/ui/accent-text";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { getBlogPost, getBlogPosts, getPageContent } from "@/lib/cms/content";
import { BlogCard } from "../components/blog-card";
import { ArticleCtaButtons, ShareArticle } from "./share";
import { BASE_OPEN_GRAPH, SITE_NAME, SITE_URL } from "@/lib/seo/site";

// Articles written in the admin panel (Content → Blog Posts).
// Published posts are generated at build time; new ones render on first visit
// and refresh whenever a post is saved.
export const dynamicParams = true;
// Refresh every 5 minutes so scheduled posts appear on time
export const revalidate = 300;


type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Blog | KeRaeva`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      ...(post.image ? { images: [{ url: post.image }] } : {}),
    },
  };
}

// About 220 words a minute, counted from the article's text
function readingMinutes(content: unknown) {
  let words = 0;
  const walk = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    const { text, children, root } = node as { text?: unknown; children?: unknown[]; root?: unknown };
    if (typeof text === "string") words += text.split(/\s+/).filter(Boolean).length;
    if (root) walk(root);
    if (Array.isArray(children)) children.forEach(walk);
  };
  walk(content);
  return Math.max(1, Math.round(words / 220));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, posts, page] = await Promise.all([getBlogPost(slug), getBlogPosts(), getPageContent("blog")]);
  if (!post) notFound();

  const text = page.article;
  const minutes = readingMinutes(post.content);
  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const url = `${SITE_URL}/blog/${post.slug}`;

  return (
    <Screen>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedDate,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          mainEntityOfPage: url,
          ...(post.image ? { image: post.image } : {}),
        }}
      />
      <Header>
        <Section className="pt-2 md:pt-4 lg:pt-6 xl:pt-8">
          <div className="max-w-4xl space-y-5 md:space-y-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm md:text-base">
              <Link href="/" className="text-[#252B37] hover:text-[#F3651B] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-[#717680]" aria-hidden="true" />
              <Link href="/blog" className="text-[#252B37] hover:text-[#F3651B] transition-colors">
                {page.pageHeader.breadcrumb}
              </Link>
              <ChevronRight className="w-4 h-4 text-[#717680]" aria-hidden="true" />
              <span className="text-[#717680]" aria-current="page">
                Article
              </span>
            </nav>

            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Topics">
                {post.tags.map((tag) => (
                  <li key={tag} className="text-xs md:text-sm text-[#C44408] bg-[#FEF0E7] rounded-full px-3 py-1 font-medium">
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <Heading as="h1" size="md" className="text-[#252B37] text-balance">
              {post.title}
            </Heading>

            {post.excerpt && <p className="text-lg md:text-xl leading-relaxed text-[#535862] max-w-3xl">{post.excerpt}</p>}

            <div className="flex items-center gap-3">
              <InitialsAvatar name={post.author} size="sm" />
              <div className="text-sm leading-snug">
                <p className="font-semibold text-[#252B37]">{post.author}</p>
                <p className="text-[#717680]">
                  <time dateTime={post.publishedDate}>{post.date}</time>
                  <span aria-hidden="true"> · </span>
                  {text.readingTimeLabel.replace("{minutes}", String(minutes))}
                </p>
              </div>
            </div>
          </div>
        </Section>
      </Header>

      <Section>
        <article>
          {post.image && (
            <div className="relative mx-auto max-w-5xl aspect-[1200/630] overflow-hidden rounded-2xl lg:rounded-3xl bg-[#F9FAFB]">
              <Image src={post.image} alt="" fill priority sizes="(max-width: 1100px) 100vw, 1024px" className="object-cover" />
            </div>
          )}

          <div className="mx-auto mt-10 max-w-[46rem] md:mt-14">
            <RichText data={post.content} className="kr-article" />

            <div className="mt-12 flex flex-col-reverse gap-6 border-t border-[#E9EAEB] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/blog" className="inline-flex items-center gap-2 font-medium text-[#C44408] hover:text-[#F3651B] transition-colors">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {text.backLabel}
              </Link>
              <ShareArticle url={url} title={post.title} labels={{ share: text.shareLabel, copy: text.copyLinkLabel, copied: text.copiedLabel }} />
            </div>
          </div>
        </article>
      </Section>

      {text.cta.show && (
        <Section
          backgroundColor="bg-[#F3651B]"
          className="relative overflow-hidden"
          style={{
            backgroundImage: "url(/images/patterns/orange-pattern-2.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <Heading as="h2" size="md" className="text-white">
                <AccentText text={text.cta.heading} accentClassName="text-white underline decoration-white/60" />
              </Heading>
              <Paragraph size="lg" className="text-white/90">
                {text.cta.body}
              </Paragraph>
            </div>
            <ArticleCtaButtons primary={text.cta.primaryButton} secondary={text.cta.secondaryButton} />
          </div>
        </Section>
      )}

      {more.length > 0 && (
        <Section>
          <div className="mb-8 flex items-end justify-between gap-4">
            <Heading as="h2" size="md" className="text-[#252B37]">
              <AccentText text={text.moreHeading} />
            </Heading>
            <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 font-medium text-[#C44408] hover:text-[#F3651B] transition-colors">
              {text.backLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {more.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </Section>
      )}

      <Footer />
    </Screen>
  );
}
