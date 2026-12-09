"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ResponsiveParagraph } from "@/components/ui/paragraph";
import { CtaButton } from "@/components/ui/cta-button";
import { IconChip } from "@/components/ui/icon-chip";
import { AccentText } from "@/components/ui/accent-text";
import { iconFor } from "@/lib/cms/icons";
import type { AboutContent } from "@/content/pages/about";

// A card's description is a statement, optionally followed by "- " lines that
// show as a checklist (editors write them the same way in Pages → About).
function splitDescription(text: string) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const isPoint = (line: string) => /^[-•]\s+/.test(line);
  return {
    statement: lines.filter((line) => !isPoint(line)).join(" "),
    points: lines.filter(isPoint).map((line) => line.replace(/^[-•]\s+/, "")),
  };
}

export function PurposeSection({ content }: { content: AboutContent["purpose"] }) {
  return (
    <Section>
      <div className="mb-10 lg:mb-12 max-w-5xl">
        <Heading as="h2" size="md" className="text-[#252B37] mb-4">
          <AccentText text={content.heading} />
        </Heading>
        <ResponsiveParagraph size="lg" className="text-[#717680] leading-relaxed">
          {content.body}
        </ResponsiveParagraph>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-10">
        {content.cards.map((card, index) => {
          const { statement, points } = splitDescription(card.description);
          const lead = index === 0;
          return (
            <div
              key={index}
              className={
                lead
                  ? "rounded-2xl border border-[#FCD3B0] bg-[#FFF6EF] p-6 md:p-8 lg:p-10 flex flex-col"
                  : "rounded-2xl border border-gray-200 bg-white p-6 md:p-8 lg:p-10 flex flex-col"
              }
            >
              <div className="flex items-center gap-4 mb-6">
                <IconChip icon={iconFor(card.icon)} size="lg" variant={lead ? "solid" : "light"} />
                <Heading as="h3" size="sm" className="text-[#252B37]">
                  {card.title}
                </Heading>
              </div>
              <p className="text-lg md:text-xl leading-relaxed text-[#414651]">{statement}</p>
              {points.length > 0 && (
                <ul className="mt-6 pt-6 border-t border-black/5 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base text-[#535862] leading-relaxed">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F3651B]" strokeWidth={1.75} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <CtaButton cta={content.cta} rightIcon={ArrowRight} size="md" className="my-0" />
    </Section>
  );
}
