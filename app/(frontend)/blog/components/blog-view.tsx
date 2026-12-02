"use client";

import { useMemo, useState } from "react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { Newspaper, Search, X } from "lucide-react";
import Header from "@/components/global/header";
import Footer from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import type { BlogPost } from "../constants";
import { IconChip } from "@/components/ui/icon-chip";
import { BlogCard, FeaturedBlogCard } from "./blog-card";
import { BlogHeader } from "./blog-header";
import { AccentText } from "@/components/ui/accent-text";
import type { BLOG_DEFAULTS } from "@/content/pages/blog";

const PAGE_SIZE = 9;

export function BlogView({ posts: BLOG_POSTS, content }: { posts: BlogPost[]; content: typeof BLOG_DEFAULTS }) {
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

  // Topic buttons in the header filter the list and scroll down to it
  const browseTopic = (value: string) => {
    chooseTopic(value);
    setQuery("");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("all-posts")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <Screen>
      <Header>
        <BlogHeader content={content.pageHeader} articleCount={BLOG_POSTS.length} topics={topics.slice(0, 6)} updated={BLOG_POSTS[0]?.date} onTopic={browseTopic} />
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

      {/* Footer */}
      </>
      )}
      <Footer />
    </Screen>
  );
}
