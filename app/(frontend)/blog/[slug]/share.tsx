"use client";

import { useState } from "react";
import { ArrowRight, Check, Facebook, Link2, Linkedin } from "lucide-react";
import { CtaButton, type Cta } from "@/components/ui/cta-button";

// Share buttons under an article: LinkedIn, Facebook and copy link
export function ShareArticle({ url, title, labels }: { url: string; title: string; labels: { share: string; copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);
  const button =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9EAEB] text-[#535862] transition-colors hover:border-[#F3651B] hover:text-[#F3651B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50";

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
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-[#252B37]">{labels.share}</span>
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

// Buttons in the orange panel after an article (links or pop-ups set in Pages → Blog)
export function ArticleCtaButtons({ primary, secondary }: { primary: Cta; secondary: Cta }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <CtaButton cta={primary} variant="inverse" size="lg" rightIcon={ArrowRight} className="my-0 justify-center" />
      <CtaButton cta={secondary} variant="inverse" size="lg" className="my-0 justify-center bg-transparent text-white border border-white shadow-none hover:bg-white/10" />
    </div>
  );
}
