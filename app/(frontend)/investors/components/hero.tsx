import { ArrowRight, FileText, TrendingUp } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph, ResponsiveParagraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import { IconChip } from "@/components/ui/icon-chip";
import type { InvestorsContent } from "@/content/pages/investors";
import { DeckButton } from "./deck";

// Orange "now raising" band with the round details card
export function InvestorsHero({ hero, round, hasDeck }: { hero: InvestorsContent["hero"]; round: InvestorsContent["round"]; hasDeck: boolean }) {
  // Rows show once their value is filled in; the card shows once any row has one
  const rows = round.items.filter((item) => item.label.trim() && item.value.trim());
  const showRound = round.show && rows.length > 0;

  return (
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
      <div className={`relative grid grid-cols-1 gap-10 lg:gap-14 items-center ${showRound ? "lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_460px]" : ""}`}>
        <div className="space-y-6">
          {hero.badge && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-[#252B37]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#17B26A] opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#17B26A]" />
              </span>
              {hero.badge}
            </span>
          )}
          <Heading as="h2" size="lg" className="text-white max-w-3xl">
            <AccentText text={hero.heading} accentClassName="text-white underline decoration-white/60" />
          </Heading>
          <ResponsiveParagraph size="base" className="text-white/90 leading-relaxed max-w-2xl">
            {hero.body}
          </ResponsiveParagraph>
          <div className="flex flex-col sm:flex-row gap-3">
            {hasDeck && <DeckButton label={hero.deckButtonLabel} />}
            {hero.contactButtonLabel && (
              <a
                href="#investor-form"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white px-6 min-h-12 text-base font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3651B]"
              >
                {hero.contactButtonLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {showRound && (
          <div className="rounded-2xl lg:rounded-3xl bg-white p-6 lg:p-7 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <IconChip icon={TrendingUp} size="sm" />
              <div>
                <Heading as="h3" size="xs" weight="semibold" className="text-[#252B37]">
                  {round.heading}
                </Heading>
                {round.subheading && (
                  <Paragraph size="sm" className="text-[#717680]">
                    {round.subheading}
                  </Paragraph>
                )}
              </div>
            </div>
            <dl>
              {rows.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 border-t border-[#E9EAEB] py-3.5">
                  <dt className="text-sm text-[#717680]">{item.label}</dt>
                  <dd className="text-sm font-semibold text-[#252B37] text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
            {round.note && (
              <div className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] px-4 py-3">
                <FileText className="w-4 h-4 shrink-0 text-[#717680]" aria-hidden="true" />
                <Paragraph size="sm" className="text-[#717680]">
                  {round.note}
                </Paragraph>
              </div>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
