import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { JsonLd } from "@/components/global/json-ld";
import { breadcrumbList } from "@/lib/seo/structured-data";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import Image from "@/components/ui/image";
import { AccentText } from "@/components/ui/accent-text";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { getBlogPost, getBlogPosts, getPageContent } from "@/lib/cms/content";
import { BlogCard } from "../components/blog-card";
import { articleHeadings, readingMinutes } from "@/lib/blog/article";
import { ArticleBody } from "./article-body";
import { ArticleCtaButtons, MobileTableOfContents, ReadingProgress, ShareArticle, TableOfContents } from "./share";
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
  // JPEG copy of the cover at a crawlable address (see share-image.jpg/route.ts)
  const shareImage = post.image ? { url: `/blog/${post.slug}/share-image.jpg`, width: 1200, height: 630, alt: post.imageAlt || post.title } : null;
  return {
    // A short SEO title (Blog Posts → SEO title) keeps Google from cutting it off
    title: post.seoTitle ? `${post.seoTitle} | KeRaeva` : `${post.title} | KeRaeva`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      ...(shareImage ? { images: [shareImage] } : {}),
    },
    ...(shareImage ? { twitter: { card: "summary_large_image", images: [shareImage] } } : {}),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, posts, page] = await Promise.all([getBlogPost(slug), getBlogPosts(), getPageContent("blog")]);
  if (!post) notFound();

  const text = page.article;
  const minutes = readingMinutes(post.content);
  const headings = articleHeadings(post.content);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const shareLabels = { share: text.shareLabel, copy: text.copyLinkLabel, copied: text.copiedLabel };
  const readingTime = text.readingTimeLabel.replace("{minutes}", String(minutes));
  // Posts are newest first: the one before is newer, the one after is older
  const index = posts.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index >= 0 ? posts[index + 1] ?? null : null;
  const more = posts.filter((item) => item.slug !== post.slug && item.slug !== newer?.slug && item.slug !== older?.slug).slice(0, 3);
  const keepReading = more.length > 0 ? more : posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <Screen>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedDate,
          ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
          // A named writer is a person; "KeRaeva Team" stays the organization
          author: /keraeva/i.test(post.author)
            ? { "@type": "Organization", name: post.author, url: SITE_URL }
            : {
                "@type": "Person",
                name: post.author,
                ...(post.authorTitle ? { jobTitle: post.authorTitle } : {}),
                ...(post.authorBio ? { description: post.authorBio } : {}),
                ...(post.authorProfileUrl ? { url: post.authorProfileUrl, sameAs: [post.authorProfileUrl] } : {}),
                worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
              },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          mainEntityOfPage: url,
          ...(post.image ? { image: post.image } : {}),
        }}
      />
      <JsonLd data={breadcrumbList([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
      <ReadingProgress targetId="article-body" />

      <Header>
        <Section className="pt-2 md:pt-4 lg:pt-6 xl:pt-8">
          <div className="mx-auto max-w-3xl text-center">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-[#717680]">
              <Link href="/" className="hover:text-[#F3651B] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/blog" className="hover:text-[#F3651B] transition-colors">
                {page.pageHeader.breadcrumb}
              </Link>
            </nav>

            <p className="mt-6 text-xs md:text-sm font-semibold uppercase tracking-[0.12em] text-[#C44408]">
              {post.tags[0] ? `${post.tags[0]} · ` : ""}
              {readingTime}
            </p>

            <Heading as="h1" size="md" className="mt-4 text-[#252B37] text-balance tracking-[-0.02em]">
              {post.title}
            </Heading>

            {post.excerpt && <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl leading-relaxed text-[#535862] text-pretty">{post.excerpt}</p>}

            <div className="mt-8 flex items-center justify-center gap-3">
              <InitialsAvatar name={post.author} size="sm" />
              <div className="text-left text-sm leading-snug">
                <p className="font-semibold text-[#252B37]">{post.author}</p>
                <p className="text-[#717680]">
                  <time dateTime={post.publishedDate}>{post.date}</time>
                </p>
              </div>
            </div>
          </div>
        </Section>
      </Header>

      <Section>
        <article>
          {post.image && (
            <div className="relative mx-auto max-w-6xl aspect-[1200/630] overflow-hidden rounded-2xl lg:rounded-3xl bg-[#F9FAFB]">
              <Image src={post.image} alt={post.imageAlt ?? ""} fill priority sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
            </div>
          )}

          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-10 md:mt-14 lg:grid-cols-[48px_minmax(0,1fr)_220px] xl:grid-cols-[48px_minmax(0,1fr)_240px] xl:gap-14">
            {/* Share, beside the article on wide screens */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <ShareArticle url={url} title={post.title} labels={shareLabels} vertical />
              </div>
            </aside>

            <div id="article-body" className="mx-auto w-full max-w-[42rem] min-w-0">
              <div className="mb-8 lg:hidden">
                <MobileTableOfContents headings={headings} label={text.onThisPageLabel} />
              </div>

              <ArticleBody content={post.content} />

              {post.tags.length > 0 && (
                <div className="mt-12 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-sm font-medium text-[#252B37]">{text.topicsLabel}</span>
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#E9EAEB] px-3 py-1 text-sm text-[#535862]">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {text.disclaimer?.trim() && (
                <p className="mt-10 border-l-2 border-[#E9EAEB] pl-4 text-sm italic leading-relaxed text-[#717680]">{text.disclaimer}</p>
              )}

              {/* About the author */}
              <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#E9EAEB] bg-[#F9FAFB] p-6 sm:flex-row sm:items-start">
                <InitialsAvatar name={post.author} size="lg" />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#717680]">{text.aboutAuthorLabel}</p>
                  <p className="text-lg font-semibold text-[#252B37]">{post.author}</p>
                  {post.authorTitle && <p className="text-sm text-[#717680]">{post.authorTitle}</p>}
                  {(post.authorBio || text.authorBio) && <p className="text-[15px] leading-relaxed text-[#535862]">{post.authorBio || text.authorBio}</p>}
                </div>
              </div>

              <div className="mt-8 flex flex-col-reverse gap-6 border-t border-[#E9EAEB] pt-8 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/blog" className="inline-flex items-center gap-2 font-medium text-[#C44408] hover:text-[#F3651B] transition-colors">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {text.backLabel}
                </Link>
                <div className="lg:hidden">
                  <ShareArticle url={url} title={post.title} labels={shareLabels} />
                </div>
              </div>

              {(older || newer) && (
                <nav aria-label="More articles" className="mt-8 grid gap-4 sm:grid-cols-2">
                  {older ? (
                    <Link href={`/blog/${older.slug}`} className="group rounded-2xl border border-[#E9EAEB] p-5 transition-colors hover:border-[#F3651B]">
                      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#717680]">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        {text.previousLabel}
                      </span>
                      <span className="mt-2 block font-semibold leading-snug text-[#252B37] group-hover:text-[#C44408] transition-colors">{older.title}</span>
                    </Link>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                  {newer && (
                    <Link href={`/blog/${newer.slug}`} className="group rounded-2xl border border-[#E9EAEB] p-5 text-right transition-colors hover:border-[#F3651B]">
                      <span className="flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#717680]">
                        {text.nextLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="mt-2 block font-semibold leading-snug text-[#252B37] group-hover:text-[#C44408] transition-colors">{newer.title}</span>
                    </Link>
                  )}
                </nav>
              )}
            </div>

            {/* On this page, beside the article on wide screens */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
                <TableOfContents headings={headings} label={text.onThisPageLabel} />
              </div>
            </aside>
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

      {keepReading.length > 0 && (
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
            {keepReading.map((item) => (
              <BlogCard key={item.slug} post={item} readingLabel={text.readingTimeLabel} />
            ))}
          </div>
        </Section>
      )}

      <Footer />
    </Screen>
  );
}
