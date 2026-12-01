"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronDown, Facebook, Link2, Linkedin } from "lucide-react";
import { CtaButton, type Cta } from "@/components/ui/cta-button";
import type { ArticleHeading } from "@/lib/blog/article";

// Interactive parts of an article page: share buttons, reading progress,
// "On this page" and the call-to-action buttons.

type ShareLabels = { share: string; copy: string; copied: string };

export function ShareArticle({ url, title, labels, vertical = false }: { url: string; title: string; labels: ShareLabels; vertical?: boolean }) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);
  const button =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9EAEB] bg-white text-[#535862] transition-colors hover:border-[#F3651B] hover:text-[#F3651B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: nothing to do
    }
  };

  return (
    <div className={vertical ? "flex flex-col items-center gap-3" : "flex items-center gap-3"}>
      <span className={vertical ? "text-[11px] font-semibold uppercase tracking-[0.08em] text-[#717680] [writing-mode:vertical-rl] rotate-180 mb-1" : "text-sm font-medium text-[#252B37]"}>{labels.share}</span>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`} target="_blank" rel="noopener noreferrer" className={button} aria-label={`${labels.share} on LinkedIn`}>
        <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} target="_blank" rel="noopener noreferrer" className={button} aria-label={`${labels.share} on Facebook`}>
        <Facebook className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </a>
      <button type="button" onClick={copy} className={button} aria-label={copied ? labels.copied : labels.copy} title={title}>
        {copied ? <Check className="h-4 w-4 text-[#17B26A]" aria-hidden="true" /> : <Link2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? labels.copied : ""}</span>
    </div>
  );
}

// Thin orange bar at the top of the window showing how far through the article you are
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
      setProgress(total > 0 ? read / total : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent" aria-hidden="true">
      <div className="h-full origin-left bg-[#F3651B] transition-transform duration-150 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

// The heading currently being read (the last one that has scrolled past the top third)
function useActiveHeading(headings: ArticleHeading[]) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  useEffect(() => {
    if (headings.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = headings[0].id;
      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.3) current = heading.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);
  return active;
}

function TocLinks({ headings, active, onPick }: { headings: ArticleHeading[]; active: string; onPick?: () => void }) {
  return (
    <ol className="space-y-1 border-l border-[#E9EAEB]">
      {headings.map((heading) => {
        const isActive = heading.id === active;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={onPick}
              aria-current={isActive ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1.5 text-sm leading-snug transition-colors ${heading.level === 3 ? "pl-7" : "pl-4"} ${
                isActive ? "border-[#F3651B] font-medium text-[#252B37]" : "border-transparent text-[#717680] hover:text-[#252B37]"
              }`}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

// "On this page": a sticky list beside the article on wide screens
export function TableOfContents({ headings, label }: { headings: ArticleHeading[]; label: string }) {
  const active = useActiveHeading(headings);
  if (headings.length < 2) return null;
  return (
    <nav aria-label={label}>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#717680]">{label}</p>
      <TocLinks headings={headings} active={active} />
    </nav>
  );
}

// "On this page": a fold-out box above the article on phones and tablets
export function MobileTableOfContents({ headings, label }: { headings: ArticleHeading[]; label: string }) {
  const [open, setOpen] = useState(false);
  const active = useActiveHeading(headings);
  if (headings.length < 2) return null;
  return (
    <nav aria-label={label} className="rounded-2xl border border-[#E9EAEB] bg-[#F9FAFB]">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[#252B37]">
        {label}
        <ChevronDown className={`h-4 w-4 text-[#717680] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="px-5 pb-4">
          <TocLinks headings={headings} active={active} onPick={() => setOpen(false)} />
        </div>
      )}
    </nav>
  );
}

// Buttons in the orange panel after an article (links or pop-ups set in Pages → Blog)
export function ArticleCtaButtons({ primary, secondary }: { primary: Cta; secondary: Cta }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <CtaButton cta={primary} variant="inverse" size="lg" rightIcon={ArrowRight} className="my-0 justify-center" />
      <CtaButton cta={secondary} variant="inverse" size="lg" className="my-0 justify-center bg-transparent text-white border border-white shadow-none hover:bg-white/10" />
    </div>
  );
}
