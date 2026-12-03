import { ArrowDown, CalendarDays, Layers, Newspaper } from "lucide-react";
import { PageTitle, PageTitlePanel } from "@/components/global/page-title";
import type { BLOG_DEFAULTS } from "@/content/pages/blog";

type HeaderContent = (typeof BLOG_DEFAULTS)["pageHeader"];

// The Blog page title area: the shared page title with article stats, and an orange
// "Explore by topic" panel (large screens) that filters the articles below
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

  const meta =
    articleCount > 0 ? (
      <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#F2F4F7] pt-6 text-sm font-medium text-[#414651]">
        {stats.map(({ icon: Icon, label }) => (
          <li key={label} className="inline-flex items-center gap-2">
            <Icon className="h-4 w-4 text-[#F3651B]" strokeWidth={1.75} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    ) : null;

  const aside =
    articleCount > 0 && topics.length > 0 ? (
      <PageTitlePanel>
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
      </PageTitlePanel>
    ) : undefined;

  return (
    <PageTitle
      title={content.title}
      crumbs={[{ label: "Home", href: "/" }, { label: content.breadcrumb }]}
      eyebrow={content.eyebrow}
      intro={content.intro}
      meta={meta}
      aside={aside}
    />
  );
}
