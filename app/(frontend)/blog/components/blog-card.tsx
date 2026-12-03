import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "@/components/ui/image";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { type BlogPost } from "../constants";

// Article cards for the Blog page and "Keep Reading" under each article

function readingTime(post: BlogPost, label = "{minutes} min read") {
  return post.minutes ? label.replace("{minutes}", String(post.minutes)) : null;
}

function Meta({ post, readingLabel }: { post: BlogPost; readingLabel?: string }) {
  const minutes = readingTime(post, readingLabel);
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.08em]">
      {post.tags[0] && <span className="text-[#C44408]">{post.tags[0]}</span>}
      {post.tags[0] && minutes && <span className="text-[#D5D7DA]" aria-hidden="true">•</span>}
      {minutes && <span className="text-[#717680]">{minutes}</span>}
    </p>
  );
}

function Byline({ post }: { post: BlogPost }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <InitialsAvatar name={post.author} size="sm" className="shrink-0" />
      <div className="min-w-0 text-sm leading-snug">
        <p className="truncate font-semibold text-[#252B37]">{post.author}</p>
        <p className="text-[#717680]">
          <time dateTime={post.publishedDate}>{post.date}</time>
        </p>
      </div>
    </div>
  );
}

export function BlogCard({ post, readingLabel }: { post: BlogPost; readingLabel?: string }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9EAEB] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#F3651B]/40 hover:shadow-[0_16px_40px_rgba(37,43,55,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[1200/630] overflow-hidden bg-[#F9FAFB]">
        {post.image && (
          <Image
            src={post.image}
            alt={post.imageAlt ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <Meta post={post} readingLabel={readingLabel} />
        <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug tracking-[-0.01em] text-[#252B37] transition-colors group-hover:text-[#C44408] md:text-xl">
          {post.title}
        </h3>
        <p className="mb-5 mt-2 line-clamp-3 text-[15px] leading-relaxed text-[#535862]">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F2F4F7] pt-5">
          <Byline post={post} />
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E9EAEB] text-[#535862] transition-colors group-hover:border-[#F3651B] group-hover:bg-[#F3651B] group-hover:text-white" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

// The large card at the top of the Blog page
export function FeaturedBlogCard({ post, label, readLabel, readingLabel }: { post: BlogPost; label: string; readLabel: string; readingLabel?: string }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-[#E9EAEB] bg-white transition duration-300 hover:border-[#F3651B]/40 hover:shadow-[0_20px_48px_rgba(37,43,55,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] motion-reduce:transition-none"
    >
      <div className="relative aspect-[1200/630] overflow-hidden bg-[#F9FAFB] lg:aspect-auto lg:min-h-[400px]">
        {post.image && (
          <Image
            src={post.image}
            alt={post.imageAlt ?? ""}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>
      <div className="flex flex-col justify-center gap-5 p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#F3651B] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-white">{label}</span>
          <Meta post={post} readingLabel={readingLabel} />
        </div>
        <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#252B37] text-balance transition-colors group-hover:text-[#C44408] md:text-3xl lg:text-[2.125rem]">
          {post.title}
        </h2>
        <p className="line-clamp-3 text-base leading-relaxed text-[#535862] md:text-lg">{post.excerpt}</p>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <Byline post={post} />
          <span className="inline-flex items-center gap-2 font-semibold text-[#C44408] transition-colors group-hover:text-[#F3651B]">
            {readLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
