import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ResponsiveParagraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import type { InvestorsContent } from "@/content/pages/investors";
import { DeckButton } from "./deck";
import { visibleRounds } from "@/lib/investors/rounds";
import { RoundsCard } from "./rounds";
import { buttonClasses, ButtonIcon } from "@/components/ui/custom-button";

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
                className={buttonClasses({ variant: "inverse-outline", withIcon: true, className: "w-full sm:w-fit" })}
              >
                <span>{hero.contactButtonLabel}</span>
                <ButtonIcon icon={ArrowRight} variant="inverse-outline" />
              </a>
            )}
          </div>
        </div>

        {showRound && <RoundsCard round={round} />}
      </div>
    </Section>
  );
}
