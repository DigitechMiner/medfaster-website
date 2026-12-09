import Image from "@/components/ui/image";
import { Section } from "@/components/ui/section";
import { IconChip } from "@/components/ui/icon-chip";
import { Heading } from "@/components/ui/heading";
import { ResponsiveParagraph, Paragraph } from "@/components/ui/paragraph";
import { AccentText, stripAccents } from "@/components/ui/accent-text";
import { iconFor } from "@/lib/cms/icons";
import type { AboutContent } from "@/content/pages/about";
import { CountUp } from "@/components/ui/count-up";
import { BadgeCheck, Bot, HeartPulse, MapPin, Sparkles, Users, Zap, type LucideIcon } from "lucide-react";

// What the platform does, in three verified lines, for the top of the hero card
const HERO_HIGHLIGHTS: { icon: LucideIcon; text: string }[] = [
  { icon: BadgeCheck, text: "Verified, hire-ready professionals" },
  { icon: Bot, text: "AI interviews and scorecards" },
  { icon: Zap, text: "Urgent shifts, check-ins and payments" },
];

// Hero Section
export function AboutHeroSection({ content }: { content: AboutContent["hero"] }) {
  return (
    <Section padding={false} backgroundColor="!bg-neutral-100">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6 xl:gap-8 items-stretch">
        {/* Left Column - Image (2 grid columns) */}
        <div className="relative w-full aspect-[16/10] rounded-lg md:rounded-xl lg:rounded-2xl xl:rounded-3xl overflow-hidden shadow-md lg:col-span-2">
          <Image
            src={content.image}
            alt={stripAccents(content.imageAlt)}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        </div>

        {/* Right Column - Orange Card (1 grid column): badge and highlights on
            top, the card heading and text at the bottom */}
        <div
          className="relative bg-[#F3651B] rounded-3xl p-6 lg:p-8 text-white shadow-lg flex flex-col justify-between gap-8 lg:col-span-1 overflow-hidden"
          style={{
            backgroundImage: "url('/images/patterns/pattern-3.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "overlay",
          }}
        >
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <IconChip icon={HeartPulse} size="lg" variant="white" />
              <span className="inline-flex items-center rounded-full border border-white/40 bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                Built in Canada
              </span>
            </div>
            <ul className="divide-y divide-white/20 border-y border-white/20">
              {HERO_HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 py-3 text-base font-medium">
                  <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 space-y-4">
            <Heading as="h2" size="xs">
              <AccentText text={content.cardHeading} accentClassName="text-white" />
            </Heading>
            <p className="text-sm leading-relaxed opacity-95">{content.cardBody}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Stats Section: the story heading, then three equal stat cards. The first card
// is the lead (tinted orange); the side stats get fixed icons because the
// admin form only stores an icon for the main stat.
const SIDE_STAT_ICONS: LucideIcon[] = [Sparkles, MapPin];

export function StatsSection({ content }: { content: AboutContent["story"] }) {
  const main = content.mainStat;
  const cards = [
    { icon: main.icon ? iconFor(main.icon) : Users, value: main.value, label: main.label, description: main.description, lead: true },
    ...content.sideStats.map((stat, index) => ({
      icon: SIDE_STAT_ICONS[index % SIDE_STAT_ICONS.length],
      value: stat.value,
      label: stat.label,
      description: undefined as string | undefined,
      lead: false,
    })),
  ];
  return (
    <Section>
      <div className="mb-10 lg:mb-14 max-w-5xl">
        <Heading as="h2" size="md" className="text-[#252B37] mb-6">
          <AccentText text={content.heading} />
        </Heading>
        <ResponsiveParagraph size="lg" className="text-[#717680] leading-relaxed">
          {content.body}
        </ResponsiveParagraph>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={
              card.lead
                ? "rounded-2xl border border-[#FCD3B0] bg-[#FFF6EF] p-6 lg:p-8 flex flex-col"
                : "rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 flex flex-col"
            }
          >
            <IconChip icon={card.icon} size="lg" variant={card.lead ? "solid" : "light"} />
            <Heading as="h3" size="md" className="text-[#252B37] mt-8 mb-2">
              <CountUp value={card.value} />
            </Heading>
            <Paragraph size="lg" className="text-[#252B37] font-medium">
              {card.label}
            </Paragraph>
            {card.description && (
              <ResponsiveParagraph size="base" className="text-[#717680] leading-relaxed mt-3">
                {card.description}
              </ResponsiveParagraph>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
