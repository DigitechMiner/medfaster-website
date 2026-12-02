import Link from "next/link";
import { ArrowDown, CalendarDays, ChevronRight, Layers, Newspaper } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { AccentText } from "@/components/ui/accent-text";
import type { BLOG_DEFAULTS } from "@/content/pages/blog";

type HeaderContent = (typeof BLOG_DEFAULTS)["pageHeader"];

// The Blog page title area, inside the header card: title and intro on the left,
// an orange "Explore by topic" panel on the right (large screens) that filters the articles below
export function BlogHeader({
  content,
  articleCount,
  topics,
  updated,
  onTopic,
}: {
  content: HeaderContent;
  articleCount: number;
  topics: string[];
  updated?: string;
  onTopic: (topic: string) => void;
}) {
  const stats = [
    { icon: Newspaper, label: content.articlesLabel.replace("{count}", String(articleCount)) },
    { icon: Layers, label: content.topicsCountLabel.replace("{count}", String(topics.length)) },
    ...(updated ? [{ icon: CalendarDays, label: content.updatedLabel.replace("{date}", updated) }] : []),
  ];
  const showPanel = articleCount > 0 && topics.length > 0;

  return (
    <Section className="pt-2 md:pt-4 lg:pt-6 xl:pt-8">
      <div className={showPanel ? "grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12" : ""}>
        <div className="flex flex-col justify-center">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm">
              <li>
                <Link href="/" className="text-[#535862] transition-colors hover:text-[#F3651B]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#A4A7AE]" />
              </li>
              <li aria-current="page" className="text-[#A4A7AE]">
                {content.breadcrumb}
              </li>
            </ol>
          </nav>

          {content.eyebrow && (
            <p className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#F3651B]/20 bg-[#FEF0E7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#C44408]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3651B]" aria-hidden="true" />
              {content.eyebrow}
            </p>
          )}

          <Heading as="h1" size="lg" weight="medium" className="mt-4 tracking-[-0.02em] text-[#252B37]">
            <AccentText text={content.title} />
          </Heading>

          {content.intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#535862] md:text-xl">{content.intro}</p>}

          {articleCount > 0 && (
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#F2F4F7] pt-6 text-sm font-medium text-[#414651]">
              {stats.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#F3651B]" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {showPanel && (
          <div
            className="relative hidden flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-[#F3651B] p-8 lg:flex"
            style={{
              backgroundImage: "url(/images/patterns/orange-pattern-1.webp)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundBlendMode: "overlay",
            }}
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-white/80">{content.topicsHeading}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <li key={topic}>
                    <button
                      type="button"
                      onClick={() => onTopic(topic)}
                      className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#C44408] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {topic}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onTopic("")}
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {content.browseLabel}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#F3651B] transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none">
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
