import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ResponsiveParagraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import type { InvestorsContent } from "@/content/pages/investors";
import { DeckButton } from "./deck";
import { visibleRounds } from "@/lib/investors/rounds";
import { RoundsCard } from "./rounds";

// Orange "now raising" band with the round details card
export function InvestorsHero({ hero, round, hasDeck }: { hero: InvestorsContent["hero"]; round: InvestorsContent["round"]; hasDeck: boolean }) {
  // A round shows once it has a status or a filled-in value
  const showRound = round.show && visibleRounds(round.rounds).length > 0;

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

        {showRound && <RoundsCard round={round} />}
      </div>
    </Section>
  );
}
