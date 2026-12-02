"use client";

import { useMemo, useState, useRef } from "react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { CustomButton } from "@/components/ui/custom-button";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Newspaper, Search, X } from "lucide-react";
import Header from "@/components/global/header";
import Footer from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import type { BlogPost } from "../constants";
import { IconChip } from "@/components/ui/icon-chip";
import { BlogCard, FeaturedBlogCard } from "./blog-card";
import { PageTitle } from "@/components/global/page-title";
import { AccentText } from "@/components/ui/accent-text";
import type { BLOG_DEFAULTS } from "@/content/pages/blog";

const PAGE_SIZE = 9;

export function BlogView({ posts: BLOG_POSTS, content }: { posts: BlogPost[]; content: typeof BLOG_DEFAULTS }) {
  const [latestWritingsIndex, setLatestWritingsIndex] = useState(0);
  const latestWritingsContainerRef = useRef<HTMLDivElement>(null);
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const list = content.list;
  const readingLabel = content.article.readingTimeLabel;

  // The most common topics, for the filter chips
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of BLOG_POSTS) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8).map(([tag]) => tag);
  }, [BLOG_POSTS]);

  const filtering = Boolean(topic || query.trim());
  // Featured post leads the page (the newest featured one, else the newest post)
  const featured = filtering ? null : (BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0] ?? null);
  const matches = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return BLOG_POSTS.filter((post) => {
      if (topic && !post.tags.includes(topic)) return false;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [BLOG_POSTS, topic, query]);
  const gridPosts = matches.filter((post) => post.slug !== featured?.slug);
  const shown = gridPosts.slice(0, visible);

  const chooseTopic = (value: string) => {
    setTopic(value);
    setVisible(PAGE_SIZE);
  };

  // Latest Writings carousel - all cards in one row, move one at a time
  const handlePreviousCard = () => {
    if (latestWritingsIndex > 0) {
      const newIndex = latestWritingsIndex - 1;
      setLatestWritingsIndex(newIndex);
      scrollToCard(newIndex);
    }
  };

  const handleNextCard = () => {
    if (latestWritingsIndex < BLOG_POSTS.length - 1) {
      const newIndex = latestWritingsIndex + 1;
      setLatestWritingsIndex(newIndex);
      scrollToCard(newIndex);
    }
  };

  const scrollToCard = (index: number) => {
    if (latestWritingsContainerRef.current) {
      const container = latestWritingsContainerRef.current;
      const cardElement = container.children[index] as HTMLElement;
      if (cardElement) {
        // Scroll to align card to the left side of the container
        const scrollPosition = cardElement.offsetLeft;
        container.scrollTo({
          left: Math.max(0, scrollPosition),
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <Screen>
      <Header>
        <PageTitle title={content.pageHeader.title} crumbs={[{ label: "Home", href: "/" }, { label: content.pageHeader.breadcrumb }]} />
      </Header>
      {BLOG_POSTS.length === 0 ? (
        <Section className="text-center">
          <div className="max-w-xl mx-auto space-y-4 py-6">
            <IconChip icon={Newspaper} size="lg" className="mx-auto" />
            <Heading as="h2" size="sm" className="text-[#252B37]">
              <AccentText text={content.noArticles.heading} />
            </Heading>
            <Paragraph className="text-[#717680]">
              {content.noArticles.body}
            </Paragraph>
          </div>
        </Section>
      ) : (
      <>
      {/* All posts: featured article, topics and search, then the grid */}
      <Section id="all-posts" className="scroll-mt-24">
        <div className="space-y-10 md:space-y-12">
          {featured && <FeaturedBlogCard post={featured} label={list.featuredLabel} readLabel={list.readLabel} readingLabel={readingLabel} />}

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:px-0">
              <div className="flex gap-2" role="group" aria-label="Filter by topic">
                {["", ...topics].map((value) => {
                  const active = topic === value;
                  return (
                    <button
                      key={value || "all"}
                      type="button"
                      onClick={() => chooseTopic(value)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 ${active ? "border-[#F3651B] bg-[#F3651B] text-white" : "border-[#E9EAEB] bg-white text-[#414651] hover:border-[#F3651B] hover:text-[#C44408]"}`}
                    >
                      {value || list.allTopicsLabel}
                    </button>
                  );
                })}
              </div>
            </div>
            <label className="relative block w-full lg:w-72 lg:shrink-0">
              <span className="sr-only">{list.searchPlaceholder}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A4A7AE]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder={list.searchPlaceholder}
                className="h-11 w-full rounded-full border border-[#E9EAEB] bg-white pl-11 pr-10 text-sm text-[#252B37] placeholder:text-[#A4A7AE] focus:border-[#F3651B] focus:outline-none focus:ring-2 focus:ring-[#F3651B]/20 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#717680] hover:bg-[#F2F4F7]" aria-label="Clear search">
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          {gridPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D5D7DA] px-6 py-14 text-center">
              <Search className="mx-auto h-6 w-6 text-[#A4A7AE]" aria-hidden="true" />
              <p className="mt-3 text-[#535862]">{list.noResults}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
              {shown.map((post) => (
                <BlogCard key={post.id} post={post} readingLabel={readingLabel} />
              ))}
            </div>
          )}

          {gridPosts.length > 0 && (
            <div className="flex flex-col items-center gap-4">
              <p className="text-sm text-[#717680]" aria-live="polite">
                {list.showingLabel.replace("{shown}", String(shown.length)).replace("{total}", String(gridPosts.length))}
              </p>
              {shown.length < gridPosts.length && (
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E9EAEB] bg-white px-6 text-sm font-semibold text-[#252B37] transition-colors hover:border-[#F3651B] hover:text-[#C44408] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50"
                >
                  {list.loadMoreLabel}
                </button>
              )}
            </div>
          )}
        </div>
      </Section>

      {/* Latest Writings Section */}
      {content.latest.show && (
      <Section>
        <div className="flex justify-between items-start mb-8">
          <div>
            <Heading as="h2" size="sm" className="text-[#252B37] mb-3">
              <AccentText text={content.latest.heading} />
            </Heading>
            <Paragraph size="base" className="text-[#717680]">
              {content.latest.body}
            </Paragraph>
          </div>
          <CustomButton
            onClick={() => document.getElementById("all-posts")?.scrollIntoView({ behavior: "smooth" })}
          >
            {content.latest.buttonLabel}
          </CustomButton>
        </div>

        {/* Latest Posts - All cards in one row */}
        <div className="relative">
          <div
            ref={latestWritingsContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth"
            style={{ 
              scrollbarWidth: "none", 
              msOverflowStyle: "none"
            }}
          >
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="flex-shrink-0 w-[280px] md:w-[300px] lg:w-[320px]">
                <BlogCard post={post} readingLabel={readingLabel} />
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-3 mt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePreviousCard}
              disabled={latestWritingsIndex === 0}
              className="w-10 h-10 rounded-full border border-gray-300 text-[#717680] hover:border-[#F3651B] hover:text-[#F3651B] bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextCard}
              disabled={latestWritingsIndex === BLOG_POSTS.length - 1}
              className="w-10 h-10 rounded-full border border-gray-300 text-[#717680] hover:border-[#F3651B] hover:text-[#F3651B] bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Section>
      )}

      {/* Footer */}
      </>
      )}
      <Footer />
    </Screen>
  );
}
